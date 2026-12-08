import type { ServiceWorkspace } from '../types/service';
import { Modal } from './Modal';

interface CloudNoticeModalProps {
  service: ServiceWorkspace | null;
  onClose: () => void;
  onNotify: () => void;
}

export function CloudNoticeModal({
  service,
  onClose,
  onNotify,
}: CloudNoticeModalProps) {
  return (
    <Modal
      open={service !== null}
      onClose={onClose}
      titleId="cloud-notice-title"
      panelClassName="max-w-xl"
    >
      {service ? (
        <>
          <div className="flex items-start justify-between gap-6 border-b border-line px-5 py-5 md:px-7">
            <div>
              <p className="mono-label text-[9px]">CLOUD WORKSPACE · COMING SOON</p>
              <h2
                id="cloud-notice-title"
                className="mt-2 text-xl font-semibold tracking-[-0.02em]"
              >
                클라우드 버전 오픈 사전 알림 신청
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 shrink-0 items-center justify-center border border-line text-lg text-muted transition-colors duration-300 hover:border-line-strong hover:text-fg"
              aria-label="클라우드 오픈 알림 모달 닫기"
            >
              ×
            </button>
          </div>

          <div className="px-5 py-6 md:px-7">
            <div className="flex items-center gap-3">
              <span className="border border-amber-300/40 bg-amber-300/5 px-2 py-0.5 font-mono text-[9px] tracking-[0.08em] text-amber-300">
                LOCAL / INTERNAL
              </span>
              <span className="font-mono text-[10px] tracking-[0.08em] text-dim">
                {service.badge}
              </span>
            </div>

            <h3 className="mt-5 text-[17px] font-semibold leading-7">{service.name}</h3>
            <p className="mt-3 text-[13px] leading-6 text-muted">
              현재 이 워크스페이스는 로컬·내부 버전으로만 운영 중이라 외부 링크가
              준비되어 있지 않습니다. 클라우드 버전이 오픈되면 사전 알림을 가장
              먼저 보내드립니다.
            </p>

            <ul className="mt-5 space-y-2 border-t border-line pt-4">
              {service.deliverables.map((item) => (
                <li key={item} className="flex gap-2 text-[12px] leading-5 text-dim">
                  <span className="text-accent" aria-hidden="true">+</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 border border-line bg-ink p-4">
              <p className="mono-label text-[9px]">사전 알림 신청 시 안내드리는 내용</p>
              <ul className="mt-3 space-y-1.5 text-[11px] leading-5 text-muted">
                <li>· 클라우드 버전 오픈 일정 및 얼리 액세스 초대</li>
                <li>· 초기 도입 고객 대상 온보딩·마이그레이션 지원</li>
                <li>· Enterprise / vCISO 고객 우선 안내</li>
              </ul>
            </div>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <button type="button" onClick={onNotify} className="btn-solid flex-1">
                사전 알림 신청
                <span aria-hidden="true">→</span>
              </button>
              <button type="button" onClick={onClose} className="btn-outline sm:w-auto">
                나중에
              </button>
            </div>
            <p className="mono-label mt-3 text-[8px] text-dim">
              NO SPAM · OPENS IN THE INQUIRY FORM · CANCEL ANYTIME
            </p>
          </div>
        </>
      ) : null}
    </Modal>
  );
}
