import type {
  EvidenceControlRow,
  EvidenceVulnerabilityRow,
  ServicePhase,
  ServiceWorkspace,
  VcisoModelRow,
  VcisoRole,
} from '../types/service';

/**
 * 채용 / 외주 컨설팅 / 구독형 vCISO 3자 비교.
 * 금액은 공개 시장가 기준 추정 범위이며 계약 시 확정됩니다.
 */
export const vcisoModelRows: VcisoModelRow[] = [
  {
    criterion: '연간 비용',
    hire: '1억~1.5억 원 (시니어 1명 인건비·복리후생)',
    consulting: '건별 3,000만~1억 원',
    vciso: '월 120만~350만 원 구독',
    highlight: '최대 70% 절감',
  },
  {
    criterion: '투입 리드타임',
    hire: '채용·검증까지 3~6개월',
    consulting: '계약 후 2~4주',
    vciso: '계약 후 5영업일',
    highlight: '즉시 투입',
  },
  {
    criterion: '운영 범위',
    hire: '채용된 1명의 역량에 의존',
    consulting: '프로젝트 기간 한정',
    vciso: '상시 운영 + 월간 사이클',
  },
  {
    criterion: '인증·감사 증적',
    hire: '담당자가 직접 준비',
    consulting: '심사 직전 문서 위주',
    vciso: 'ISMS-P / ISO27001 상시 축적',
  },
  {
    criterion: '개인정보·수탁사 점검',
    hire: '별도 인력·예산 필요',
    consulting: '별도 견적',
    vciso: 'SecuPrivacy로 포함',
  },
  {
    criterion: '경영진 보고',
    hire: '내부 보고 체계 필요',
    consulting: '최종 결과보고 1회',
    vciso: '월간 리포트 + 브리핑',
  },
  {
    criterion: '책임 범위',
    hire: '내부 인사 책임',
    consulting: '산출물 납품 후 종료',
    vciso: '운영 책임 + 증적 유지',
    highlight: '지속 책임',
  },
];

/** vCISO가 실제로 수행하는 4대 핵심 역할. */
export const vcisoRoles: VcisoRole[] = [
  {
    index: '01',
    title: '상시 취약점·위협 모니터링',
    description:
      '공개 노출면과 MITRE ATT&CK 기반 탐지 커버리지를 매월 점검해 공격 가능 경로를 먼저 줄입니다.',
    capabilities: [
      '공개 보안점검 월간 스캔',
      'ATT&CK 히트맵 갱신',
      '위험도 기반 조치 우선순위',
    ],
    workspace: 'Public Scan · ATT&CK Heatmap',
  },
  {
    index: '02',
    title: 'ISMS-P / ISO27001 심사·감사 증적 자동화',
    description:
      '통제항목별 증적을 상시 수집하고 심사 질의서 대응과 부적합 시정조치를 하나의 흐름으로 추적합니다.',
    capabilities: [
      '증적 자동 수집·버전 관리',
      '심사 질의서 대응 초안',
      '부적합 시정조치 이행 추적',
    ],
    workspace: 'SecuFlow',
  },
  {
    index: '03',
    title: '개인정보보호 컴플라이언스·수탁사 점검',
    description:
      '개인정보 처리 흐름과 수탁사 현황을 점검하고 처리방침·내부규정 정비까지 함께 수행합니다.',
    capabilities: [
      '처리 흐름·수탁사 실태 점검',
      '처리방침·내부규정 정비',
      'PIA / 영향평가 지원',
    ],
    workspace: 'SecuPrivacy',
  },
  {
    index: '04',
    title: '보안 심의 결재·경영진 월간 리포트',
    description:
      '보안 심의 안건을 정리해 결재 라인에 올리고, 잔여 리스크를 경영진 언어로 매월 보고합니다.',
    capabilities: [
      '보안 심의·결재 파이프라인',
      '월간 경영진 보안 리포트',
      '리스크 수용 의사결정 지원',
    ],
    workspace: 'vCISO Monthly Report',
  },
];

