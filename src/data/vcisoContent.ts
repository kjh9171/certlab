import type { VcisoContent } from '../types/service';

export const vcisoContent: VcisoContent = {
  navItems: [
    { label: 'vCISO', href: '#vciso' },
    { label: 'Workspaces', href: '#workspaces' },
    { label: 'Governance', href: '#governance' },
    { label: 'Workflow', href: '#workflow' },
    { label: 'Pricing', href: '#pricing' },
  ],

  domainBar: [
    'COMPLIANCE & AUDIT',
    'ASSET GOVERNANCE',
    'VULNERABILITY ASSESSMENT',
    'LOG FORENSICS',
  ],

  manifesto: [
    {
      title: '채용은 리드타임이 있고, 보안 공백은 기다려주지 않습니다.',
      body: '대기업 납품을 앞두고 보안점검이 보류되거나, 투자 실사 질의서가 도착했을 때 전담 보안 인력을 채용하기까지는 3~6개월이 걸립니다. 그 사이 개인정보 유출 사고와 계약 지연 리스크는 그대로 남습니다.',
    },
    {
      title: '구독형 vCISO는 조직에 바로 투입됩니다.',
      body: 'CISO 실무, 침해분석, 컴플라이언스 경험을 가진 전문가가 계약 다음 주부터 월간 운영 체계를 세웁니다. 대기업 보안실사 대응부터 개인정보보호법 컴플라이언스, 월간 취약점 진단까지 하나의 책임 체계로 묶어 관리합니다.',
    },
  ],

  comparisonRows: [
    {
      criterion: '연간 비용',
      inHouse: '전담 시니어 인력 채용 (연 8,000만 원 이상 + 채용·복리후생비)',
      subscription: '맞춤형 월 구독 (Basic·Pro·Enterprise)',
      highlight: '연간 약 70% 절감',
    },
    {
      criterion: '투입 리드타임',
      inHouse: '채용 공고·면접·검증까지 통상 3~6개월',
      subscription: '의사결정 즉시, 채용 리드타임 0일',
      highlight: '리드타임 0일',
    },
    {
      criterion: '퇴사 공백',
      inHouse: '담당자 이탈 시 보안 운영 중단 및 재채용 리스크',
      subscription: '전문가 팀 체계로 퇴사 공백 없음',
      highlight: '공백 제로',
    },
    {
      criterion: '실전 경험',
      inHouse: '1명의 역량에 의존',
      subscription: 'CISO 실무·침해분석·실사 대응 전문가의 즉시 투입',
    },
    {
      criterion: '대외 실사 대응',
      inHouse: '질의서·증적 준비를 담당자 한 명이 병행',
      subscription: '보안 질의서 작성 대행 및 제출용 확인서까지 제공',
    },
  ],

  serviceFeatures: [
    {
      index: '01',
      tag: 'COMPLIANCE & AUDIT',
      title: '대기업·VC 보안실사 & 컴플라이언스',
      description:
        '대기업·VC 보안 질의서를 대리 작성하고 개인정보 처리방침을 정비합니다. ISMS-P·ISO27001 갭 분석과 현장 실사 대응까지 하나의 증적 체계로 관리합니다.',
      deliverables: ['대외 제출용 보안점검 확인서', '개인정보 처리방침', '보안 질의서 회신 초안'],
    },
    {
      index: '02',
      tag: 'ASSET GOVERNANCE',
      title: '정보자산 및 입·퇴사자 권한 통제',
      description:
        '정보자산관리대장을 현행화하고 퇴직자 계정·권한 회수 절차를 정착시킵니다. 입사부터 퇴사까지 계정 생명주기를 체크리스트로 통제합니다.',
      deliverables: ['정보자산관리대장', '입·퇴사자 보안 체크리스트', '권한 회수 확인서'],
    },
    {
      index: '03',
      tag: 'VULNERABILITY ASSESSMENT',
      title: '웹·서버·클라우드 월간 취약점 진단',
      description:
        'OWASP Top 10 기반 웹 진단과 서버·클라우드 설정 점검을 수행합니다. 발견된 항목은 실제 공격 가능성 기준으로 우선순위를 매겨 개발팀이 바로 조치할 수 있는 가이드로 정리합니다.',
      deliverables: ['월간 취약점 진단 리포트', '우선순위별 조치 가이드', '재점검 확인서'],
    },
    {
      index: '04',
      tag: 'LOG FORENSICS',
      title: '보안 로그 정밀 분석 & 침해사고 초동 대응',
      description:
        '방화벽·접근 로그의 이상 징후를 정밀 분석하고 침해 의심 징후에 대한 초동 대응을 자문합니다. 사고 발생 시 증적 보존과 영향 범위 산정을 함께 진행합니다.',
      deliverables: ['이상 징후 분석 리포트', '침해사고 초동 대응 플레이북', '증적 보존 가이드'],
    },
  ],

  workflowSteps: [
    {
      week: 'WEEK 01',
      title: '자산·입퇴사자 통제',
      description:
        '정보자산 대장과 계정 권한을 점검합니다. 신규 입사자 권한 부여, 퇴사자 회수 누락 여부를 확인합니다.',
    },
    {
      week: 'WEEK 02',
      title: '취약점 스캔 및 로그 분석',
      description:
        '웹·서버·클라우드 설정을 스캔하고 방화벽·접근 로그에서 이상 징후를 정밀 분석합니다.',
    },
    {
      week: 'WEEK 03',
      title: '조치 가이드 및 이행 검증',
      description:
        '개발팀이 바로 적용할 수 있도록 우선순위별 조치 가이드를 전달하고, 수정 결과를 재점검합니다.',
    },
    {
      week: 'WEEK 04',
      title: '경영진 리포트 및 브리핑',
      description:
        '월간 보안 현황과 잔여 리스크를 경영진 언어로 정리한 리포트를 전달하고 정기 미팅을 진행합니다.',
    },
  ],

  pricingTiers: [
    {
      id: 'Basic',
      name: 'Basic',
      price: 120,
      target: '임직원 20명 이하 스타트업',
      summary: '필수 통제를 가장 빠르게 갖추는 기본형',
      features: [
        '정보자산관리대장 현행화',
        '입·퇴사자 보안 체크리스트',
        '분기 1회 취약점 스캐닝',
        '개인정보 처리방침 검토',
      ],
      recommended: false,
    },
    {
      id: 'Pro',
      name: 'Pro',
      price: 220,
      target: '임직원 20~70명 성장기업',
      summary: '대기업 납품·투자 실사에 대응하는 표준형',
      features: [
        '월 1회 정밀 취약점 진단 및 이행 점검',
        '월간 보안 로그 정밀 분석',
        '대기업·VC 보안 질의서 작성 대행 월 2건',
        '월 1회 화상 브리핑',
      ],
      recommended: true,
    },
    {
      id: 'Enterprise',
      name: 'Enterprise',
      price: 350,
      target: '임직원 70명 이상 인증·실사 대응',
      summary: 'ISMS-P·ISO27001 인증과 모의해킹까지',
      features: [
        '주간 이상 징후 로그 분석',
        '연 1회 모의해킹',
        'ISMS-P·ISO27001 갭 분석 및 실사 현장 대응',
        '분기별 임직원 보안교육',
      ],
      recommended: false,
    },
  ],

  addOns: [
    {
      title: '대기업 보안실사 긴급 대응',
      price: '150만 원~',
      description: '질의서 마감이 임박한 경우 단건으로 즉시 투입',
    },
    {
      title: '침해사고 로그 정밀 분석',
      price: '200만 원~',
      description: '침해 의심 징후의 영향 범위 산정 및 증적 분석',
    },
  ],
};
