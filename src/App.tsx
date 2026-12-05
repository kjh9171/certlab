import { useCallback, useState } from 'react';
import type { InquiryPlan } from '../shared/inquiry';
import { ContactDrawer } from './components/ContactDrawer';
import { ContactSection } from './components/ContactSection';
import { CorePillarsSection } from './components/CorePillarsSection';
import { Footer } from './components/Footer';
import { GovernanceSection } from './components/GovernanceSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PricingSection } from './components/PricingSection';
import { WorkflowSection } from './components/WorkflowSection';
import { vcisoContent } from './data/vcisoContent';

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<InquiryPlan>('Pro');

  const openContact = useCallback((plan: InquiryPlan = 'Pro'): void => {
    setSelectedPlan(plan);
    setDrawerOpen(true);
  }, []);

  const closeContact = useCallback((): void => {
    setDrawerOpen(false);
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        본문으로 건너뛰기
      </a>

      <Header navItems={vcisoContent.navItems} onOpenContact={openContact} />

      <main id="main">
        <HeroSection domainBar={vcisoContent.domainBar} onOpenContact={openContact} />
        <GovernanceSection />
        <CorePillarsSection onOpenContact={openContact} />
        <WorkflowSection />
        <PricingSection onSelectPlan={openContact} />
        <ContactSection onOpenContact={openContact} />
      </main>

      <Footer />

      <ContactDrawer open={drawerOpen} initialPlan={selectedPlan} onClose={closeContact} />
    </>
  );
}