/** 도입 순서를 이해할 수 있도록 구성한 3단계 파이프라인. */
export const servicePhases: ServicePhase[] = [
  {
    id: 'phase-1',
    step: 'PHASE 1',
    title: '즉시 진단·분석',
    tier: 'FREE START',
    description:
      '도메인만 있으면 바로 시작. 가입 전에도 공개 노출면과 페이로드를 확인합니다.',
  },
  {
    id: 'phase-2',
    step: 'PHASE 2',
    title: '위협 인텔리전스·관제',
    tier: 'PRO',
    description:
      '공격자 관점의 탐지 공백을 시각화하고 AI 분석으로 상시 관제 체계를 세웁니다.',
  },
  {
    id: 'phase-3',
    step: 'PHASE 3',
    title: '거버넌스·감사 증적',
    tier: 'ENTERPRISE / vCISO',
    description:
      '인증 심사와 수탁사 점검, 경영진 보고까지 증적이 자동으로 쌓이는 운영 체계입니다.',
  },
];

/**
 * 7개 서비스 워크스페이스.
 * `url`이 비어 있거나 localhost를 포함하면 외부 창을 열지 않고
 * "클라우드 버전 오픈 사전 알림 신청" 모달로 연결합니다.
 */
export const serviceWorkspaces: ServiceWorkspace[] = [
  {
    id: 'public-scan',
    name: '공개 웹 보안점검',
    phase: 'phase-1',
    badge: 'FREE',
    tagline: '도메인 하나로 공개 노출면 즉시 점검',
    description:
      'HTTPS·보안 헤더·쿠키 속성·서버 정보 노출을 공격자 관점에서 확인하고 위험도순 조치 가이드를 제공합니다.',
    url: '',
    deliverables: ['보안 헤더 6종 점검', '위험도 점수·등급', '즉시 조치 가이드'],
  },
  {
    id: 'secudecode',
    name: 'secuDecode',
    phase: 'phase-1',
    badge: 'FREE',
    tagline: '난독화·인코딩 페이로드 해독',
    description:
      'SOC 분석관을 위한 멀티 인코딩 디코더. Base64, URL, Hex, JWT 페이로드를 한 번에 해독합니다.',
    url: '',
    deliverables: ['다중 인코딩 자동 해독', 'IOC 추출', 'ATT&CK 전술 매핑'],
  },
  {
    id: 'security-news',
    name: '보안뉴스 브리핑',
    phase: 'phase-1',
    badge: 'FREE',
    tagline: '매일 아침 보안 이슈 3줄 요약',
    description:
      '국내외 보안 뉴스와 취약점 공지(CVE/KISA)를 수집해 경영진이 읽을 수 있는 3줄 요약으로 전달합니다.',
    url: 'http://localhost:3005',
    deliverables: ['일일 3줄 브리핑', 'CVE·KISA 공지 필터', '주간 트렌드 리포트'],
  },
  {
    id: 'attack-heatmap',
    name: 'ATT&CK 히트맵',
    phase: 'phase-2',
    badge: 'PRO',
    tagline: 'MITRE ATT&CK 탐지 커버리지 시각화',
    description:
      '우리 조직이 탐지·차단할 수 있는 전술·기법을 히트맵으로 보여주고 탐지 공백을 우선순위로 정리합니다.',
    url: '',
    deliverables: ['전술별 탐지 커버리지', '탐지 공백 우선순위', 'SIEM 룰 매핑'],
  },
  {
    id: 'ai-lab',
    name: 'CertSecurity AI Lab',
    phase: 'phase-2',
    badge: 'PRO',
    tagline: 'AI 기반 위협 분석·리포트 생성',
    description:
      '로그·악성코드·뉴스를 LLM으로 분석해 공격 맥락과 판단 근거를 함께 제시하는 분석 워크벤치입니다.',
    url: '',
    deliverables: ['공격 맥락 자동 분석', '근거 포함 분석 리포트', '오탐 1차 필터링'],
  },
  {
    id: 'secuflow',
    name: 'SecuFlow',
    phase: 'phase-3',
    badge: 'ENTERPRISE',
    tagline: 'ISMS-P / ISO27001 증적 자동화',
    description:
      '통제항목별 담당자·증적·점검일을 한 곳에서 관리하고 심사 질의서 대응 초안을 자동 생성합니다.',
    url: 'https://certsecuflow.vercel.app/',
    deliverables: ['통제항목 증적 수집', '심사 질의서 대응 초안', '부적합 시정조치 추적'],
  },
  {
    id: 'secuprivacy',
    name: 'SecuPrivacy',
    phase: 'phase-3',
    badge: 'ENTERPRISE',
    tagline: '개인정보 컴플라이언스·수탁사 점검',
    description:
      '개인정보 처리 흐름과 수탁사 현황을 점검하고 처리방침·내부규정 정비까지 지원합니다.',
    url: 'http://localhost:3001',
    deliverables: ['처리 흐름·수탁사 점검', '개인정보 처리방침 정비', 'PIA·영향평가 지원'],
  },
];

