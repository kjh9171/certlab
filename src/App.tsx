import { useCallback, useState } from 'react';
import type { InquiryPlan } from '../shared/inquiry';
import { ContactDrawer } from './components/ContactDrawer';
import { ActionBand } from './components/enterprise/ActionBand';
import { CoreCompetencies } from './components/enterprise/CoreCompetencies';
import { EngagementProcess } from './components/enterprise/EngagementProcess';
import { PrivacyModal } from './components/enterprise/PrivacyModal';
import { ServiceMatrix } from './components/enterprise/ServiceMatrix';
import { SiteFooter } from './components/enterprise/SiteFooter';
import { SiteHeader } from './components/enterprise/SiteHeader';
import { SubHero } from './components/enterprise/SubHero';

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<InquiryPlan>('Enterprise');
  const [drawerMessage, setDrawerMessage] = useState('');
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const openContact = useCallback(
    (plan: InquiryPlan = 'Enterprise', message = ''): void => {
      setSelectedPlan(plan);
      setDrawerMessage(message);
      setDrawerOpen(true);
    },
    [],
  );

  const closeContact = useCallback((): void => {
    setDrawerOpen(false);
  }, []);

  return (
    <>
      <div id="top" />
      <a href="#main" className="skip-link">
        본문으로 건너뛰기
      </a>

      <SiteHeader onOpenContact={() => openContact()} />

      <main id="main">
        <SubHero />
        <CoreCompetencies />
        <ServiceMatrix
          onOpenContact={(message) => openContact('Enterprise', message)}
        />
        <EngagementProcess />
        <ActionBand onOpenContact={() => openContact()} />
      </main>

      <SiteFooter onOpenPrivacy={() => setPrivacyOpen(true)} />

      <ContactDrawer
        open={drawerOpen}
        initialPlan={selectedPlan}
        initialMessage={drawerMessage}
        onClose={closeContact}
      />
      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </>
  );
}
