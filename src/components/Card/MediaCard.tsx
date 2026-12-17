import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { cx } from '../utils';
import './Card.css';

export interface MediaCardProps {
  title: ReactNode;
  /** 커버 이미지 주소. 비우면 회색 자리만 보여요. */
  cover?: string;
  coverAlt?: string;
  /** 커버 위 어두운 막 (글자 · 뱃지를 잘 보이게) */
  dim?: boolean;
  /** 커버 왼쪽 위 뱃지 */
  coverBadge?: ReactNode;
  /** 제목 옆 뱃지 */
  badge?: ReactNode;
  description?: ReactNode;
  /** 설명 앞 아이콘 (<Icon size={16} />) */
  descriptionIcon?: ReactNode;
  /** 제목 오른쪽 ↗ (외부 이동) */
  trailingIcon?: boolean;
  /** outlined 테두리 · plain 테두리 없음 */
  variant?: 'outlined' | 'plain';
  disabled?: boolean;
  href?: string;
  onClick?: () => void;
  className?: string;
}

/** 미디어 카드(Media Card v1.2). 커버 이미지 + 제목 · 설명 — 워크스페이스 · 프로젝트 목록에 써요. */
export function MediaCard({
  title,
  cover,
  coverAlt = '',
  dim = true,
  coverBadge,
  badge,
  description,
  descriptionIcon,
  trailingIcon = false,
  variant = 'outlined',
  disabled = false,
  href,
  onClick,
  className,
}: MediaCardProps) {
  const content = (
    <>
      <div className="media-card__cover">
        {cover ? <img src={cover} alt={coverAlt} /> : <div className="media-card__placeholder" />}
        {dim && <div className="media-card__dim" />}
        {coverBadge && <div className="media-card__cover-badge">{coverBadge}</div>}
      </div>
      <div className="media-card__info">
        <div className="media-card__title-row">
          <span className="media-card__title text-md-semibold">{title}</span>
          {badge}
          {trailingIcon && <Icon name="arrow-up-right" size={16} className="media-card__trailing" />}
        </div>
        {description && (
          <div className="media-card__description text-2xs-regular">
            {descriptionIcon && <span className="media-card__description-icon">{descriptionIcon}</span>}
            <span>{description}</span>
          </div>
        )}
      </div>
    </>
  );
  const classes = cx('media-card', `media-card--${variant}`, disabled && 'media-card--disabled', (href || onClick) && 'media-card--interactive', className);
  if (href && !disabled) return <a className={classes} href={href} onClick={onClick}>{content}</a>;
  if (onClick) return <button type="button" className={classes} onClick={onClick} disabled={disabled}>{content}</button>;
  return <div className={classes}>{content}</div>;
}
