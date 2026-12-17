import { useEffect, useId, useRef, type ReactNode } from 'react';
import { IconButton } from '../Button/IconButton';
import { Icon } from '../Icon/Icon';
import { Separator } from '../Separator/Separator';
import { cx } from '../utils';
import './Modal.css';

export type ModalStatus = 'info' | 'success' | 'warning' | 'error' | 'loading';

/** 상태 아이콘(Modal v1.2/Status Icon). 가운데 정렬 모달 위쪽 48px 원. */
export function ModalStatusIcon({ status = 'info' }: { status?: ModalStatus }) {
  const name = { info: 'info-circle', success: 'check-circle', warning: 'alert-triangle', error: 'alert-circle' } as const;
  return (
    <span className={cx('modal-status', `modal-status--${status}`)} aria-hidden="true">
      {status === 'loading' ? <Icon name="loading-spinner" variant="graphics" size={28} className="modal-status__spin" /> : <Icon name={name[status]} size={28} />}
    </span>
  );
}

/** 모달 뒤 어두운 막(Scrim v1.2). */
export function Scrim({ onClick, children }: { onClick?: () => void; children?: ReactNode }) {
  return (
    <div className="scrim" onMouseDown={(e) => e.target === e.currentTarget && onClick?.()}>
      {children}
    </div>
  );
}

export interface ModalProps {
  open: boolean;
  /** 닫기 버튼 · Esc · 바깥 누르기 */
  onClose?: () => void;
  /** left 제목 + 내용(폼 · 목록) · center 상태 아이콘 + 짧은 메시지(확인 · 경고) */
  type?: 'left' | 'center';
  /** left: 머리 제목 · center: 메시지 제목 */
  title: ReactNode;
  /** left: 제목 아래 보조 설명 */
  supportingText?: ReactNode;
  /** center: 제목 아래 본문 한두 문장 */
  body?: ReactNode;
  /** center: 위쪽 상태 아이콘. 비우면 숨겨요. */
  status?: ModalStatus;
  /** left: 내용 영역 · center: 본문 아래 추가 내용 */
  children?: ReactNode;
  /** 아래 버튼 영역 (<ActionBar />). 비우면 숨겨요. */
  actions?: ReactNode;
  /** 버튼 영역 위 구분선 */
  separator?: boolean;
  /** 오른쪽 위 × */
  showClose?: boolean;
  /** none이면 내용 영역 여백 없이 (표 · 목록을 꽉 채울 때) */
  padding?: 'default' | 'none';
  /** 너비(px) */
  width?: number;
  /** 바깥(Scrim)을 눌러도 닫지 않아요 — 입력 중인 폼 등 */
  persistent?: boolean;
  className?: string;
}

/** 모달(Modal v1.2). 흐름을 멈추고 확인 · 입력을 받을 때 써요. Esc · 바깥 누르기로 닫혀요. */
export function Modal({
  open,
  onClose,
  type = 'left',
  title,
  supportingText,
  body,
  status,
  children,
  actions,
  separator = true,
  showClose = true,
  padding = 'default',
  width = 400,
  persistent = false,
  className,
}: ModalProps) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const bodyId = useId();
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose?.();
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      prev?.focus?.();
    };
  }, [open, onClose]);
  if (!open) return null;
  const close = showClose && onClose && (
    <IconButton variant="ghost" size="xs" label="닫기" icon={<Icon name="x-close" />} onClick={onClose} className="modal__close" />
  );
  return (
    <Scrim onClick={persistent ? undefined : onClose}>
      <div
        ref={ref}
        role={type === 'center' && (status === 'warning' || status === 'error') ? 'alertdialog' : 'dialog'}
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={body ? bodyId : undefined}
        tabIndex={-1}
        className={cx('modal', `modal--${type}`, className)}
        style={{ width }}
      >
        {type === 'left' ? (
          <>
            <div className="modal__header">
              <div className="modal__title-row">
                <h2 id={titleId} className="modal__title text-lg-semibold">{title}</h2>
                {close}
              </div>
              {supportingText && <p className="modal__supporting text-sm-regular">{supportingText}</p>}
            </div>
            <div className={cx('modal__content', padding === 'none' && 'modal__content--flush')}>{children}</div>
          </>
        ) : (
          <>
            <div className="modal__center">
              {status && <ModalStatusIcon status={status} />}
              <div className="modal__text">
                <h2 id={titleId} className="modal__title text-lg-semibold">{title}</h2>
                {body && <p id={bodyId} className="modal__body text-sm-regular">{body}</p>}
              </div>
              {children}
            </div>
            {close}
          </>
        )}
        {actions && (
          <div className="modal__actions">
            {separator && <Separator />}
            {actions}
          </div>
        )}
      </div>
    </Scrim>
  );
}
