import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { normalizeScanTarget } from '../../shared/scan';
import type {
  ScanApiResponse,
  ScanFinding,
  ScanFindingStatus,
  ScanResult,
  ScanSeverity,
} from '../../shared/scan';
import { Modal } from './Modal';

interface ScanModalProps {
  open: boolean;
  onClose: () => void;
}

type ScanStatus = 'idle' | 'scanning' | 'success' | 'error';

const STATUS_ORDER: Record<ScanFindingStatus, number> = { fail: 0, warn: 1, pass: 2 };
const SEVERITY_ORDER: Record<ScanSeverity, number> = { high: 0, medium: 1, low: 2, info: 3 };

const STATUS_CLASS: Record<ScanFindingStatus, string> = {
  fail: 'border-danger/50 bg-danger/5 text-danger',
  warn: 'border-amber-300/40 bg-amber-300/5 text-amber-300',
  pass: 'border-accent/40 bg-accent/5 text-accent',
};

const STATUS_LABEL: Record<ScanFindingStatus, string> = {
  fail: 'FAIL',
  warn: 'WARN',
  pass: 'PASS',
};

const GRADE_CLASS: Record<ScanResult['grade'], string> = {
  A: 'text-accent',
  B: 'text-emerald-300',
  C: 'text-amber-300',
  D: 'text-danger',
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readScanResponse(value: unknown): ScanApiResponse | null {
  if (!isRecord(value)) return null;
  if (typeof value.success !== 'boolean' || typeof value.message !== 'string') return null;

  const rawResult = value.result;
  if (!isRecord(rawResult)) {
    return { success: value.success, message: value.message };
  }

  const findings = Array.isArray(rawResult.findings)
    ? rawResult.findings.filter(
        (finding): finding is ScanFinding =>
          isRecord(finding) &&
          typeof finding.id === 'string' &&
          typeof finding.title === 'string' &&
          typeof finding.detail === 'string' &&
          typeof finding.severity === 'string' &&
          typeof finding.status === 'string',
      )
    : [];

  const grade = rawResult.grade;
  if (
    typeof rawResult.target !== 'string' ||
    typeof rawResult.finalStatus !== 'number' ||
    typeof rawResult.score !== 'number' ||
    typeof rawResult.checkedAt !== 'string' ||
    (grade !== 'A' && grade !== 'B' && grade !== 'C' && grade !== 'D')
  ) {
    return { success: value.success, message: value.message };
  }

  return {
    success: value.success,
    message: value.message,
    result: {
      target: rawResult.target,
      finalStatus: rawResult.finalStatus,
      score: rawResult.score,
      grade,
      findings,
      checkedAt: rawResult.checkedAt,
    },
  };
}

export function ScanModal({ open, onClose }: ScanModalProps) {
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState<ScanStatus>('idle');
  const [feedback, setFeedback] = useState('');
  const [result, setResult] = useState<ScanResult | null>(null);

  useEffect(() => {
    if (!open) return;
    setUrl('');
    setStatus('idle');
    setFeedback('');
    setResult(null);
  }, [open]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    if (status === 'scanning') return;

    const target = normalizeScanTarget(url);
    if (!target.ok) {
      setStatus('error');
      setFeedback(target.message);
      return;
    }

    setStatus('scanning');
    setFeedback('');
    setResult(null);

    try {
      const response = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: target.url }),
      });
      const data: unknown = await response.json().catch(() => null);
      const apiResponse = readScanResponse(data);

      if (!response.ok || !apiResponse || !apiResponse.success || !apiResponse.result) {
        setStatus('error');
        setFeedback(
          apiResponse?.message ?? `점검을 완료하지 못했습니다. (HTTP ${response.status})`,
        );
        return;
      }

      setStatus('success');
      setResult(apiResponse.result);
    } catch {
      setStatus('error');
      setFeedback('네트워크 오류로 점검하지 못했습니다. 잠시 후 다시 시도해 주세요.');
    }
  };

  const sortedFindings = result
    ? [...result.findings].sort(
        (a, b) =>
          STATUS_ORDER[a.status] - STATUS_ORDER[b.status] ||
          SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity],
      )
    : [];

  return (
    <Modal open={open} onClose={onClose} titleId="scan-modal-title" panelClassName="max-w-3xl">
      <div className="flex items-start justify-between gap-6 border-b border-line px-5 py-5 md:px-7">
        <div>
          <p className="mono-label text-[9px]">PHASE 1 · PUBLIC WEB SCAN</p>
          <h2 id="scan-modal-title" className="mt-2 text-xl font-semibold tracking-[-0.02em]">
            공개 웹 보안점검
          </h2>
          <p className="mt-2 text-[12px] leading-5 text-dim">
            공개 인터넷에서 접근 가능한 URL의 응답 헤더·쿠키·HTTPS 설정을 점검합니다.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-9 w-9 shrink-0 items-center justify-center border border-line text-lg text-muted transition-colors duration-300 hover:border-line-strong hover:text-fg"
          aria-label="공개 웹 보안점검 모달 닫기"
        >
          ×
        </button>
      </div>

      <div className="px-5 py-6 md:px-7">
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="scan-url" className="mono-label mb-2 block text-[9px]">
            점검 대상 URL
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              id="scan-url"
              name="url"
              type="text"
              inputMode="url"
              autoComplete="url"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              maxLength={300}
              placeholder="example.com 또는 https://example.com"
              className="field flex-1"
              aria-describedby="scan-help"
            />
            <button
              type="submit"
              disabled={status === 'scanning'}
              className="btn-solid shrink-0 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === 'scanning' ? '점검 중...' : '무료 점검'}
              <span aria-hidden="true">→</span>
            </button>
          </div>
          <p id="scan-help" className="mt-2 font-mono text-[9px] tracking-[0.06em] text-dim">
            내부·사설 주소는 점검할 수 없습니다 · 1분에 최대 5회
          </p>
        </form>

        {feedback ? (
          <div
            role="alert"
            className="mt-5 border border-danger/40 bg-danger/5 px-3 py-2.5 text-[11px] leading-5 text-danger"
          >
            {feedback}
          </div>
        ) : null}

        {result ? (
          <div className="mt-7">
            <div className="flex flex-col gap-5 border border-line bg-ink p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="mono-label text-[9px]">TARGET</p>
                <p className="mt-1 truncate font-mono text-[12px] text-fg">{result.target}</p>
                <p className="mt-1 font-mono text-[10px] text-dim">
                  HTTP {result.finalStatus} · checked {new Date(result.checkedAt).toLocaleString('ko-KR')}
                </p>
              </div>
              <div className="flex shrink-0 items-baseline gap-3">
                <span className={`font-mono text-4xl leading-none ${GRADE_CLASS[result.grade]}`}>
                  {result.grade}
                </span>
                <div>
                  <p className="mono-label text-[9px]">SCORE</p>
                  <p className="font-mono text-lg text-fg">{result.score}/100</p>
                </div>
              </div>
            </div>

            <ul className="mt-5 border-t border-line">
              {sortedFindings.map((finding) => (
                <li
                  key={finding.id}
                  className="grid gap-2 border-b border-line py-3 sm:grid-cols-[76px_1fr] sm:gap-4"
                >
                  <span
                    className={`inline-flex h-fit w-fit items-center border px-2 py-0.5 font-mono text-[9px] tracking-[0.06em] ${STATUS_CLASS[finding.status]}`}
                  >
                    {STATUS_LABEL[finding.status]}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-[12px] font-semibold text-fg">{finding.title}</h3>
                      <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-dim">
                        {finding.severity}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-5 text-dim">{finding.detail}</p>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-[10px] leading-5 text-dim">
              본 점검은 공개 응답 헤더 기반의 간이 진단으로, 실제 취약점 존재 여부를 확정하지 않습니다.
              심층 진단은 vCISO 상담에서 진행됩니다.
            </p>
          </div>
        ) : null}
      </div>
    </Modal>
  );
}
