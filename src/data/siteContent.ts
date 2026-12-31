import type { InquiryType } from '../../shared/inquiry';

export interface NavItem {
  label: string;
  href: string;
}

export interface ScopeItem {
  code: string;
  label: string;
  detail: string;
  /** 외부 플랫폼 링크(선택). 지정 시 라벨을 새 탭 링크로 렌더링합니다. */
  url?: string;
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
  /** 외부 플랫폼 링크(선택). 지정 시 상담 CTA 옆에 바로가기 링크를 렌더링합니다. */
  url?: string;
  urlLabel?: string;
}

export interface ProductFeature {
  title: string;
  detail: string;
}

export interface ProductItem {
  /** 섹션 내 앵커 id (예: #secuprivacy, #threatgraph) */
  id: string;
  code: string;
  meta: string;
  name: string;
  category: string;
  description: string;
  featuresLabel: string;
  features: ProductFeature[];
  status: string;
  url: string;
  urlLabel: string;
  ctaLabel: string;
  inquiryType: InquiryType;
  /** true면 2열 그리드에서 전체 폭을 쓰는 와이드 피처 카드로 렌더링합니다. */
  featured?: boolean;
}

/** secuPrivacy 서비스(자체 SaaS) 운영 도메인 */
export const secuPrivacyUrl = 'https://secuprivacy.certlab.work/';

/** ThreatGraph SecOps 서비스(자체 SaaS) 운영 콘솔 */
export const threatGraphUrl = 'https://soc.certlab.work/';

/** SecuDecode SOC Workstation(페이로드 디코딩·위협 분석 툴) */
export const secuDecodeUrl = 'https://cert-soc-payload-decoder-threat-ana.vercel.app/';

/** SecCheck One(원페이지 웹사이트 공개 보안점검 툴) */
export const secCheckOneUrl = 'https://cert-sec-check-one.vercel.app/';

/** vCISO 통합 인증 관리 플랫폼(구독형 vCISO 고객 전용 콘솔) */
export const vcisoPlatformUrl = 'https://vciso.certlab.work/';

export const navItems: NavItem[] = [
  { label: '서비스', href: '#services' },
  { label: '제품', href: '#products' },
  { label: '인사이트', href: '#insights' },
  { label: '문의', href: '#contact' },
];

