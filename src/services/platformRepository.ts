import {
  SaasPlatformAdapter,
  WaitlistRegistrationInput,
  WaitlistRegistrationRecord,
} from '../types/platform';

const STORAGE_KEY = 'adgenius_ai_labs_waitlist_v1';

/**
 * Implementasi Repository MVP berbasis browser storage.
 * Antarmuka `SaasPlatformAdapter` sudah disiapkan agar dapat langsung
 * diganti ke PostgreSQL / Supabase API route tanpa mengubah komponen UI.
 */
class LocalStoragePlatformRepository implements SaasPlatformAdapter {
  async submitWaitlistRegistration(
    input: WaitlistRegistrationInput
  ): Promise<WaitlistRegistrationRecord> {
    const existing = await this.listWaitlistRegistrations();

    const record: WaitlistRegistrationRecord = {
      ...input,
      id: `reg_${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'registered_demo',
    };

    const updated = [record, ...existing];
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Fallback aman apabila storage dibatasi
    }

    return record;
  }

  async listWaitlistRegistrations(): Promise<WaitlistRegistrationRecord[]> {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
}

export const platformRepository: SaasPlatformAdapter =
  new LocalStoragePlatformRepository();
