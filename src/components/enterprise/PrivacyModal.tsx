import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

const SECTIONS = [
  {
    title: '1. 수집하는 개인정보 항목',
    body: '상담 신청 시 회사명, 담당자 성명·직책, 업무용 이메일, 연락처, 문의 내용을 수집합니다.',
  },
  {
    title: '2. 개인정보의 수집·이용 목적',
    body: '상담 접수 및 회신, 서비스 안내, 계약 이전 단계의 요구사항 정리를 위해 이용합니다.',
  },
  {
    title: '3. 보유 및 이용 기간',
    body: '처리 완료 후 1년간 보관하며, 관련 법령에 별도 보존 기간이 있는 경우 해당 기간 동안 보관합니다.',
  },
  {
    title: '4. 제3자 제공',
    body: '원칙적으로 개인정보를 제3자에게 제공하지 않습니다. 이용자가 사전에 동의한 경우 또는 법령에 따른 요청이 있는 경우에만 제공합니다.',
  },
  {
    title: '5. 이용자의 권리',
    body: '이용자는 언제든지 자신의 개인정보에 대한 열람·정정·삭제·처리정지를 요구할 수 있으며, 요청은 아래 문의처로 접수할 수 있습니다.',
  },
  {
    title: '6. 개인정보 보호를 위한 조치',
    body: '개인정보는 상담 목적 외로 사용하지 않으며, 접근 권한을 최소화하고 전송 구간 암호화(HTTPS)를 적용합니다.',
  },
  {
    title: '7. 문의처',
    body: '개인정보 관련 문의: gimjonghwan319@gmail.com',
  },
] as const;

export function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="privacy-title"
      className="m-auto w-[min(640px,calc(100vw-32px))]"
    >
      <div className="border border-slate-300 bg-white">
        <div className="flex items-start justify-between gap-6 border-b border-slate-200 px-6 py-5">
          <div>
            <p className="label-en text-[10px] text-brand">Privacy Policy</p>
            <h2
              id="privacy-title"
              className="mt-2 text-[20px] font-bold tracking-[-0.02em] text-slate-900"
            >
              개인정보처리방침
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-slate-200 text-slate-500 transition-colors duration-200 hover:border-slate-400 hover:text-slate-900"
            aria-label="개인정보처리방침 닫기"
          >
            <X size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[70vh] space-y-5 overflow-y-auto px-6 py-6 text-[13px] leading-6 text-slate-600">
          <p>
            CertLab(이하 &quot;회사&quot;)은 이용자의 개인정보를 중요하게 생각하며,
            「개인정보 보호법」 등 관련 법령을 준수합니다.
          </p>

          {SECTIONS.map((section) => (
            <div key={section.title}>
              <h3 className="text-[13px] font-semibold text-slate-900">{section.title}</h3>
              <p className="mt-1.5">{section.body}</p>
            </div>
          ))}

          <p className="border-t border-slate-100 pt-5 text-[11px] text-slate-500">
            시행일: 2026. 12. 9.
          </p>
        </div>
      </div>
    </dialog>
  );
}
