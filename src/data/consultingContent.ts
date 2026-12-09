export interface NavItem {
  label: string;
  href: string;
}

export interface TrustItem {
  label: string;
  title: string;
  detail: string;
}

export interface Competency {
  index: string;
  title: string;
  description: string;
  items: string[];
}

export interface ServiceGroup {
  id: string;
  code: string;
  title: string;
  summary: string;
  services: string[];
  inquiryMessage: string;
}

export interface ProcessStep {
  step: string;
  label: string;
  title: string;
  description: string;
  output: string;
}

export const navItems: NavItem[] = [
  { label: '서비스 소개', href: '#service' },
  { label: '핵심 역량', href: '#competencies' },
  { label: '서비스 포트폴리오', href: '#portfolio' },
  { label: '도입 프로세스', href: '#process' },
];

export const trustItems: TrustItem[] = [
  {
    label: 'Certification',
    title: 'ISMS-P · ISO/IEC 27001',
    detail: '인증 취득부터 사후심사까지',
  },
  {
    label: 'Technical Assessment',
    title: '웹·앱 · 클라우드 진단',
    detail: '모의해킹 기반 실증 점검',
  },
  {
    label: 'Compliance',
    title: '개인정보 · 수탁사 대응',
    detail: '규제 대응과 공급망 리스크 관리',
  },
];

export const competencies: Competency[] = [
  {
    index: '01',
    title: '체계적 진단 방법론',
    description:
      '인증 기준과 실제 운영 증적을 교차 검증해, 개선이 필요한 지점을 명확히 도출합니다.',
    items: [
      'ISMS-P 102개 통제항목 · ISO 27001 Annex A 기준 갭 분석',
      '문서·설정·기술 증적 교차 검증',
      '위험도 기반 개선 우선순위 산정',
      '진단 결과보고서 및 조치 가이드 제공',
    ],
  },
  {
    index: '02',
    title: '전문 인력 역량',
    description:
      '보안 거버넌스와 기술 진단을 함께 다루는 실무 전문가가 직접 수행합니다.',
    items: [
      'CISO · vCISO 자문 및 인증 심사 대응 경험',
      '웹·앱 모의해킹, 클라우드 설정 점검 수행',
      '경영진·이사회 보고용 리스크 요약',
      '고객사 담당자 대상 실무 워크숍',
    ],
  },
  {
    index: '03',
    title: '인증 획득 및 사후관리',
    description:
      '심사 통과에서 끝나지 않고, 인증 유지에 필요한 운영 체계까지 함께 만듭니다.',
    items: [
      '인증 범위 설정 및 신청·심사 대응',
      '결함사항 원인 분석과 보완 지원',
      '사후심사·정기 점검 준비',
      '증적 수집 템플릿과 운영 자동화',
    ],
  },
  {
    index: '04',
    title: '실무 밀착형 운영',
    description:
      '문서만 남는 보안이 아니라, 현장에서 반복적으로 작동하는 체계를 설계합니다.',
    items: [
      '보안 정책·지침·절차서 체계화',
      '월간 보안 점검 및 이행 현황 리포트',
      '개발팀·인프라팀 조치 지원',
      '구독형 vCISO 상시 자문',
    ],
  },
];

export const serviceGroups: ServiceGroup[] = [
  {
    id: 'isms',
    code: '01',
    title: '정보보호 관리체계 컨설팅',
    summary: 'ISMS-P · ISO 27001 인증 취득과 유지 전 과정을 지원합니다.',
    services: [
      'ISMS-P 인증 준비 · 심사 대응',
      'ISO/IEC 27001 · 27701 구축',
      '정보보호 정책 · 지침 체계화',
      '사후심사 · 상시 점검 운영',
    ],
    inquiryMessage: 'ISMS-P / ISO 27001 인증 컨설팅 범위를 문의합니다.',
  },
  {
    id: 'offsec',
    code: '02',
    title: '기술적 취약점 진단',
    summary: '웹·앱·클라우드 자산을 실제 공격 관점에서 검증합니다.',
    services: [
      '웹 · 모바일 앱 모의해킹',
      '클라우드 설정 · 권한 진단',
      '인프라 · 네트워크 취약점 점검',
      '조치 이행점검 · 결과 리포트',
    ],
    inquiryMessage: '웹/앱 모의해킹 및 클라우드 취약점 진단 범위를 문의합니다.',
  },
  {
    id: 'vciso',
    code: '03',
    title: '구독형 vCISO 자문',
    summary: '전담 보안 조직이 없는 기업을 위한 상시 보안 의사결정 체계.',
    services: [
      '보안 거버넌스 · 연간 계획 수립',
      '보안 예산 · 투자 우선순위 자문',
      '경영진 · 이사회 리스크 보고',
      '침해사고 대응 자문',
    ],
    inquiryMessage: '구독형 vCISO 자문 서비스를 문의합니다.',
  },
  {
    id: 'privacy',
    code: '04',
    title: '개인정보 · 수탁사 컴플라이언스',
    summary: '개인정보 보호와 공급망 보안 리스크를 함께 관리합니다.',
    services: [
      '개인정보 영향평가(PIA)',
      '수탁사 보안 실태 점검',
      '처리방침 · 내부 관리계획 정비',
      '침해사고 대응 훈련',
    ],
    inquiryMessage: '개인정보 컴플라이언스 및 수탁사 점검을 문의합니다.',
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: 'Step 01',
    label: 'Diagnose',
    title: '현황 분석 및 갭 진단',
    description:
      '인터뷰·문서 검토·기술 점검으로 현재 수준과 인증 요건 간 차이를 식별합니다.',
    output: '갭 분석표 · 위험 우선순위',
  },
  {
    step: 'Step 02',
    label: 'Roadmap',
    title: '개선 로드맵 및 체계 수립',
    description:
      '사업 일정과 예산을 고려해 정책·조직·기술 개선 순서를 설계합니다.',
    output: '개선 로드맵 · 정책 체계',
  },
  {
    step: 'Step 03',
    label: 'Implement',
    title: '이행 지원 및 기술 점검',
    description:
      '정책 수립부터 취약점 조치, 심사 증적 준비까지 실무를 함께 수행합니다.',
    output: '조치 결과보고서 · 심사 대응',
  },
  {
    step: 'Step 04',
    label: 'Monitor',
    title: '사후 관리 및 지속 모니터링',
    description:
      '인증 유지와 보안 수준 고도화를 위한 상시 점검·자문을 이어갑니다.',
    output: '월간 점검 리포트 · vCISO 자문',
  },
];
