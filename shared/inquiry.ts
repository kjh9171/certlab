export const PLAN_OPTIONS = ['Basic', 'Pro', 'Enterprise', '단건 실사/분석'] as const;

export type InquiryPlan = (typeof PLAN_OPTIONS)[number];

export interface InquiryPayload {
  company: string;
  name: string;
  email: string;
  phone: string;
  plan: InquiryPlan;
  message: string;
  privacyAgreed: boolean;
  website: string;
}

export interface SanitizedInquiry {
  company: string;
  name: string;
  email: string;
  phone: string;
  plan: InquiryPlan;
  message: string;
}

export interface InquiryApiResponse {
  success: boolean;
  ok?: boolean;
  message: string;
}

export type InquiryField =
  | 'company'
  | 'name'
  | 'email'
  | 'phone'
  | 'plan'
  | 'message'
  | 'privacyAgreed';

export type InquiryErrors = Partial<Record<InquiryField, string>>;

export interface InquiryValidationResult {
  valid: boolean;
  errors: InquiryErrors;
  formError?: string;
  sanitized?: SanitizedInquiry;
}

export const INQUIRY_LIMITS = {
  company: 100,
  name: 50,
  email: 120,
  phone: 30,
  message: 1000,
} as const;

export const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
export const PHONE_PATTERN = /^[0-9+\-().\s]{7,30}$/;

export function isInquiryPlan(value: string): value is InquiryPlan {
  return (PLAN_OPTIONS as readonly string[]).includes(value);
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
 * 프론트엔드와 Cloudflare Workers 양측에서 공통으로 사용하는 엄격 검증.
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
  const name = readString(raw, 'name');
  const email = readString(raw, 'email');
  const phone = readString(raw, 'phone');
  const planValue = readString(raw, 'plan');
  const message = readString(raw, 'message');
  const privacyAgreed = raw.privacyAgreed === true;
  const errors: InquiryErrors = {};

  if (!company) {
    errors.company = '회사명을 입력해 주세요.';
  } else if (company.length > INQUIRY_LIMITS.company) {
    errors.company = `회사명은 ${INQUIRY_LIMITS.company}자 이내로 입력해 주세요.`;
  }

  if (!name) {
    errors.name = '담당자 성함과 직책을 입력해 주세요.';
  } else if (name.length > INQUIRY_LIMITS.name) {
    errors.name = `담당자 정보는 ${INQUIRY_LIMITS.name}자 이내로 입력해 주세요.`;
  }

  if (!email) {
    errors.email = '업무용 이메일을 입력해 주세요.';
  } else if (email.length > INQUIRY_LIMITS.email || !EMAIL_PATTERN.test(email)) {
    errors.email = '올바른 업무용 이메일 주소를 입력해 주세요.';
  }

  if (!phone) {
    errors.phone = '연락처를 입력해 주세요.';
  } else if (!PHONE_PATTERN.test(phone)) {
    errors.phone = '연락처는 숫자와 -, +, 괄호만 사용해 7~30자로 입력해 주세요.';
  }

  if (!planValue) {
    errors.plan = '관심 패키지를 선택해 주세요.';
  } else if (!isInquiryPlan(planValue)) {
    errors.plan = '지원하지 않는 패키지입니다.';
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
      name: escapeHtml(name),
      email: escapeHtml(email),
      phone: escapeHtml(phone),
      plan: planValue as InquiryPlan,
      message: escapeHtml(message || '(별도 기재 내용 없음)'),
    },
  };
}