const LOCAL_HOST_PATTERN = /(^https?:\/\/)?(localhost|127\.0\.0\.1|\[::1\])([:/]|$)/i;

/** 외부 창을 열면 안 되는(미배포·로컬) 워크스페이스인지 판별. */
export function needsCloudNotice(url: string): boolean {
  return url.trim().length === 0 || LOCAL_HOST_PATTERN.test(url);
}

/* ── Sample audit evidence (fictional data for the preview modal) ─────── */

export const evidenceControlRows: EvidenceControlRow[] = [
  {
    id: '1.1.1',
    item: '정보보호 정책 수립·승인',
    status: '적합',
    evidence: '정보보호정책 v2.3 승인본 (2026-11-14)',
    owner: 'CISO',
    checkedAt: '2026-11-20',
  },
  {
    id: '1.2.1',
    item: '정보보호 조직 구성·운영',
    status: '적합',
    evidence: '보안위원회 회의록 3건',
    owner: '경영진',
    checkedAt: '2026-11-18',
  },
  {
    id: '2.1.1',
    item: '정보자산 식별·관리',
    status: '적합',
    evidence: '정보자산관리대장 214건',
    owner: '인프라팀',
    checkedAt: '2026-11-22',
  },
  {
    id: '2.3.1',
    item: '입·퇴사자 권한 관리',
    status: '보완 필요',
    evidence: '퇴사자 3명 계정 회수 지연 확인',
    owner: '인사팀',
    checkedAt: '2026-11-25',
  },
  {
    id: '2.5.1',
    item: '접근권한 정기 검토',
    status: '적합',
    evidence: '분기 권한 검토 47건 완료',
    owner: '보안팀',
    checkedAt: '2026-11-21',
  },
  {
    id: '2.9.1',
    item: '물리적 접근통제',
    status: '부분 이행',
    evidence: '출입기록 90일 보관 설정 확인 필요',
    owner: '총무팀',
    checkedAt: '2026-11-19',
  },
  {
    id: '3.1.1',
    item: '암호 정책·키 관리',
    status: '적합',
    evidence: 'TLS 1.2+ 전수 점검 결과',
    owner: '인프라팀',
    checkedAt: '2026-11-23',
  },
  {
    id: '3.4.1',
    item: '로그 기록·보관',
    status: '적합',
    evidence: '1년 보관 설정 및 무결성 확인',
    owner: '인프라팀',
    checkedAt: '2026-11-24',
  },
];

export const evidenceVulnerabilityRows: EvidenceVulnerabilityRow[] = [
  {
    id: 'C-01',
    title: 'SQL Injection (로그인 파라미터)',
    severity: 'Critical',
    status: '조치 완료',
    dueDate: '2026-11-12',
  },
  {
    id: 'H-02',
    title: 'Stored XSS (게시판 첨부파일명)',
    severity: 'High',
    status: '조치 완료',
    dueDate: '2026-11-15',
  },
  {
    id: 'H-03',
    title: '취약한 TLS 1.0/1.1 허용',
    severity: 'High',
    status: '조치 중',
    dueDate: '2026-12-05',
  },
  {
    id: 'M-04',
    title: '세션 쿠키 HttpOnly 미설정',
    severity: 'Medium',
    status: '조치 완료',
    dueDate: '2026-11-18',
  },
  {
    id: 'M-05',
    title: '디렉터리 리스팅 노출',
    severity: 'Medium',
    status: '조치 예정',
    dueDate: '2026-12-12',
  },
  {
    id: 'L-06',
    title: '서버 버전 정보 노출',
    severity: 'Low',
    status: '조치 예정',
    dueDate: '2026-12-20',
  },
];
