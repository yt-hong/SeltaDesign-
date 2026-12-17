import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { cx } from '../utils';
import { statusIcon } from './Toast';
import './Feedback.css';

export interface SnackbarProps {
  title: ReactNode;
  description?: ReactNode;
  /** positive 성공 · cautionary 주의 · negative 실패 */
  status?: 'positive' | 'cautionary' | 'negative';
  showIcon?: boolean;
  /** 되돌리기 · 다시 시도 같은 동작 (<UnderlineButton size="xs" />) */
  action?: ReactNode;
  /** 남은 시간 표시 (예: "5초") */
  countdown?: ReactNode;
  className?: string;
}

/** 스낵바(Snackbar). Toast에 동작 버튼이 붙은 알림이에요 — 삭제 후 되돌리기 등. */
export function Snackbar({ title, description, status = 'positive', showIcon = true, action, countdown, className }: SnackbarProps) {
  return (
    <div role={status === 'negative' ? 'alert' : 'status'} className={cx('snackbar', `feedback--${status}`, className)}>
      <div className="snackbar__content">
        {showIcon && <Icon name={statusIcon[status]} variant="solid" size={20} className="feedback__icon" />}
        <div className="snackbar__text">
          <span className="text-sm-semibold">{title}</span>
          {description && <span className="snackbar__description text-xs-regular">{description}</span>}
        </div>
      </div>
      {(countdown || action) && (
        <div className="snackbar__actions">
          {countdown && <span className="snackbar__countdown text-xs-medium">{countdown}</span>}
          {action}
        </div>
      )}
    </div>
  );
}
