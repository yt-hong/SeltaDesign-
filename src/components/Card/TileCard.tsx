import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { cx } from '../utils';
import './Card.css';

export interface TileCardProps {
  title: ReactNode;
  description?: ReactNode;
  /** 왼쪽(위) 40px 아이콘 영역. 비우면 파란 바탕 자리만 보여요. */
  icon?: ReactNode;
  /** 제목 옆 뱃지 */
  badge?: ReactNode;
  /** ↗ 이동 아이콘 (기본 보임) */
  trailingIcon?: boolean;
  /** 오른쪽(위)에 스위치 등 컨트롤을 둘 때 — 넣으면 ↗ 대신 보여요. */
  control?: ReactNode;
  /** horizontal 한 줄 · vertical 아이콘 위, 글자 아래 */
  layout?: 'horizontal' | 'vertical';
  variant?: 'outlined' | 'plain';
  disabled?: boolean;
  href?: string;
  onClick?: () => void;
  className?: string;
}

/** 타일 카드(Tile Card v1.2). 바로가기 · 기능 소개에 써요. */
export function TileCard({
  title,
  description,
  icon,
  badge,
  trailingIcon = true,
  control,
  layout = 'horizontal',
  variant = 'outlined',
  disabled = false,
  href,
  onClick,
  className,
}: TileCardProps) {
  const vertical = layout === 'vertical';
  const iconBox = <div className="tile-card__icon">{icon}</div>;
  const trailing = control ?? (trailingIcon ? <Icon name="arrow-up-right" size={20} className="tile-card__trailing" /> : null);
  const texts = (
    <div className="tile-card__text">
      <div className="tile-card__title-row">
        <span className={cx('tile-card__title', vertical ? 'text-md-semibold' : 'text-sm-semibold')}>{title}</span>
        {badge}
      </div>
      {description && <span className={cx('tile-card__description', vertical ? 'text-sm-regular' : 'text-xs-regular')}>{description}</span>}
    </div>
  );
  const content = vertical ? (
    <>
      <div className="tile-card__top">{iconBox}{trailing}</div>
      {texts}
    </>
  ) : (
    <>
      {iconBox}
      {texts}
      {trailing}
    </>
  );
  const classes = cx('tile-card', `tile-card--${layout}`, `tile-card--${variant}`, disabled && 'tile-card--disabled', (href || onClick) && 'tile-card--interactive', className);
  if (href && !disabled && !control) return <a className={classes} href={href} onClick={onClick}>{content}</a>;
  if (onClick && !control) return <button type="button" className={classes} onClick={onClick} disabled={disabled}>{content}</button>;
  return <div className={classes}>{content}</div>;
}
