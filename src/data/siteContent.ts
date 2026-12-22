import type { InquiryType } from '../../shared/inquiry';

export interface NavItem {
  label: string;
  href: string;
}

export interface ScopeItem {
  code: string;
  label: string;
  detail: string;
}

export interface ServicePackage {
  id: string;
  code: string;
  title: string;
  tagline: string;
  audience: string;
  deliverables: string;
  duration: string;
  ctaLabel: string;
  inquiryType: InquiryType;
}

export interface SecuPrivacyFeature {
  title: string;
  detail: string;
}

/** secuPrivacy 서비스(자체 SaaS) 운영 도메인 */
export const secuPrivacyUrl = 'https://secuprivacy.certlab.work/';

export const navItems: NavItem[] = [
  { label: '서비스', href: '#services' },
  { label: 'secuPrivacy', href: '#secuprivacy' },
  { label: '인사이트', href: '#insights' },
  { label: '문의', href: '#contact' },
];

export const heroScope: ScopeItem[] = [
  { code: '01', label: 'ISMS-P', detail: '인증 심사 대응' },
  { code: '02', label: 'ISO/IEC 27001', detail: '구축 · 사후심사' },
  { code: '03', label: 'vCISO', detail: '월정액 리테이너' },
  { code: '04', label: 'secuPrivacy', detail: '자체 개발 SaaS' },
];

export const heroMeta: string[] = [
  '1인 전담 파트너',
  'NDA 기반 상담',
  '영업일 1일 내 회신',
];

export const servicePackages: ServicePackage[] = [
  {
    id: 'vciso',
    code: '01',
    title: '구독형 vCISO',
    tagline:
      '전담 보안 조직 없이도 경영진의 의사결정을 지원하는 월정액 자문.',
    audience: '보안 담당자 1~2인 이하의 중소·중견기업, 성장 단계 스타트업',
    deliverables: '연간 보안 로드맵 · 경영진 리스크 보고 · 정책 운영 자문',
    duration: '월정액 리테이너 · 최소 3개월',
    ctaLabel: 'vCISO 상담',
    inquiryType: 'vciso',
  },
  {
    id: 'certification',
    code: '02',
    title: 'ISMS-P · ISO 27001 인증 대응',
    tagline:
      '갭분석부터 심사 증적 준비까지, 취득과 유지에 필요한 전 과정을 함께 진행.',
    audience: 'ISMS-P / ISO 27001 신규 취득·사후심사 기업',
    deliverables: '갭 분석표 · 증적 템플릿 · 심사 대응 가이드',
    duration: '8~16주 · 범위에 따라 조정',
    ctaLabel: '인증 대응 상담',
    inquiryType: 'certification',
  },
  {
    id: 'privacy',
    code: '03',
    title: 'AI · Zero-Trust 개인정보 진단',
    tagline:
      'AI·SaaS 도입 환경에서 개인정보 처리 흐름과 접근 권한을 실측 진단.',
    audience: 'AI·외부 SaaS 도입 기업, 개인정보 처리량이 늘어난 기업',
    deliverables: '처리 흐름도 · 접근제어 진단 · PIA 대응',
    duration: '4~8주',
    ctaLabel: '개인정보 진단 상담',
    inquiryType: 'secuprivacy',
  },
];

export const secuPrivacyFeatures: SecuPrivacyFeature[] = [
  {
    title: '수집 항목 인벤토리',
    detail: '개인정보 수집·이용 현황을 한 곳에서 관리',
  },
  {
    title: '처리 흐름 추적',
    detail: '수집 → 저장 → 위탁 → 파기 라이프사이클 점검',
  },
  {
    title: '리스크 알림',
    detail: '보유 기간 초과·미승인 접근 등 우선 조치 대상 표시',
  },
];
