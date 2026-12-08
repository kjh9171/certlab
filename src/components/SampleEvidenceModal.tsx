import { useEffect, useState } from 'react';
import {
  evidenceControlRows,
  evidenceVulnerabilityRows,
} from '../data/serviceHub';
import type {
  EvidenceStatus,
  RemediationStatus,
  VulnerabilitySeverity,
} from '../types/service';
import { Modal } from './Modal';

type EvidenceTab = 'isms' | 'vuln';

interface SampleEvidenceModalProps {
  open: boolean;
  onClose: () => void;
  onRequestSample: () => void;
}

const CONTROL_STATUS_CLASS: Record<EvidenceStatus, string> = {
  적합: 'border-accent/40 bg-accent/5 text-accent',
  '보완 필요': 'border-danger/50 bg-danger/5 text-danger',
  '부분 이행': 'border-amber-300/40 bg-amber-300/5 text-amber-300',
};

const SEVERITY_CLASS: Record<VulnerabilitySeverity, string> = {
  Critical: 'text-red-300',
  High: 'text-orange-300',
  Medium: 'text-amber-300',
  Low: 'text-muted',
};

const REMEDIATION_CLASS: Record<RemediationStatus, string> = {
  '조치 완료': 'text-accent',
  '조치 중': 'text-amber-300',
  '조치 예정': 'text-muted',
};

