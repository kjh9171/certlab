import { useEffect, useRef, useState } from 'react';
import type {
  ChangeEvent,
  FormEvent,
  KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import {
  INQUIRY_LIMITS,
  PLAN_OPTIONS,
  validateInquiry,
} from '../../shared/inquiry';
import type {
  InquiryApiResponse,
  InquiryErrors,
  InquiryPayload,
  InquiryPlan,
} from '../../shared/inquiry';

interface ContactDrawerProps {
  open: boolean;
  initialPlan: InquiryPlan;
  initialMessage?: string;
  onClose: () => void;
}

interface FormState {
  company: string;
  name: string;
  email: string;
  phone: string;
  plan: InquiryPlan;
  message: string;
  privacyAgreed: boolean;
  website: string;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

function createInitialForm(plan: InquiryPlan, message = ''): FormState {
  return {
    company: '',
    name: '',
    email: '',
    phone: '',
    plan,
    message,
    privacyAgreed: false,
    website: '',
  };
}

function readApiResponse(value: unknown): InquiryApiResponse | null {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return null;

  const record = value as Record<string, unknown>;
  if (typeof record.success !== 'boolean' || typeof record.message !== 'string') {
    return null;
  }

  return { success: record.success, message: record.message };
}

export function ContactDrawer({
  open,
  initialPlan,
  initialMessage = '',
  onClose,
}: ContactDrawerProps) {
  const [form, setForm] = useState<FormState>(() =>
    createInitialForm(initialPlan, initialMessage),
  );
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [feedback, setFeedback] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const panelRef = useRef<HTMLElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;

    setForm((current) => ({
      ...current,
      plan: initialPlan,
      message: initialMessage || current.message,
    }));
    setErrors({});
    setFeedback('');
    setStatus((current) => (current === 'success' ? 'idle' : current));

    const focusTimer = window.setTimeout(() => firstFieldRef.current?.focus(), 120);
    const handleEscape = (event: globalThis.KeyboardEvent): void => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleEscape);
    document.body.dataset.drawerOpen = 'true';

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleEscape);
      delete document.body.dataset.drawerOpen;
    };
  }, [open, initialPlan, initialMessage, onClose]);

  const closeDrawer = (): void => {
    if (status === 'success') {
      setForm(createInitialForm(initialPlan, initialMessage));
      setStatus('idle');
      setFeedback('');
    }
    onClose();
  };

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]): void => {
    setForm((current) => ({ ...current, [field]: value }));
    if (field !== 'website') {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    if (status === 'submitting') return;

    const payload: InquiryPayload = { ...form };
    const validation = validateInquiry(payload);

    if (!validation.valid) {
      setErrors(validation.errors);
      setFeedback(validation.formError ?? '');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setErrors({});
    setFeedback('');

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data: unknown = await response.json().catch(() => null);
      const apiResponse = readApiResponse(data);

      if (!response.ok || !apiResponse || !apiResponse.success) {
        setStatus('error');
        setFeedback(
          apiResponse?.message ?? `요청을 처리하지 못했습니다. (HTTP ${response.status})`,
        );
        return;
      }

      setStatus('success');
      setFeedback(apiResponse.message);
      setForm(createInitialForm(initialPlan, initialMessage));
    } catch {
      setStatus('error');
      setFeedback('네트워크 오류로 접수하지 못했습니다. 잠시 후 다시 시도해 주세요.');
    }
  };

  const handlePanelKeyDown = (event: ReactKeyboardEvent<HTMLElement>): void => {
    if (event.key !== 'Tab') return;

    const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), select:not([disabled]), textarea:not([disabled]), a[href]',
    );
    if (!focusable || focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const handleInputChange =
    (field: 'company' | 'name' | 'email' | 'phone' | 'website') =>
    (event: ChangeEvent<HTMLInputElement>): void => {
      updateField(field, event.target.value);
    };

  return (
    <div
      className={`fixed inset-0 z-50 ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
      aria-hidden={!open}
    >
      <div
        className="drawer-backdrop absolute inset-0 bg-black/60 backdrop-blur-[2px]"
        data-open={open}
        onClick={closeDrawer}
        aria-hidden="true"
      />

      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-drawer-title"
        data-open={open}
        inert={!open}
        onKeyDown={handlePanelKeyDown}
        className="drawer-panel absolute inset-y-0 right-0 flex w-full max-w-[560px] flex-col border-l border-line bg-panel"
      >
        <div className="flex items-start justify-between gap-6 border-b border-line px-6 py-5">
          <div>
            <p className="mono-label text-[9px]">FREE SECURITY CHECKUP</p>
            <h2
              id="contact-drawer-title"
              className="mt-2 text-xl font-semibold tracking-[-0.02em]"
            >
              무료 간이 보안 진단
            </h2>
            <p className="mt-2 text-[12px] leading-5 text-dim">
              영업일 기준 24시간 이내에 담당자가 연락드립니다.
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-line text-lg text-muted transition-colors duration-300 hover:border-line-strong hover:text-fg"
            aria-label="상담 신청 창 닫기"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {status === 'success' ? (
            <div className="flex h-full flex-col justify-center py-16">
              <span
                className="flex h-12 w-12 items-center justify-center border border-accent/40 font-mono text-xl text-accent"
                aria-hidden="true"
              >
                ✓
              </span>
              <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em]">
                신청이 접수되었습니다.
              </h3>
              <p className="mt-3 text-[13px] leading-6 text-muted">{feedback}</p>
              <button type="button" onClick={closeDrawer} className="btn-solid mt-8 w-full">
                확인
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="company" className="mono-label mb-2 block text-[9px] text-muted">
                    회사명 <span className="text-fg">*</span>
                  </label>
                  <input
                    ref={firstFieldRef}
                    id="company"
                    name="company"
                    type="text"
                    value={form.company}
                    onChange={handleInputChange('company')}
                    maxLength={INQUIRY_LIMITS.company}
                    autoComplete="organization"
                    className="field"
                    placeholder="(주)알파랩"
                    aria-invalid={Boolean(errors.company)}
                    aria-describedby={errors.company ? 'company-error' : undefined}
                  />
                  {errors.company ? (
                    <p id="company-error" className="field-error">
                      {errors.company}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="name" className="mono-label mb-2 block text-[9px] text-muted">
                    담당자 성함 / 직책 <span className="text-fg">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleInputChange('name')}
                    maxLength={INQUIRY_LIMITS.name}
                    autoComplete="name"
                    className="field"
                    placeholder="김철수 CTO"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name ? (
                    <p id="name-error" className="field-error">
                      {errors.name}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="mono-label mb-2 block text-[9px] text-muted">
                    업무용 이메일 <span className="text-fg">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleInputChange('email')}
                    maxLength={INQUIRY_LIMITS.email}
                    autoComplete="email"
                    inputMode="email"
                    className="field"
                    placeholder="cto@alphalab.kr"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email ? (
                    <p id="email-error" className="field-error">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="phone" className="mono-label mb-2 block text-[9px] text-muted">
                    연락처 <span className="text-fg">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleInputChange('phone')}
                    maxLength={INQUIRY_LIMITS.phone}
                    autoComplete="tel"
                    inputMode="tel"
                    className="field"
                    placeholder="010-1234-5678"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                  />
                  {errors.phone ? (
                    <p id="phone-error" className="field-error">
                      {errors.phone}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label htmlFor="plan" className="mono-label mb-2 block text-[9px] text-muted">
                  관심 패키지 <span className="text-fg">*</span>
                </label>
                <select
                  id="plan"
                  name="plan"
                  value={form.plan}
                  onChange={(event) =>
                    updateField('plan', event.target.value as InquiryPlan)
                  }
                  className="field"
                  aria-invalid={Boolean(errors.plan)}
                  aria-describedby={errors.plan ? 'plan-error' : undefined}
                >
                  {PLAN_OPTIONS.map((plan) => (
                    <option key={plan} value={plan}>
                      {plan}
                    </option>
                  ))}
                </select>
                {errors.plan ? (
                  <p id="plan-error" className="field-error">
                    {errors.plan}
                  </p>
                ) : null}
              </div>

              <div>
                <div className="mb-2 flex items-baseline justify-between">
                  <label htmlFor="message" className="mono-label text-[9px] text-muted">
                    현재 보안 고민사항 <span className="text-dim">(선택)</span>
                  </label>
                  <span className="font-mono text-[9px] text-dim">
                    {form.message.length} / {INQUIRY_LIMITS.message}
                  </span>
                </div>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={(event) => updateField('message', event.target.value)}
                  maxLength={INQUIRY_LIMITS.message}
                  className="field resize-y"
                  placeholder="예: 다음 달 대기업 납품 보안점검 대응이 필요합니다."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message ? (
                  <p id="message-error" className="field-error">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleInputChange('website')}
                />
              </div>

              <div>
                <label htmlFor="privacy-agreed" className="flex items-start gap-3">
                  <input
                    id="privacy-agreed"
                    name="privacyAgreed"
                    type="checkbox"
                    checked={form.privacyAgreed}
                    onChange={(event) =>
                      updateField('privacyAgreed', event.target.checked)
                    }
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#fafafa]"
                    aria-invalid={Boolean(errors.privacyAgreed)}
                    aria-describedby={errors.privacyAgreed ? 'privacy-error' : 'privacy-help'}
                  />
                  <span className="text-[11px] leading-5 text-muted">
                    <span className="font-semibold text-fg">
                      [필수] 개인정보 수집 및 이용에 동의합니다.
                    </span>
                    <span id="privacy-help" className="mt-1 block text-dim">
                      수집 항목: 회사명, 담당자명, 이메일, 연락처 · 이용 목적: 상담 및
                      무료 진단 안내 · 보유 기간: 처리 완료 후 1년
                    </span>
                  </span>
                </label>
                {errors.privacyAgreed ? (
                  <p id="privacy-error" className="field-error">
                    {errors.privacyAgreed}
                  </p>
                ) : null}
              </div>

              {feedback ? (
                <div
                  role="alert"
                  className="border border-danger/40 bg-danger/5 px-3 py-2.5 text-[11px] leading-5 text-danger"
                >
                  {feedback}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={status === 'submitting'}
                aria-busy={status === 'submitting'}
                className="btn-solid w-full disabled:cursor-not-allowed disabled:opacity-50"
              >
                {status === 'submitting' ? '접수 중...' : '무료 진단 신청하기'}
                <span aria-hidden="true">→</span>
              </button>
            </form>
          )}
        </div>
      </aside>
    </div>
  );
}
