import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import {
  INQUIRY_LIMITS,
  INQUIRY_TYPES,
  INQUIRY_TYPE_LABELS,
  isInquiryApiResponse,
  validateInquiry,
} from '../../../shared/inquiry';
import type {
  InquiryErrors,
  InquiryPayload,
  InquiryType,
} from '../../../shared/inquiry';
import { useTheme } from '../../lib/theme';
import { TurnstileWidget } from '../TurnstileWidget';

/** 빌드 타임 공개 키. .env.local 또는 Workers Builds 환경변수로 주입합니다. */
const TURNSTILE_SITE_KEY = (
  import.meta.env.VITE_TURNSTILE_SITE_KEY ?? ''
).trim();

interface ContactFormProps {
  /** 서비스 행에서 문의 유형을 미리 선택할 때 사용합니다. key가 바뀔 때마다 반영됩니다. */
  preset: { type: InquiryType; key: number };
  onOpenPrivacy: () => void;
}

interface FormState {
  company: string;
  email: string;
  inquiryType: InquiryType;
  message: string;
  privacyAgreed: boolean;
  website: string;
}

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error';

function createInitialForm(type: InquiryType = 'vciso'): FormState {
  return {
    company: '',
    email: '',
    inquiryType: type,
    message: '',
    privacyAgreed: false,
    website: '',
  };
}