export const heroScope: ScopeItem[] = [
  { code: '01', label: 'ISMS-P', detail: '인증 심사 대응' },
  { code: '02', label: 'ISO/IEC 27001', detail: '구축 · 사후심사' },
  { code: '03', label: 'vCISO', detail: '월정액 리테이너', url: vcisoPlatformUrl },
  { code: '04', label: 'secuPrivacy', detail: '자체 개발 SaaS' },
  { code: '05', label: 'ThreatGraph SecOps', detail: '보안위협 대응 SaaS' },
  { code: '06', label: 'SecuDecode', detail: '페이로드·IoC 분석' },
  { code: '07', label: 'SecCheck One', detail: '웹사이트 보안점검' },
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
    url: vcisoPlatformUrl,
    urlLabel: 'vCISO 플랫폼 열기',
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

export const products: ProductItem[] = [
  {
    id: 'secuprivacy',
    code: '01',
    meta: 'Product / Privacy Management SaaS',
    name: 'secuPrivacy',
    category: '개인정보 관리 SaaS',
    description:
      '단순 문서 컨설팅에 그치지 않고, 자체 개발 개인정보 관리 SaaS(secuPrivacy)를 직접 제공합니다. 수집 항목과 처리 흐름을 한 곳에서 관리하고, 먼저 조치해야 할 리스크를 화면에서 확인합니다.',
    featuresLabel: 'Console / Modules',
    features: [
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
    ],
    status: 'Status / Private beta',
    url: secuPrivacyUrl,
    urlLabel: 'secuPrivacy 바로가기',
    ctaLabel: '데모 신청',
    inquiryType: 'secuprivacy',
  },
  {
    id: 'threatgraph',
    code: '02',
    meta: 'Product / Threat Response SaaS',
    name: 'ThreatGraph SecOps',
    category: '보안위협 대응 · 관제 SaaS',
    description:
      '다양한 보안 장비와 서버·DB 로그를 MITRE ATT&CK × CAPEC × CWE 온톨로지로 연결해, 단일 경보가 아닌 다단계 킬체인으로 우선 대응 대상을 판단합니다. 위협 모델링부터 로그 분석, 대응 권고까지 한 콘솔에서 이어집니다.',
    featuresLabel: 'Console / Detection Flow',
    features: [
      {
        title: '위협 모델링',
        detail: '아키텍처와 기술 스택으로 ATT&CK·CAPEC·CWE 위협과 DevSecOps 게이트 도출',
      },
      {
        title: '로그 수집 · 공격 흐름 분석',
        detail: 'WAF·NGFW·SIEM·서버·DB 로그 정규화, 출발지 IP → 자산 → ATT&CK → CAPEC → CWE 흐름 추적',
      },
      {
        title: '킬체인 탐지 관제',
        detail: '동일 출발지의 다단계 전술을 인시던트로 승격하고 위험도·XAI 근거와 대응 권고 제공',
      },
      {
        title: '라벨링 · 지식 DB',
        detail: 'AI 사전 라벨 검수(Gold 확정), Sigma 초안과 STIX 2.1 번들 생성',
      },
    ],
    status: 'Status / Live demo',
    url: threatGraphUrl,
    urlLabel: 'ThreatGraph SecOps 콘솔 바로가기',
    ctaLabel: '상담 신청',
    inquiryType: 'threatgraph',
  },
  {
    id: 'secudecode',
    code: '03',
    meta: 'Product / Payload Decoder & Threat Analysis',
    name: 'SecuDecode SOC Workstation',
    category: '페이로드 디코딩 · 위협 시그니처 · IoC 분석',
    description:
      '브라우저 메모리에서만 동작하는 SOC 페이로드 분석 워크스테이션입니다. 인코딩된 공격 페이로드를 단계별로 풀어보고, 위협 시그니처와 IoC를 Defang 형태로 안전하게 공유합니다. 분석 대상 페이로드는 외부로 전송되지 않습니다.',
    featuresLabel: 'Workstation / Decoding Chain',
    features: [
      {
        title: '다단계 디코딩 체인',
        detail: '패킷 Hex, URL/한글(EUC-KR), Base64, Hex/CharCode 엔진을 최대 10단계로 연결',
      },
      {
        title: '위협 시그니처 스캔',
        detail: 'SQLi, XSS, 커맨드 인젝션/RCE, LFI, Log4j/JNDI 패턴 자동 탐지와 위험도 표시',
      },
      {
        title: 'IoC 추출 · Defang 공유',
        detail: 'IP, URL, 도메인, 해시(MD5/SHA1/SHA256) 추출 후 hxxp/[.] Defang으로 안전하게 복사',
      },
      {
        title: '로컬 전용 · 안전 렌더링',
        detail: '입력 최대 2MB, 브라우저 메모리만 사용하고 디코딩 결과는 순수 텍스트로만 표시',
      },
    ],
    status: 'Status / Live demo',
    url: secuDecodeUrl,
    urlLabel: 'SecuDecode 바로가기',
    ctaLabel: '상담 신청',
    inquiryType: 'secudecode',
  },
  {
    id: 'seccheck',
    code: '04',
    meta: 'Product / Website Security Check Tool',
    name: 'SecCheck One',
    category: '원페이지 웹사이트 공개 보안점검',
    description:
      '회원가입 없이 URL 입력만으로 공개 웹사이트의 보안 상태를 점검하는 무저장 웹 보안 진단 도구입니다. 점검 결과는 서버에 저장되지 않으며, 브라우저에서 바로 내보낼 수 있습니다.',
    featuresLabel: 'Check / Public Surface',
    features: [
      {
        title: 'HTTPS · 보안 헤더 점검',
        detail: 'HTTPS 연결과 리디렉션, 보안 헤더를 수집해 통과/주의/취약으로 평가',
      },
      {
        title: '인증서 · 쿠키 확인',
        detail: '인증서 만료일과 쿠키 보안 설정을 URL 입력만으로 10초 내 확인',
      },
      {
        title: 'DNS · 정책 파일 분석',
        detail: 'SPF/DMARC/CAA 레코드와 security.txt·robots.txt 정책 파일을 병렬 조회',
      },
      {
        title: '무저장 · 권한 확인형',
        detail: '점검 권한 확인 동의 후 수행하고, 결과는 서버에 저장 없이 PNG/PDF로 내보내기',
      },
    ],
    status: 'Status / Live demo',
    url: secCheckOneUrl,
    urlLabel: 'SecCheck One 바로가기',
    ctaLabel: '상담 신청',
    inquiryType: 'seccheck',
  },
  {
    id: 'vciso',
    code: '05',
    featured: true,
    meta: 'Product / vCISO Certification Platform',
    name: 'CertLab vCISO',
    category: 'ISMS-P·ISO 27001 통합 인증 관리 플랫폼',
    description:
      '구독형 vCISO 고객에게 제공하는 ISMS-P·ISO 27001 통합 인증 관리 플랫폼입니다. 16주 표준 WBS와 동적 간트 일정, ISMS-P 101개 통제항목 운영명세서(SoA), 붙임1 인증신청서 자동 생성, 제출서류 체크리스트와 보안 문서함을 한 콘솔에서 관리합니다. 테넌트 단위 데이터 격리와 역할 기반 접근통제, 모든 변경에 대한 감사 로그를 기본으로 합니다.',
    featuresLabel: 'Console / Certification Lifecycle',
    features: [
      {
        title: 'WBS·동적 간트 일정',
        detail: '16주 표준 WBS 기반 간트 차트. 시작일·주차·기간 변경 시 종료일이 자동 계산되고 CSV로 내보내기',
      },
      {
        title: 'ISMS-P 101개 통제항목 SoA',
        detail: '관리체계 16·보호대책 64·개인정보 21개 항목을 필터·검색·인라인 저장하고 CSV 내보내기',
      },
      {
        title: '인증신청서·제출 체크리스트',
        detail: '붙임1 신청서 자동 생성·인쇄, 다수인증 분할 계산, 인증특례 문구 삽입, 제출서류 체크리스트 제공',
      },
      {
        title: '보안 문서함·감사 로그',
        detail: '5분류 문서 버전·검토일 관리와 화이트리스트 업로드, 모든 변경 이력 기록, 테넌트 격리·RBAC',
      },
    ],
    status: 'Status / Account required',
    url: vcisoPlatformUrl,
    urlLabel: 'vCISO 플랫폼 바로가기',
    ctaLabel: 'vCISO 상담',
    inquiryType: 'vciso',
  },
];
