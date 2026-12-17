import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { cx } from '../utils';
import './ListItem.css';

export interface ListItemProps {
  title: ReactNode;
  /** 오른쪽 날짜 · 개수 등 */
  meta?: ReactNode;
  /** 제목 옆 뱃지 */
  badge?: ReactNode;
  leadingIcon?: ReactNode;
  /** 오른쪽 › (상세로 이동) */
  chevron?: boolean;
  /** ghost 배경 없음 · filled 회색 · outlined 테두리 상자 */
  variant?: 'ghost' | 'filled' | 'outlined';
  selected?: boolean;
  /** 아래 구분선 */
  separator?: boolean;
  href?: string;
  onClick?: () => void;
  className?: string;
}

/** 목록 항목(List Item v1.2). 공지 · 최근 항목 목록에 써요. 브랜드 색 목록은 부모에 data-list="brand". */
export function ListItem({
  title,
  meta,
  badge,
  leadingIcon,
  chevron = true,
  variant = 'ghost',
  selected = false,
  separator = true,
  href,
  onClick,
  className,
}: ListItemProps) {
  const row = (
    <>
      {leadingIcon && <span className="list-item__icon">{leadingIcon}</span>}
      <span className="list-item__content">
        <span className="list-item__title text-sm-medium">{title}</span>
        {badge}
      </span>
      {meta && <span className="list-item__meta text-2xs-regular">{meta}</span>}
      {chevron && <Icon name="chevron-right" size={16} className="list-item__chevron" />}
    </>
  );
  const rowClass = cx('list-item__row', `list-item__row--${variant}`, selected && 'list-item__row--selected');
  return (
    <li className={cx('list-item', separator && 'list-item--separator', className)}>
      {href ? (
        <a className={rowClass} href={href} onClick={onClick} aria-current={selected || undefined}>{row}</a>
      ) : onClick ? (
        <button type="button" className={rowClass} onClick={onClick} aria-pressed={selected}>{row}</button>
      ) : (
        <div className={rowClass}>{row}</div>
      )}
    </li>
  );
}
