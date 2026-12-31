/**
 * 문의 폼 스키마 (프론트엔드 ↔ Cloudflare Worker 공용)
 *
 * - 화이트리스트 방식으로 알려진 필드만 읽고 검증합니다.
 * - 전화번호·사업자번호 등 상담에 불필요한 개인정보는 수집하지 않습니다.
 * - 서버(Worker)와 클라이언트가 동일한 검증 규칙을 사용합니다.
 */

export const INQUIRY_TYPES = [
  'vciso',
  'certification',
  'secuprivacy',
  'threatgraph',
  'secudecode',
  'seccheck',
  'other',
] as const;

export type InquiryType = (typeof INQUIRY_TYPES)[number];

export const INQUIRY_TYPE_LABELS: Record<InquiryType, string> = {
  vciso: '구독형 vCISO',
  certification: 'ISMS-P / ISO 27001 인증 대응',
  secuprivacy: 'secuPrivacy (개인정보 관리 SaaS)',
  threatgraph: 'ThreatGraph SecOps (보안위협 대응)',
  secudecode: 'SecuDecode (페이로드 디코딩·IoC 분석)',
  seccheck: 'SecCheck One (웹사이트 보안점검)',
  other: '기타',
};

export interface InquiryPayload {
  company: string;
  email: string;
  inquiryType: InquiryType;
  message: string;
  privacyAgreed: boolean;
  /** Cloudflare Turnstile 위젯이 발급한 일회성 토큰. */
  turnstileToken: string;
  /** 허니팟: 사람은 반드시 비워 둔다. */
  website: string;
}

/** 알림 전송에만 사용하는, 이스케이프·정규화가 끝난 문의 데이터. */
export interface SanitizedInquiry {
  company: string;
  email: string;
  inquiryType: InquiryType;
  message: string;
}

export interface InquiryApiResponse {
  success: boolean;
  ok?: boolean;
  message: string;
}

export type InquiryField =
  | 'company'
  | 'email'
  | 'inquiryType'
  | 'message'
  | 'privacyAgreed'
  | 'turnstileToken';

export type InquiryErrors = Partial<Record<InquiryField, string>>;

export interface InquiryValidationResult {
  valid: boolean;
  errors: InquiryErrors;
  formError?: string;
  sanitized?: SanitizedInquiry;
}

export const INQUIRY_LIMITS = {
  company: 100,
  email: 120,
  message: 2000,
  turnstileToken: 2048,
} as const;

export const EMAIL_PATTERN =
  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export function isInquiryType(value: string): value is InquiryType {
  return (INQUIRY_TYPES as readonly string[]).includes(value);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readString(source: Record<string, unknown>, key: string): string {
  const value = source[key];
  return typeof value === 'string' ? value.trim() : '';
}

/**
 * HTML/Telegram parse_mode 및 XSS 방지를 위한 특수문자 이스케이프.
 */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Turnstile 토큰은 길이만 검증해 반환합니다.
 * 토큰은 비밀값이 아니지만, 비정상적으로 긴 입력은 사이트 검증 호출 전에 차단합니다.
 */
export function readTurnstileToken(raw: unknown): string {
  if (!isRecord(raw)) return '';
  const value = raw.turnstileToken;
  if (typeof value !== 'string') return '';
  const token = value.trim();
  if (token.length === 0 || token.length > INQUIRY_LIMITS.turnstileToken) return '';
  return token;
}

/**
 * 프론트엔드와 Cloudflare Workers 양측에서 공통으로 사용하는 엄격 검증.
 * 알려진 필드 외의 값은 무시(화이트리스트)합니다.
 */
export function validateInquiry(raw: unknown): InquiryValidationResult {
  if (!isRecord(raw)) {
    return {
      valid: false,
      errors: {},
      formError: '잘못된 요청 형식입니다.',
    };
  }

  const company = readString(raw, 'company');
  const email = readString(raw, 'email');
  const inquiryTypeValue = readString(raw, 'inquiryType');
  const message = readString(raw, 'message');
  const privacyAgreed = raw.privacyAgreed === true;
  const errors: InquiryErrors = {};

  if (!company) {
    errors.company = '회사명을 입력해 주세요.';
  } else if (company.length > INQUIRY_LIMITS.company) {
    errors.company = `회사명은 ${INQUIRY_LIMITS.company}자 이내로 입력해 주세요.`;
  }

  if (!email) {
    errors.email = '업무용 이메일을 입력해 주세요.';
  } else if (email.length > INQUIRY_LIMITS.email || !EMAIL_PATTERN.test(email)) {
    errors.email = '올바른 업무용 이메일 주소를 입력해 주세요.';
  }

  if (!inquiryTypeValue) {
    errors.inquiryType = '문의 유형을 선택해 주세요.';
  } else if (!isInquiryType(inquiryTypeValue)) {
    errors.inquiryType = '지원하지 않는 문의 유형입니다.';
  }

  if (message.length > INQUIRY_LIMITS.message) {
    errors.message = `문의 내용은 ${INQUIRY_LIMITS.message}자 이내로 작성해 주세요.`;
  }

  if (!privacyAgreed) {
    errors.privacyAgreed = '개인정보 수집 및 이용에 동의해 주세요.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      company: escapeHtml(company),
      email: escapeHtml(email),
      inquiryType: inquiryTypeValue as InquiryType,
      message: escapeHtml(message),
    },
  };
}

/** API 응답을 신뢰하기 전에 형태를 확인하는 타입 가드. */
export function isInquiryApiResponse(value: unknown): value is InquiryApiResponse {
  if (!isRecord(value)) return false;
  return typeof value.success === 'boolean' && typeof value.message === 'string';
}
