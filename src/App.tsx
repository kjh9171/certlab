import { useCallback, useRef, useState } from 'react';
import type { InquiryType } from '../shared/inquiry';
import { PrivacyModal } from './components/enterprise/PrivacyModal';
import { SiteFooter } from './components/enterprise/SiteFooter';
import { SiteHeader } from './components/enterprise/SiteHeader';
import { ContactForm } from './components/sections/ContactForm';
import { Hero } from './components/sections/Hero';
import { InsightCards } from './components/sections/InsightCards';
import { SecuPrivacyBanner } from './components/sections/SecuPrivacyBanner';
import { ServicePackages } from './components/sections/ServicePackages';

export default function App() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [inquiryPreset, setInquiryPreset] = useState<{
    type: InquiryType;
    key: number;
  }>({ type: 'vciso', key: 0 });
  const presetCounter = useRef(0);

  /**
   * 문의 섹션으로 이동하고, 서비스 카드에서 넘어온 경우 문의 유형을 미리 선택합니다.
   */
  const requestInquiry = useCallback((type?: InquiryType): void => {
    if (type) {
      presetCounter.current += 1;
      setInquiryPreset({ type, key: presetCounter.current });
    }

    document
      .getElementById('contact')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const openPrivacy = useCallback((): void => setPrivacyOpen(true), []);
  const closePrivacy = useCallback((): void => setPrivacyOpen(false), []);

  return (
    <>
      <div id="top" />
      <a href="#main" className="skip-link">
        본문으로 건너뛰기
      </a>

      <SiteHeader onOpenContact={() => requestInquiry()} />

      <main id="main">
        <Hero />
        <ServicePackages onSelectInquiry={requestInquiry} />
        <SecuPrivacyBanner onSelectInquiry={requestInquiry} />
        <InsightCards />
        <ContactForm preset={inquiryPreset} onOpenPrivacy={openPrivacy} />
      </main>

      <SiteFooter onOpenPrivacy={openPrivacy} />
      <PrivacyModal open={privacyOpen} onClose={closePrivacy} />
    </>
  );
}
