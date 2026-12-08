import { useState } from 'react';
import type { InquiryPlan } from '../../shared/inquiry';
import {
  needsCloudNotice,
  servicePhases,
  serviceWorkspaces,
} from '../data/serviceHub';
import type { ServicePhaseId, ServiceWorkspace } from '../types/service';

interface ServiceWorkspacesSectionProps {
  onOpenCloudNotice: (service: ServiceWorkspace) => void;
  onOpenScan: () => void;
  onOpenContact: (plan: InquiryPlan, message: string) => void;
}

type PhaseFilter = 'all' | ServicePhaseId;

const BADGE_CLASS: Record<string, string> = {
  FREE: 'border-accent/40 bg-accent/5 text-accent',
  PRO: 'border-cyan-300/40 bg-cyan-300/5 text-cyan-300',
  ENTERPRISE: 'border-amber-300/40 bg-amber-300/5 text-amber-300',
};

export function ServiceWorkspacesSection({
  onOpenCloudNotice,
  onOpenScan,
  onOpenContact,
}: ServiceWorkspacesSectionProps) {
  const [filter, setFilter] = useState<PhaseFilter>('all');

  const filters: Array<{ id: PhaseFilter; label: string; count: number }> = [
    { id: 'all', label: '전체 워크스페이스', count: serviceWorkspaces.length },
    ...servicePhases.map((phase) => ({
      id: phase.id,
      label: phase.title,
      count: serviceWorkspaces.filter((service) => service.phase === phase.id).length,
    })),
  ];

  const visiblePhases = servicePhases.filter(
    (phase) => filter === 'all' || phase.id === filter,
  );

  return (
    <section id="workspaces" className="border-t border-line py-24 md:py-32">
      <div className="shell">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mono-label">// 02 — AI SECUSUITE</p>
            <h2 className="section-title mt-5">7개 서비스 워크스페이스</h2>
          </div>
          <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-dim">
            DIAGNOSE → INTELLIGENCE → GOVERNANCE
          </p>
        </div>

        <p className="body-copy mt-5 max-w-[680px] text-[15px]">
          도입 순서대로 3단계 파이프라인을 구성했습니다. 무료 진단으로 시작해
          관제 인텔리전스를 거쳐 인증·감사 증적 체계로 확장합니다.
        </p>

        <div
          className="mt-10 flex gap-1 overflow-x-auto border-b border-line pb-px"
          role="group"
          aria-label="서비스 단계 필터"
        >
          {filters.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item.id)}
                className={`shrink-0 border border-b-0 px-3 py-2.5 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors duration-300 sm:px-4 ${
                  active
                    ? 'border-line bg-fg text-ink'
                    : 'border-transparent text-dim hover:text-fg'
                }`}
              >
                {item.label}
                <span className={`ml-2 ${active ? 'text-ink/60' : 'text-dim'}`}>
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>

        {visiblePhases.map((phase) => {
          const phaseServices = serviceWorkspaces.filter(
            (service) => service.phase === phase.id,
          );

          return (
            <div key={phase.id} className="mt-12">
              <div className="grid gap-3 border-t border-line pt-5 md:grid-cols-12 md:items-baseline md:gap-6">
                <div className="md:col-span-3">
                  <p className="font-mono text-[10px] tracking-[0.12em] text-accent">
                    {phase.step}
                  </p>
                  <h3 className="mt-2 text-[18px] font-semibold tracking-[-0.01em]">
                    {phase.title}
                  </h3>
                </div>
                <div className="md:col-span-2">
                  <span className="inline-flex border border-line px-2 py-0.5 font-mono text-[9px] tracking-[0.08em] text-muted">
                    {phase.tier}
                  </span>
                </div>
                <p className="text-[12px] leading-6 text-dim md:col-span-7">
                  {phase.description}
                </p>
              </div>

              <div className="mt-5 grid gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-3">
                {phaseServices.map((service) => (
                  <article key={service.id} className="flex flex-col bg-ink p-5">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex border px-2 py-0.5 font-mono text-[8px] tracking-[0.08em] ${
                          BADGE_CLASS[service.badge] ?? 'border-line text-muted'
                        }`}
                      >
                        {service.badge}
                      </span>
                      <span className="font-mono text-[8px] uppercase tracking-[0.08em] text-dim">
                        {phase.step}
                      </span>
                    </div>

                    <h4 className="mt-4 text-[16px] font-semibold tracking-[-0.01em]">
                      {service.name}
                    </h4>
                    <p className="mt-1 text-[11px] leading-5 text-accent/90">
                      {service.tagline}
                    </p>
                    <p className="mt-3 text-[12px] leading-6 text-muted">
                      {service.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-line pt-4">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2 text-[10px] leading-5 text-dim"
                        >
                          <span className="text-accent" aria-hidden="true">
                            +
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-1 items-end">
                      {service.id === 'public-scan' ? (
                        <button
                          type="button"
                          onClick={onOpenScan}
                          className="link-arrow"
                          aria-label={`${service.name} 무료 점검 시작`}
                        >
                          무료 점검 시작 <span className="arrow" aria-hidden="true">→</span>
                        </button>
                      ) : needsCloudNotice(service.url) ? (
                        <button
                          type="button"
                          onClick={() => onOpenCloudNotice(service)}
                          className="link-arrow"
                          aria-label={`${service.name} 클라우드 버전 오픈 알림 신청`}
                        >
                          클라우드 오픈 알림 신청{' '}
                          <span className="arrow" aria-hidden="true">→</span>
                        </button>
                      ) : (
                        <a
                          href={service.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-arrow"
                          aria-label={`${service.name} 워크스페이스 새 창에서 열기`}
                        >
                          워크스페이스 열기{' '}
                          <span className="arrow" aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          );
        })}

        <div className="mt-8 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-dim">
            LOCAL WORKSPACES OPEN A PRE-NOTIFICATION MODAL · NO BROKEN LINKS
          </p>
          <button
            type="button"
            onClick={() =>
              onOpenContact(
                'Enterprise',
                'AI SecuSuite 7개 워크스페이스 통합 도입 상담을 요청합니다.',
              )
            }
            className="link-arrow shrink-0"
          >
            통합 도입 상담 <span className="arrow" aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
