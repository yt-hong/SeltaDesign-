import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { cx, text } from '../utils';
import './EmptyState.css';

export interface EmptyStateProps {
  title: ReactNode;
  description?: ReactNode;
  /** 아이콘. 비우면 문서 아이콘(file-06)이에요. 크기는 lg 40 · sm 32 */
  icon?: ReactNode;
  /** 아래 버튼 (새로 만들기 등) */
  action?: ReactNode;
  /** lg 페이지 · 카드 · sm 표 · 좁은 영역 */
  size?: 'lg' | 'sm';
  /** 어두운 바탕 위 */
  inverse?: boolean;
  className?: string;
}

/** 빈 상태(Empty State v1.2). 보여줄 데이터가 없을 때 이유와 다음 행동을 알려줘요. */
export function EmptyState({ title, description, icon, action, size = 'lg', inverse = false, className }: EmptyStateProps) {
  const s = size === 'lg' ? 40 : 32;
  return (
    <div className={cx('empty-state', `empty-state--${size}`, inverse && 'empty-state--inverse', className)}>
      <span className="empty-state__icon" style={{ width: s, height: s }}>
        {icon ?? <Icon name="file-06" variant="solid" size={s} />}
      </span>
      <div className="empty-state__text">
        <p className={cx('empty-state__title', text(size === 'lg' ? 'md' : 'sm', 'semibold'))}>{title}</p>
        {description && <p className={cx('empty-state__description', text(size === 'lg' ? 'sm' : '2xs'))}>{description}</p>}
      </div>
      {action && <div className="empty-state__action">{action}</div>}
    </div>
  );
}
