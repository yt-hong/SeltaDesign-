import type { HTMLAttributes, ReactNode } from 'react';
import { cx, text } from '../utils';
import './Card.css';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** outlined 흰 바탕 + 테두리 · filled 회색 바탕 */
  variant?: 'outlined' | 'filled';
  /** 선택됨 — 파란 테두리 */
  selected?: boolean;
  /** 누를 수 있는 카드 — 마우스를 올리면 테두리가 진해져요. */
  interactive?: boolean;
  /** CardHeader · CardBody */
  children: ReactNode;
}

/** 카드(Card v1.2). CardHeader + CardBody로 내용을 묶어요. */
export function Card({ variant = 'outlined', selected = false, interactive = false, className, children, ...rest }: CardProps) {
  return (
    <div
      className={cx('card', `card--${variant}`, selected && 'card--selected', interactive && 'card--interactive', className)}
      {...(interactive ? { tabIndex: 0, 'aria-pressed': selected } : {})}
      {...rest}
    >
      {children}
    </div>
  );
}

export interface CardHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  /** 제목 옆 뱃지 */
  badge?: ReactNode;
  /** 오른쪽 버튼 영역 */
  action?: ReactNode;
  /** md 제목 18 · sm 제목 16 */
  size?: 'md' | 'sm';
  /** 아래 구분선 */
  separator?: boolean;
  className?: string;
}

/** 카드 머리(Card Header v1.2). */
export function CardHeader({ title, description, badge, action, size = 'md', separator = false, className }: CardHeaderProps) {
  return (
    <div className={cx('card-header', `card-header--${size}`, separator && 'card-header--separator', className)}>
      <div className="card-header__titles">
        <div className="card-header__title-row">
          <span className={cx('card-header__title', text(size === 'md' ? 'lg' : 'md', 'semibold'))}>{title}</span>
          {badge}
        </div>
        {description && <p className={cx('card-header__description', text(size === 'md' ? 'sm' : 'xs'))}>{description}</p>}
      </div>
      {action && <div className="card-header__action">{action}</div>}
    </div>
  );
}

export interface CardBodyProps {
  children: ReactNode;
  /** md · sm — 카드 머리 크기와 맞춰요. */
  size?: 'md' | 'sm';
  /** none이면 안쪽 여백 없이 꽉 채워요 (표 · 이미지). */
  padding?: 'default' | 'none';
  className?: string;
}

/** 카드 본문(Card Body v1.2). */
export function CardBody({ children, size = 'md', padding = 'default', className }: CardBodyProps) {
  return <div className={cx('card-body', `card-body--${size}`, padding === 'none' && 'card-body--flush', className)}>{children}</div>;
}
