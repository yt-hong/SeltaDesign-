import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { cx } from '../utils';
import './Feedback.css';

export type FeedbackStatus = 'positive' | 'cautionary' | 'negative' | 'active';

export const statusIcon = {
  positive: 'check-circle',
  cautionary: 'alert-triangle',
  negative: 'alert-circle',
  active: 'info-circle',
} as const;

export interface ToastProps {
  message: ReactNode;
  /** positive 성공 · cautionary 주의 · negative 실패 · active 안내 */
  status?: FeedbackStatus;
  /** 앞 상태 아이콘 */
  showIcon?: boolean;
  className?: string;
}

/** 토스트(Toast). 동작 결과를 짧게 알리고 몇 초 뒤 사라져요. 버튼은 넣지 않아요 — 버튼이 필요하면 Snackbar. */
export function Toast({ message, status = 'positive', showIcon = true, className }: ToastProps) {
  return (
    <div role={status === 'negative' ? 'alert' : 'status'} className={cx('toast', `feedback--${status}`, className)}>
      {showIcon && <Icon name={statusIcon[status]} variant="solid" size={20} className="feedback__icon" />}
      <span className="text-sm-semibold">{message}</span>
    </div>
  );
}