export function ContactForm({ preset, onOpenPrivacy }: ContactFormProps) {
  const theme = useTheme();
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState<FormState>(() => createInitialForm());
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [feedback, setFeedback] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [canRetry, setCanRetry] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileReset, setTurnstileReset] = useState(0);

  // 서비스 행에서 상담 링크를 눌렀을 때 문의 유형을 동기화합니다.
  useEffect(() => {
    if (preset.key === 0) return;

    setForm((current) => ({ ...current, inquiryType: preset.type }));
    setErrors((current) => ({ ...current, inquiryType: undefined }));
    setFeedback('');
    setCanRetry(false);
    setStatus((current) => (current === 'loading' ? current : 'idle'));
  }, [preset.key, preset.type]);

  const updateField = <K extends keyof FormState>(
    field: K,
    value: FormState[K],
  ): void => {
    setForm((current) => ({ ...current, [field]: value }));

    if (field !== 'website') {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }

    if (status === 'error') {
      setStatus('idle');
      setFeedback('');
      setCanRetry(false);
    }
  };

  const handleInputChange =
    (field: 'company' | 'email' | 'website') =>
    (event: ChangeEvent<HTMLInputElement>): void => {
      updateField(field, event.target.value);
    };

  const handleTurnstileToken = (token: string): void => {
    setTurnstileToken(token);
    if (token) {
      setErrors((current) => ({ ...current, turnstileToken: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    if (status === 'loading') return;

    const payload: InquiryPayload = {
      company: form.company,
      email: form.email,
      inquiryType: form.inquiryType,
      message: form.message,
      privacyAgreed: form.privacyAgreed,
      turnstileToken,
      website: form.website,
    };

    const validation = validateInquiry(payload);
    const nextErrors: InquiryErrors = { ...validation.errors };

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      nextErrors.turnstileToken = '보안 확인을 완료해 주세요.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setFeedback(validation.formError ?? '입력값을 확인해 주세요.');
      setCanRetry(false);
      setStatus('error');
      return;
    }

    setStatus('loading');
    setErrors({});
    setFeedback('');
    setCanRetry(false);

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data: unknown = await response.json().catch(() => null);
      const apiResponse = isInquiryApiResponse(data) ? data : null;

      if (!response.ok || !apiResponse?.success) {
        setStatus('error');
        setCanRetry(true);
        setFeedback(
          apiResponse?.message ??
            `요청을 처리하지 못했습니다. (HTTP ${response.status})`,
        );
        setTurnstileReset((current) => current + 1);
        return;
      }

      setStatus('success');
      setFeedback(apiResponse.message);
    } catch {
      setStatus('error');
      setCanRetry(true);
      setFeedback('네트워크 오류로 접수하지 못했습니다. 잠시 후 다시 시도해 주세요.');
      setTurnstileReset((current) => current + 1);
    }
  };

  const resetForm = (): void => {
    setForm(createInitialForm(preset.type));
    setErrors({});
    setFeedback('');
    setStatus('idle');
    setCanRetry(false);
    setTurnstileToken('');
    setTurnstileReset((current) => current + 1);
  };

  const submitting = status === 'loading';

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-surface py-24 lg:py-28"
    >
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="label-en">Contact / NDA</p>
          <h2
            id="contact-title"
            className="headline mt-4 text-[clamp(1.7rem,3vw,2.4rem)] text-ink"
          >
            20분 인증 사전 진단 신청
          </h2>
          <p className="mt-5 max-w-[460px] text-[14px] leading-7 text-body">
            20분 화상·전화로 현재 준비 상황을 듣고, 인증 대응과 개인정보
            리스크의 우선순위를 정리해 드립니다. 상담 이후 진행 여부는 자유롭게
            결정하시면 됩니다.
          </p>

          <dl className="mt-8 border-t border-line">
            <div className="grid grid-cols-[104px_1fr] gap-4 border-b border-line py-3.5">
              <dt className="meta">응답 SLA</dt>
              <dd className="text-[12px] leading-5 text-body">
                영업일 기준 1일 이내 회신
              </dd>
            </div>
            <div className="grid grid-cols-[104px_1fr] gap-4 border-b border-line py-3.5">
              <dt className="meta">비밀유지</dt>
              <dd className="text-[12px] leading-5 text-body">
                상담 내용은 NDA 하에 다뤄지며 진단 목적 외로 사용되지 않습니다.
              </dd>
            </div>
            <div className="grid grid-cols-[104px_1fr] gap-4 border-b border-line py-3.5">
              <dt className="meta">수집 최소화</dt>
              <dd className="text-[12px] leading-5 text-body">
                회사명과 업무용 이메일 외의 정보는 필수로 받지 않습니다.
              </dd>
            </div>
            <div className="grid grid-cols-[104px_1fr] gap-4 border-b border-line py-3.5">
              <dt className="meta">직접 문의</dt>
              <dd>
                <a href="mailto:gimjonghwan319@gmail.com" className="text-link">
                  gimjonghwan319@gmail.com
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <div className="border border-line bg-panel p-6 sm:p-8">
            {status === 'success' ? (
              <div className="flex h-full flex-col justify-center py-10">
                <span
                  className="flex h-10 w-10 items-center justify-center border border-line font-mono text-[11px] font-semibold text-success"
                  aria-hidden="true"
                >
                  OK
                </span>
                <h3 className="mt-6 text-[22px] font-semibold tracking-[-0.02em] text-ink">
                  신청이 접수되었습니다.
                </h3>
                <p className="mt-3 text-[13px] leading-6 text-body">{feedback}</p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="btn-primary mt-8 w-full"
                >
                  새 문의 작성
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                className="relative space-y-5"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-company" className="field-label">
                      회사명 <span className="text-brand">*</span>
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      value={form.company}
                      onChange={handleInputChange('company')}
                      maxLength={INQUIRY_LIMITS.company}
                      autoComplete="organization"
                      className="field"
                      placeholder="(주)알파랩"
                      aria-invalid={Boolean(errors.company)}
                      aria-describedby={errors.company ? 'contact-company-error' : undefined}
                    />
                    {errors.company ? (
                      <p id="contact-company-error" className="field-error">
                        {errors.company}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="field-label">
                      업무용 이메일 <span className="text-brand">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleInputChange('email')}
                      maxLength={INQUIRY_LIMITS.email}
                      autoComplete="email"
                      inputMode="email"
                      className="field"
                      placeholder="ciso@company.kr"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    />
                    {errors.email ? (
                      <p id="contact-email-error" className="field-error">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-type" className="field-label">
                    문의 유형 <span className="text-brand">*</span>
                  </label>
                  <select
                    id="contact-type"
                    name="inquiryType"
                    value={form.inquiryType}
                    onChange={(event) =>
                      updateField('inquiryType', event.target.value as InquiryType)
                    }
                    className="field"
                    aria-invalid={Boolean(errors.inquiryType)}
                    aria-describedby={errors.inquiryType ? 'contact-type-error' : undefined}
                  >
                    {INQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {INQUIRY_TYPE_LABELS[type]}
                      </option>
                    ))}
                  </select>
                  {errors.inquiryType ? (
                    <p id="contact-type-error" className="field-error">
                      {errors.inquiryType}
                    </p>
                  ) : null}
                </div>

                <div>
                  <div className="mb-2 flex items-baseline justify-between gap-4">
                    <label htmlFor="contact-message" className="field-label mb-0">
                      문의 내용 <span className="text-muted">(선택)</span>
                    </label>
                    <span className="font-mono text-[10px] text-muted">
                      {form.message.length} / {INQUIRY_LIMITS.message}
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={(event) => updateField('message', event.target.value)}
                    maxLength={INQUIRY_LIMITS.message}
                    className="field resize-y"
                    placeholder="예: ISMS-P 인증 준비 단계와 개인정보 처리 흐름을 함께 점검하고 싶습니다."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  />
                  {errors.message ? (
                    <p id="contact-message-error" className="field-error">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                {/* 허니팟: 봇만 채우는 숨김 필드 */}
                <div
                  className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden"
                  aria-hidden="true"
                >
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={handleInputChange('website')}
                  />
                </div>

                <div className="flex items-start gap-3">
                  <input
                    id="contact-privacy"
                    name="privacyAgreed"
                    type="checkbox"
                    checked={form.privacyAgreed}
                    onChange={(event) =>
                      updateField('privacyAgreed', event.target.checked)
                    }
                    className="mt-0.5 h-4 w-4 shrink-0 accent-brand-solid"
                    aria-invalid={Boolean(errors.privacyAgreed)}
                    aria-describedby={
                      errors.privacyAgreed
                        ? 'contact-privacy-error'
                        : 'contact-privacy-help'
                    }
                  />
                  <div className="min-w-0">
                    <label
                      htmlFor="contact-privacy"
                      className="text-[11px] font-semibold leading-5 text-ink"
                    >
                      [필수] 개인정보 수집 및 이용에 동의합니다.
                    </label>
                    <p
                      id="contact-privacy-help"
                      className="mt-1 text-[11px] leading-5 text-muted"
                    >
                      수집 항목: 회사명, 업무용 이메일, 문의 유형, 문의 내용(선택) ·
                      목적: 상담 회신 · 보유 기간: 처리 완료 후 1년 ·{' '}
                      <button
                        type="button"
                        onClick={onOpenPrivacy}
                        className="underline underline-offset-2 transition-colors hover:text-ink"
                      >
                        자세히
                      </button>
                    </p>
                    {errors.privacyAgreed ? (
                      <p id="contact-privacy-error" className="field-error">
                        {errors.privacyAgreed}
                      </p>
                    ) : null}
                  </div>
                </div>

                {TURNSTILE_SITE_KEY ? (
                  <div>
                    <TurnstileWidget
                      siteKey={TURNSTILE_SITE_KEY}
                      theme={theme}
                      resetSignal={turnstileReset}
                      onToken={handleTurnstileToken}
                    />
                    {errors.turnstileToken ? (
                      <p className="field-error">{errors.turnstileToken}</p>
                    ) : null}
                  </div>
                ) : null}

                {status === 'error' && feedback ? (
                  <div role="alert" className="alert alert-error">
                    <span className="min-w-0 flex-1">{feedback}</span>
                    {canRetry ? (
                      <button
                        type="button"
                        onClick={() => formRef.current?.requestSubmit()}
                        className="shrink-0 font-semibold underline underline-offset-2"
                      >
                        재시도
                      </button>
                    ) : null}
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting}
                  aria-busy={submitting}
                  className="btn-primary w-full"
                >
                  {submitting ? (
                    <>
                      <span className="spinner" aria-hidden="true" />
                      접수 중...
                    </>
                  ) : (
                    <>
                      {status === 'error' && canRetry ? '다시 시도' : '상담 신청하기'}
                      <span aria-hidden="true">→</span>
                    </>
                  )}
                </button>

                <p className="text-center font-mono text-[10px] leading-5 text-muted">
                  Received data is used for consultation only / retained 1 year
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
