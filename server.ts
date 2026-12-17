import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type PaidPlanId = 'starter' | 'pro' | 'business';
type BillingCycle = 'monthly' | 'annual';
type PaymentMethodPreference =
  | 'ALL'
  | 'QRIS'
  | 'VIRTUAL_ACCOUNT'
  | 'EWALLET'
  | 'RETAIL_OUTLET'
  | 'CREDIT_CARD';

interface ServerPlanSpec {
  id: PaidPlanId;
  name: string;
  monthlyPriceIdr: number;
  annualTotalIdr: number;
  monthlyCredits: number;
}

interface StoredInvoice {
  invoiceId: string;
  externalId: string;
  planId: PaidPlanId;
  planName: string;
  billingCycle: BillingCycle;
  amountIdr: number;
  customerName: string;
  customerEmail: string;
  customerWhatsapp: string;
  paymentMethod: PaymentMethodPreference;
  status: 'PENDING' | 'PAID' | 'EXPIRED';
  invoiceUrl: string | null;
  mode: 'xendit' | 'simulation';
  expiryDate: string;
  paidAt: string | null;
  paidChannel: string | null;
  createdAt: string;
}

/**
 * Authoritative server-side pricing table (IDR).
 * Never trust price amounts sent from the browser client.
 */
const AUTHORITATIVE_PLANS: Record<PaidPlanId, ServerPlanSpec> = {
  starter: {
    id: 'starter',
    name: 'Paket Starter',
    monthlyPriceIdr: 49000,
    annualTotalIdr: 39000 * 12,
    monthlyCredits: 250,
  },
  pro: {
    id: 'pro',
    name: 'Paket Pro',
    monthlyPriceIdr: 99000,
    annualTotalIdr: 79000 * 12,
    monthlyCredits: 800,
  },
  business: {
    id: 'business',
    name: 'Paket Business',
    monthlyPriceIdr: 199000,
    annualTotalIdr: 159000 * 12,
    monthlyCredits: 2500,
  },
};

const XENDIT_CHANNEL_GROUPS: Record<PaymentMethodPreference, string[] | undefined> = {
  ALL: undefined,
  QRIS: ['QRIS'],
  VIRTUAL_ACCOUNT: ['BCA', 'BNI', 'BRI', 'MANDIRI', 'PERMATA', 'BSI'],
  EWALLET: ['OVO', 'DANA', 'SHOPEEPAY', 'LINKAJA', 'ASTRAPAY'],
  RETAIL_OUTLET: ['ALFAMART', 'INDOMARET'],
  CREDIT_CARD: ['CREDIT_CARD'],
};

// In-memory invoice tracking for MVP preview; replace with PostgreSQL/Supabase table in production.
const invoicesStore = new Map<string, StoredInvoice>();

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 160;
}

function resolveAppBaseUrl(req: Request): string {
  const envUrl = process.env.APP_URL?.trim();
  if (envUrl && envUrl !== 'MY_APP_URL') {
    try {
      const parsed = new URL(envUrl);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.origin;
      }
    } catch {
      // Fall through to request host resolution
    }
  }
  const proto = req.get('x-forwarded-proto') || req.protocol || 'http';
  const host = req.get('x-forwarded-host') || req.get('host') || 'localhost:3000';
  const safeProto = proto === 'https' ? 'https' : 'http';
  return `${safeProto}://${host}`;
}

