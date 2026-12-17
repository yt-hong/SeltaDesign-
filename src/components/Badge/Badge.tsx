import type { ReactNode } from 'react';
import { cx, text } from '../utils';
import './Badge.css';

export type BadgeStateColor = 'gray' | 'blue' | 'green' | 'amber' | 'red';
export type BadgeInfoColor = BadgeStateColor | 'brand' | 'pink' | 'orange' | 'indigo' | 'purple' | 'brown';

interface BadgeBaseProps {
  children: ReactNode;
  /** filled 배경색 · outlined 테두리만 */
  variant?: 'filled' | 'outlined';
  /** pill 완전 둥글게 · round 4px */
  radius?: 'pill' | 'round';
  /** 높이 sm 20 · md 24 */
  size?: 'sm' | 'md';
  /** 앞 굵은 제목 (예: "상태") */
  title?: ReactNode;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  className?: string;
}

export interface BadgeProps extends BadgeBaseProps {
  /** 상태 색: gray 기본 · blue 진행 · green 완료 · amber 주의 · red 오류 */
  color?: BadgeStateColor;
}

export interface InfoBadgeProps extends BadgeBaseProps {
  /** 분류 색 (글자는 항상 label/normal, 배경 · 테두리만 바뀌어요) */
  color?: BadgeInfoColor;
}

function BadgeBase({ kind, color, children, variant = 'filled', radius, size = 'md', title, leadingIcon, trailingIcon, className }: BadgeBaseProps & { kind: 'state' | 'info'; color: string }) {
  const iconSize = size === 'sm' ? 12 : 14;
  const icon = (n: ReactNode) => <span className="badge__icon" style={{ width: iconSize, height: iconSize }}>{n}</span>;
  return (
    <span
      className={cx('badge', `badge--${kind}`, `badge--${kind}-${color}`, `badge--${variant}`, `badge--${radius ?? (kind === 'state' ? 'pill' : 'round')}`, `badge--${size}`, text(size === 'sm' ? '2xs' : 'xs', 'medium'), className)}
    >
      {leadingIcon && icon(leadingIcon)}
      {title && <span className={cx('badge__title', text(size === 'sm' ? '2xs' : 'xs', 'semibold'))}>{title}</span>}
      <span className="badge__text">{children}</span>
      {trailingIcon && icon(trailingIcon)}
    </span>
  );
}

/** 상태 뱃지(Badge/State v1.2). 진행 상태처럼 의미가 있는 색을 써요. */
export function Badge({ color = 'gray', ...rest }: BadgeProps) {
  return <BadgeBase kind="state" color={color} {...rest} />;
}

/** 정보 뱃지(Badge/Info v1.2). 분류 · 태그처럼 의미 없이 구분만 하는 색을 써요. */
export function InfoBadge({ color = 'gray', ...rest }: InfoBadgeProps) {
  return <BadgeBase kind="info" color={color} {...rest} />;
}
