import { useCallback, useState } from 'react';
import type { InquiryPlan } from '../shared/inquiry';
import { CloudNoticeModal } from './components/CloudNoticeModal';
import { ContactDrawer } from './components/ContactDrawer';
import { ContactSection } from './components/ContactSection';
import { CorePillarsSection } from './components/CorePillarsSection';
import { Footer } from './components/Footer';
import { GovernanceSection } from './components/GovernanceSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PricingSection } from './components/PricingSection';
import { SampleEvidenceModal } from './components/SampleEvidenceModal';
import { ScanModal } from './components/ScanModal';
import { ServiceWorkspacesSection } from './components/ServiceWorkspacesSection';
import { VcisoValueSection } from './components/VcisoValueSection';
import { WorkflowSection } from './components/WorkflowSection';
import { vcisoContent } from './data/vcisoContent';
import type { ServiceWorkspace } from './types/service';

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<InquiryPlan>('Pro');
  const [drawerMessage, setDrawerMessage] = useState('');
  const [sampleOpen, setSampleOpen] = useState(false);
  const [scanOpen, setScanOpen] = useState(false);
  const [cloudService, setCloudService] = useState<ServiceWorkspace | null>(null);

  const openContact = useCallback(
    (plan: InquiryPlan = 'Pro', message = ''): void => {
      setSelectedPlan(plan);
      setDrawerMessage(message);
      setDrawerOpen(true);
    },
    [],
  );

  const closeContact = useCallback((): void => {
    setDrawerOpen(false);
  }, []);

  const handleCloudNotify = useCallback((): void => {
    const serviceName = cloudService?.name ?? 'AI SecuSuite 클라우드';
    setCloudService(null);
    openContact(
      'Enterprise',
      `${serviceName} 클라우드 버전 오픈 사전 알림을 신청합니다.`,
    );
  }, [cloudService, openContact]);

  const handleRequestSample = useCallback((): void => {
    setSampleOpen(false);
    openContact(
      'Enterprise',
      'ISMS-P 운영명세서·취약점 조치 리포트 샘플을 요청합니다.',
    );
  }, [openContact]);

  return (
    <>
      <a href="#main" className="skip-link">
        본문으로 건너뛰기
      </a>

      <Header navItems={vcisoContent.navItems} onOpenContact={() => openContact()} />

      <main id="main">
        <HeroSection
          domainBar={vcisoContent.domainBar}
          onOpenContact={() => openContact()}
          onOpenSample={() => setSampleOpen(true)}
        />
        <VcisoValueSection
          onOpenSample={() => setSampleOpen(true)}
          onOpenContact={() => openContact('Enterprise')}
        />
        <ServiceWorkspacesSection
          onOpenCloudNotice={setCloudService}
          onOpenScan={() => setScanOpen(true)}
          onOpenContact={(plan, message) => openContact(plan, message)}
        />
        <GovernanceSection />
        <CorePillarsSection onOpenContact={() => openContact()} />
        <WorkflowSection />
        <PricingSection onSelectPlan={(plan) => openContact(plan)} />
        <ContactSection onOpenContact={() => openContact()} />
      </main>

      <Footer />

      <ContactDrawer
        open={drawerOpen}
        initialPlan={selectedPlan}
        initialMessage={drawerMessage}
        onClose={closeContact}
      />
      <SampleEvidenceModal
        open={sampleOpen}
        onClose={() => setSampleOpen(false)}
        onRequestSample={handleRequestSample}
      />
      <ScanModal open={scanOpen} onClose={() => setScanOpen(false)} />
      <CloudNoticeModal
        service={cloudService}
        onClose={() => setCloudService(null)}
        onNotify={handleCloudNotify}
      />
    </>
  );
}