function constantTimeTokenMatch(provided: string, expected: string): boolean {
  const a = crypto.createHash('sha256').update(provided).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      xenditConfigured: Boolean(process.env.XENDIT_SECRET_KEY?.trim()),
    });
  });

  app.get('/api/payments/xendit/config', (_req: Request, res: Response) => {
    res.json({
      configured: Boolean(process.env.XENDIT_SECRET_KEY?.trim()),
      currency: 'IDR',
      supportedChannels: [
        { id: 'ALL', label: 'Semua Metode (Xendit Checkout)' },
        { id: 'QRIS', label: 'QRIS (GoPay, OVO, DANA, Mobile Banking)' },
        { id: 'VIRTUAL_ACCOUNT', label: 'Virtual Account (BCA, BNI, BRI, Mandiri)' },
        { id: 'EWALLET', label: 'E-Wallet (OVO, DANA, ShopeePay, LinkAja)' },
        { id: 'RETAIL_OUTLET', label: 'Gerai Retail (Alfamart, Indomaret)' },
        { id: 'CREDIT_CARD', label: 'Kartu Kredit / Debit Visa & Mastercard' },
      ],
    });
  });

  app.post('/api/payments/xendit/create-invoice', async (req: Request, res: Response) => {
    try {
      const body = req.body ?? {};
      const planId = body.planId as PaidPlanId;
      const billingCycle = body.billingCycle as BillingCycle;
      const customerName =
        typeof body.customerName === 'string' ? body.customerName.trim() : '';
      const customerEmail =
        typeof body.customerEmail === 'string' ? body.customerEmail.trim().toLowerCase() : '';
      const customerWhatsapp =
        typeof body.customerWhatsapp === 'string' ? body.customerWhatsapp.trim() : '';
      const paymentMethod = (
        typeof body.paymentMethod === 'string' && body.paymentMethod in XENDIT_CHANNEL_GROUPS
          ? body.paymentMethod
          : 'ALL'
      ) as PaymentMethodPreference;

      if (!(planId in AUTHORITATIVE_PLANS)) {
        res.status(400).json({ error: 'Paket berbayar tidak valid.' });
        return;
      }

      if (billingCycle !== 'monthly' && billingCycle !== 'annual') {
        res.status(400).json({ error: 'Siklus tagihan tidak valid.' });
        return;
      }

      if (customerName.length < 2 || customerName.length > 100) {
        res.status(400).json({ error: 'Nama lengkap harus diisi (2–100 karakter).' });
        return;
      }

      if (!isValidEmail(customerEmail)) {
        res.status(400).json({ error: 'Alamat email tidak valid.' });
        return;
      }

      if (customerWhatsapp && !/^[0-9+\-\s]{9,18}$/.test(customerWhatsapp)) {
        res.status(400).json({ error: 'Format nomor WhatsApp tidak valid.' });
        return;
      }

      const plan = AUTHORITATIVE_PLANS[planId];
      const amountIdr =
        billingCycle === 'monthly' ? plan.monthlyPriceIdr : plan.annualTotalIdr;
      const cycleLabel = billingCycle === 'monthly' ? 'Bulanan (1 Bulan)' : 'Tahunan (12 Bulan)';
      const externalId = `adgenius-${plan.id}-${billingCycle}-${Date.now()}-${crypto
        .randomBytes(3)
        .toString('hex')}`;
      const expiryDate = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

      const xenditSecretKey = process.env.XENDIT_SECRET_KEY?.trim();

      if (xenditSecretKey) {
        const baseUrl = resolveAppBaseUrl(req);
        const paymentMethods = XENDIT_CHANNEL_GROUPS[paymentMethod];

        const xenditPayload: Record<string, unknown> = {
          external_id: externalId,
          amount: amountIdr,
          currency: 'IDR',
          payer_email: customerEmail,
          description: `Langganan ${plan.name} - ${cycleLabel} (${plan.monthlyCredits} kredit AI/bulan)`,
          invoice_duration: 86400,
          customer: {
            given_names: customerName,
            email: customerEmail,
            ...(customerWhatsapp ? { mobile_number: customerWhatsapp } : {}),
          },
          items: [
            {
              name: `AdGenius AI Labs — ${plan.name} (${cycleLabel})`,
              quantity: 1,
              price: amountIdr,
              category: 'SaaS Subscription',
            },
          ],
          success_redirect_url: `${baseUrl}/?payment_status=success&external_id=${encodeURIComponent(
            externalId
          )}#harga`,
          failure_redirect_url: `${baseUrl}/?payment_status=failed&external_id=${encodeURIComponent(
            externalId
          )}#harga`,
        };

        if (paymentMethods) {
          xenditPayload.payment_methods = paymentMethods;
        }

        const authHeader = `Basic ${Buffer.from(`${xenditSecretKey}:`).toString('base64')}`;
        const xenditResp = await fetch('https://api.xendit.co/v2/invoices', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: authHeader,
          },
          body: JSON.stringify(xenditPayload),
        });

        const xenditData = (await xenditResp.json()) as {
          id?: string;
          invoice_url?: string;
          expiry_date?: string;
          status?: string;
          message?: string;
        };

        if (!xenditResp.ok || !xenditData.id || !xenditData.invoice_url) {
          res.status(502).json({
            error:
              xenditData.message ||
              'Gagal membuat invoice ke layanan Xendit. Periksa konfigurasi XENDIT_SECRET_KEY.',
          });
          return;
        }

        const stored: StoredInvoice = {
          invoiceId: xenditData.id,
          externalId,
          planId: plan.id,
          planName: plan.name,
          billingCycle,
          amountIdr,
          customerName,
          customerEmail,
          customerWhatsapp,
          paymentMethod,
          status: 'PENDING',
          invoiceUrl: xenditData.invoice_url,
          mode: 'xendit',
          expiryDate: xenditData.expiry_date || expiryDate,
          paidAt: null,
          paidChannel: null,
          createdAt: new Date().toISOString(),
        };

        invoicesStore.set(externalId, stored);
        res.status(201).json(stored);
        return;
      }

      // Honest preview simulation mode when XENDIT_SECRET_KEY is not configured yet
      const simulatedInvoice: StoredInvoice = {
        invoiceId: `sim_inv_${crypto.randomBytes(6).toString('hex')}`,
        externalId,
        planId: plan.id,
        planName: plan.name,
        billingCycle,
        amountIdr,
        customerName,
        customerEmail,
        customerWhatsapp,
        paymentMethod,
        status: 'PENDING',
        invoiceUrl: null,
        mode: 'simulation',
        expiryDate,
        paidAt: null,
        paidChannel: null,
        createdAt: new Date().toISOString(),
      };

      invoicesStore.set(externalId, simulatedInvoice);
      res.status(201).json(simulatedInvoice);
    } catch {
      res.status(500).json({ error: 'Terjadi kesalahan saat memproses invoice Xendit.' });
    }
  });

  app.get('/api/payments/xendit/status/:externalId', async (req: Request, res: Response) => {
    const externalId = String(req.params.externalId || '');
    if (!/^[a-zA-Z0-9_-]{6,80}$/.test(externalId)) {
      res.status(400).json({ error: 'Format externalId tidak valid.' });
      return;
    }

    const stored = invoicesStore.get(externalId);
    if (!stored) {
      res.status(404).json({ error: 'Invoice tidak ditemukan.' });
      return;
    }

    const xenditSecretKey = process.env.XENDIT_SECRET_KEY?.trim();
    if (xenditSecretKey && stored.mode === 'xendit' && stored.status === 'PENDING') {
      try {
        const authHeader = `Basic ${Buffer.from(`${xenditSecretKey}:`).toString('base64')}`;
        const resp = await fetch(
          `https://api.xendit.co/v2/invoices/${encodeURIComponent(stored.invoiceId)}`,
          {
            headers: { Authorization: authHeader },
          }
        );
        if (resp.ok) {
          const remote = (await resp.json()) as {
            status?: string;
            paid_at?: string;
            payment_channel?: string;
          };
          if (remote.status === 'PAID' || remote.status === 'SETTLED') {
            stored.status = 'PAID';
            stored.paidAt = remote.paid_at || new Date().toISOString();
            stored.paidChannel = remote.payment_channel || stored.paymentMethod;
          } else if (remote.status === 'EXPIRED') {
            stored.status = 'EXPIRED';
          }
        }
      } catch {
        // Keep last known stored status on transient network failure
      }
    }

    res.json(stored);
  });

  // Simulation-only completion endpoint; strictly forbidden when XENDIT_SECRET_KEY is configured
  app.post('/api/payments/xendit/simulate-paid', (req: Request, res: Response) => {
    if (process.env.XENDIT_SECRET_KEY?.trim()) {
      res.status(403).json({
        error:
          'Simulasi pembayaran dinonaktifkan karena XENDIT_SECRET_KEY aktif. Gunakan webhook resmi Xendit.',
      });
      return;
    }

    const externalId = typeof req.body?.externalId === 'string' ? req.body.externalId : '';
    const stored = invoicesStore.get(externalId);
    if (!stored || stored.mode !== 'simulation') {
      res.status(404).json({ error: 'Invoice simulasi tidak ditemukan.' });
      return;
    }

    stored.status = 'PAID';
    stored.paidAt = new Date().toISOString();
    stored.paidChannel = stored.paymentMethod === 'ALL' ? 'QRIS' : stored.paymentMethod;
    res.json(stored);
  });

  // Official Xendit Invoice Webhook endpoint
  app.post('/api/payments/xendit/webhook', (req: Request, res: Response) => {
    const configuredToken = process.env.XENDIT_WEBHOOK_TOKEN?.trim();
    const receivedToken = req.header('x-callback-token')?.trim() || '';

    if (!configuredToken) {
      res.status(503).json({ error: 'XENDIT_WEBHOOK_TOKEN belum dikonfigurasi di server.' });
      return;
    }

    if (!receivedToken || !constantTimeTokenMatch(receivedToken, configuredToken)) {
      res.status(401).json({ error: 'Token callback Xendit tidak valid.' });
      return;
    }

    const payload = req.body ?? {};
    const externalId = typeof payload.external_id === 'string' ? payload.external_id : '';
    const status = typeof payload.status === 'string' ? payload.status : '';
    const paidAmount = typeof payload.paid_amount === 'number' ? payload.paid_amount : 0;

    const stored = invoicesStore.get(externalId);
    if (!stored) {
      // Return 200 for unknown external_id only after auth verification to acknowledge webhook safely
      res.status(200).json({ received: true, matched: false });
      return;
    }

    if ((status === 'PAID' || status === 'SETTLED') && paidAmount >= stored.amountIdr) {
      stored.status = 'PAID';
      stored.paidAt =
        typeof payload.paid_at === 'string' ? payload.paid_at : new Date().toISOString();
      stored.paidChannel =
        typeof payload.payment_channel === 'string' ? payload.payment_channel : 'XENDIT';
    } else if (status === 'EXPIRED') {
      stored.status = 'EXPIRED';
    }

    res.status(200).json({ received: true, matched: true, status: stored.status });
  });

  const httpServer = http.createServer(app);
  const isDevelopment = process.env.NODE_ENV === 'development';
  const distDir = path.resolve(__dirname, 'dist');
  const distIndex = path.join(distDir, 'index.html');

  if (isDevelopment || !fs.existsSync(distIndex)) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        allowedHosts: true,
        ws: {
          server: httpServer,
        },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.get('*splat', (_req: Request, res: Response) => {
      res.sendFile(distIndex);
    });
  }

  const port = Number(process.env.PORT || 3000);
  httpServer.listen(port, '0.0.0.0', () => {
    console.log(`AdGenius AI Labs server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
