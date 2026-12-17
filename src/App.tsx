import { useEffect, useState } from 'react';
import { AppDetailModal } from './components/AppDetailModal';
import { AppDirectorySection } from './components/AppDirectorySection';
import { FaqAndFooter } from './components/FaqAndFooter';
import { HeroSection } from './components/HeroSection';
import { HowItWorksAndBenefits } from './components/HowItWorksAndBenefits';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { WaitlistSection } from './components/WaitlistSection';
import { XenditCheckoutModal } from './components/XenditCheckoutModal';
import { AiApplication, PricingPlan } from './types/platform';

export default function App() {
  const [selectedApp, setSelectedApp] = useState<AiApplication | null>(null);
  const [modalInitialTab, setModalInitialTab] = useState<'overview' | 'demo'>('overview');
  const [preselectedAppId, setPreselectedAppId] = useState<string | undefined>(undefined);
  const [preselectedPlanId, setPreselectedPlanId] = useState<
    PricingPlan['id'] | undefined
  >(undefined);

  const [checkoutPlan, setCheckoutPlan] = useState<PricingPlan | null>(null);
  const [checkoutCycle, setCheckoutCycle] = useState<'monthly' | 'annual'>('monthly');
  const [returnExternalId, setReturnExternalId] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const externalId = params.get('external_id');
    if (externalId && /^[a-zA-Z0-9_-]{6,80}$/.test(externalId)) {
      setReturnExternalId(externalId);
    }
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenRegistration = () => {
    scrollToSection('daftar-demo');
  };

  const handleExploreApps = () => {
    scrollToSection('direktori-aplikasi');
  };

  const handleSelectApp = (app: AiApplication, initialTab: 'overview' | 'demo') => {
    setSelectedApp(app);
    setModalInitialTab(initialTab);
  };

  const handleStartWithApp = (appId: string) => {
    setSelectedApp(null);
    setPreselectedAppId(appId);
    scrollToSection('daftar-demo');
  };

  const handleSelectPlan = (plan: PricingPlan, billingCycle: 'monthly' | 'annual') => {
    setPreselectedPlanId(plan.id);
    if (plan.id === 'free') {
      scrollToSection('daftar-demo');
      return;
    }
    setCheckoutCycle(billingCycle);
    setCheckoutPlan(plan);
  };

  return (
    <div className="min-h-screen bg-[#F3F6FC] text-[#101B32]">
      <Navbar onOpenRegistration={handleOpenRegistration} />

      <main>
        <HeroSection
          onOpenRegistration={handleOpenRegistration}
          onExploreApps={handleExploreApps}
        />

        <AppDirectorySection onSelectApp={handleSelectApp} />

        <HowItWorksAndBenefits />

        <PricingSection onSelectPlan={handleSelectPlan} />

        <WaitlistSection
          preselectedAppId={preselectedAppId}
          preselectedPlanId={preselectedPlanId}
        />
      </main>

      <FaqAndFooter />

      <AppDetailModal
        app={selectedApp}
        initialTab={modalInitialTab}
        onClose={() => setSelectedApp(null)}
        onStartWithApp={handleStartWithApp}
      />

      <XenditCheckoutModal
        plan={checkoutPlan}
        billingCycle={checkoutCycle}
        initialExternalId={returnExternalId}
        onClose={() => {
          setCheckoutPlan(null);
          setReturnExternalId(null);
        }}
      />
    </div>
  );
}