export function SampleEvidenceModal({
  open,
  onClose,
  onRequestSample,
}: SampleEvidenceModalProps) {
  const [tab, setTab] = useState<EvidenceTab>('isms');

  useEffect(() => {
    if (open) setTab('isms');
  }, [open]);

  const openIssues = evidenceControlRows.filter((row) => row.status !== '적합').length;
  const criticalCount = evidenceVulnerabilityRows.filter(
    (row) => row.severity === 'Critical',
  ).length;

  return (
    <Modal open={open} onClose={onClose} titleId="evidence-modal-title" panelClassName="max-w-5xl">
      <div className="sticky top-0 z-10 flex items-start justify-between gap-6 border-b border-line bg-panel px-5 py-5 md:px-7">
        <div>
          <p className="mono-label text-[9px]">AI-GENERATED AUDIT EVIDENCE</p>
          <h2 id="evidence-modal-title" className="mt-2 text-xl font-semibold tracking-[-0.02em] md:text-2xl">
            ISMS-P 운영명세서 &amp; 취약점 조치 리포트
          </h2>
          <p className="mt-2 text-[12px] leading-5 text-dim">
            가상의 기업 환경을 기준으로 AI가 생성한 샘플입니다. 실제 산출물은 점검 범위에 따라 달라집니다.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-9 w-9 shrink-0 items-center justify-center border border-line text-lg text-muted transition-colors duration-300 hover:border-line-strong hover:text-fg"
          aria-label="샘플 증적 미리보기 닫기"
        >
          ×
        </button>
      </div>

      <div
        role="tablist"
        aria-label="샘플 증적 유형"
        className="flex gap-1 border-b border-line px-5 md:px-7"
      >
        <button
          type="button"
          role="tab"
          id="evidence-tab-isms"
          aria-selected={tab === 'isms'}
          aria-controls="evidence-panel-isms"
          onClick={() => setTab('isms')}
          className={`border-b-2 px-3 py-3 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
            tab === 'isms'
              ? 'border-fg text-fg'
              : 'border-transparent text-dim hover:text-muted'
          }`}
        >
          ISMS-P 운영명세서
        </button>
        <button
          type="button"
          role="tab"
          id="evidence-tab-vuln"
          aria-selected={tab === 'vuln'}
          aria-controls="evidence-panel-vuln"
          onClick={() => setTab('vuln')}
          className={`border-b-2 px-3 py-3 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
            tab === 'vuln'
              ? 'border-fg text-fg'
              : 'border-transparent text-dim hover:text-muted'
          }`}
        >
          취약점 조치 리포트
        </button>
      </div>

      {tab === 'isms' ? (
        <div
          id="evidence-panel-isms"
          role="tabpanel"
          aria-labelledby="evidence-tab-isms"
          className="px-5 py-6 md:px-7"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border border-line bg-ink px-4 py-3 font-mono text-[10px] tracking-[0.08em] text-muted">
            <span>통제항목 {evidenceControlRows.length}건</span>
            <span className="text-accent">적합 {evidenceControlRows.length - openIssues}건</span>
            <span className="text-danger">보완 {openIssues}건</span>
            <span className="text-dim">최근 점검 2026-11-25</span>
          </div>

          <div className="mt-5 overflow-x-auto border border-line">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <caption className="sr-only">
                ISMS-P 통제항목별 이행 상태와 수집된 감사 증적 예시
              </caption>
              <thead>
                <tr className="border-b border-line bg-ink">
                  {['통제번호', '통제항목', '이행상태', '수집 증적', '담당', '점검일'].map((label) => (
                    <th
                      key={label}
                      scope="col"
                      className="px-3 py-3 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-dim"
                    >
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {evidenceControlRows.map((row) => (
                  <tr key={row.id} className="border-b border-line last:border-b-0">
                    <td className="px-3 py-3 font-mono text-[11px] text-muted">{row.id}</td>
                    <td className="px-3 py-3 text-[12px] text-fg">{row.item}</td>
                    <td className="px-3 py-3">
                      <span
                        className={`inline-flex border px-2 py-0.5 font-mono text-[9px] tracking-[0.06em] ${CONTROL_STATUS_CLASS[row.status]}`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-[11px] leading-5 text-dim">{row.evidence}</td>
                    <td className="px-3 py-3 text-[11px] text-muted">{row.owner}</td>
                    <td className="px-3 py-3 font-mono text-[10px] text-dim">{row.checkedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div
          id="evidence-panel-vuln"
          role="tabpanel"
          aria-labelledby="evidence-tab-vuln"
          className="px-5 py-6 md:px-7"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border border-line bg-ink px-4 py-3 font-mono text-[10px] tracking-[0.08em] text-muted">
            <span>발견 {evidenceVulnerabilityRows.length}건</span>
            <span className="text-red-300">Critical {criticalCount}건</span>
            <span className="text-accent">
              조치 완료 {evidenceVulnerabilityRows.filter((row) => row.status === '조치 완료').length}건
            </span>
            <span className="text-dim">재점검 대기 2026-12-20</span>
          </div>

          <div className="mt-5 overflow-x-auto border border-line">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">
                취약점별 위험도와 조치 상태 예시
              </caption>
              <thead>
                <tr className="border-b border-line bg-ink">
                  {['ID', '취약점', '위험도', '조치상태', '조치기한'].map((label) => (
                    <th
                      key={label}
                      scope="col"
                      className="px-3 py-3 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-dim"
                    >
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {evidenceVulnerabilityRows.map((row) => (
                  <tr key={row.id} className="border-b border-line last:border-b-0">
                    <td className="px-3 py-3 font-mono text-[11px] text-muted">{row.id}</td>
                    <td className="px-3 py-3 text-[12px] text-fg">{row.title}</td>
                    <td className={`px-3 py-3 font-mono text-[10px] ${SEVERITY_CLASS[row.severity]}`}>
                      {row.severity}
                    </td>
                    <td className={`px-3 py-3 text-[11px] ${REMEDIATION_CLASS[row.status]}`}>
                      {row.status}
                    </td>
                    <td className="px-3 py-3 font-mono text-[10px] text-dim">{row.dueDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 border border-line bg-ink p-4">
            <p className="mono-label text-[9px]">AI 조치 권고 요약</p>
            <ul className="mt-3 space-y-2 text-[12px] leading-6 text-muted">
              <li className="flex gap-2">
                <span className="text-accent" aria-hidden="true">+</span>
                H-03 TLS 1.0/1.1 비활성화를 이번 주 내 적용하고 재점검을 요청하세요.
              </li>
              <li className="flex gap-2">
                <span className="text-accent" aria-hidden="true">+</span>
                M-05 디렉터리 리스팅은 웹 서버 설정 한 줄로 차단 가능합니다.
              </li>
              <li className="flex gap-2">
                <span className="text-accent" aria-hidden="true">+</span>
                L-06 서버 버전 헤더는 응답 단계에서 제거하는 것을 권장합니다.
              </li>
            </ul>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-4 border-t border-line px-5 py-5 sm:flex-row sm:items-center sm:justify-between md:px-7">
        <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-dim">
          SAMPLE DATA · NO REAL CUSTOMER INFORMATION
        </p>
        <button
          type="button"
          onClick={onRequestSample}
          className="btn-solid w-full sm:w-auto"
        >
          내 환경 기준 샘플 요청
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </Modal>
  );
}
