import type { HTMLAttributes, ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { cx } from '../utils';
import './Menu.css';

export interface MenuProps extends HTMLAttributes<HTMLDivElement> {
  /** MenuItem들 */
  children: ReactNode;
  /** 위쪽 검색 · 아래쪽 버튼 영역 */
  header?: ReactNode;
  footer?: ReactNode;
  /** 목록 최대 높이(px). 넘치면 스크롤돼요. */
  maxHeight?: number;
}

/** 메뉴(Menu v1.2). 드롭다운 · Select 목록의 바탕 상자예요. */
export function Menu({ children, header, footer, maxHeight = 320, className, role = 'menu', ...rest }: MenuProps) {
  return (
    <div className={cx('menu', className)}>
      {header && <div className="menu__header">{header}</div>}
      <div role={role} className="menu__items" style={{ maxHeight }} {...rest}>
        {children}
      </div>
      {footer && <div className="menu__footer">{footer}</div>}
    </div>
  );
}

export interface MenuItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  label: ReactNode;
  /** 아래 보조 설명 */
  description?: ReactNode;
  /** 앞 아이콘 */
  leadingIcon?: ReactNode;
  /** 선택됨 — 오른쪽에 체크 표시 */
  selected?: boolean;
  disabled?: boolean;
  /** 키보드로 가리키고 있는 항목 (Select에서 씀) */
  active?: boolean;
  /** menuitem(기본) · option(Select 목록) */
  role?: 'menuitem' | 'option';
}

/** 메뉴 항목(Menu Item v1.2). */
export function MenuItem({
  label,
  description,
  leadingIcon,
  selected = false,
  disabled = false,
  active = false,
  role = 'menuitem',
  className,
  onClick,
  ...rest
}: MenuItemProps) {
  return (
    <div
      role={role}
      tabIndex={role === 'menuitem' && !disabled ? 0 : -1}
      aria-disabled={disabled || undefined}
      {...(role === 'option' ? { 'aria-selected': selected } : {})}
      className={cx('menu-item', selected && 'menu-item--selected', active && 'menu-item--active', disabled && 'menu-item--disabled', className)}
      onClick={disabled ? undefined : onClick}
      {...rest}
    >
      {leadingIcon && <span className="menu-item__icon">{leadingIcon}</span>}
      <span className="menu-item__content">
        <span className="menu-item__label text-sm-medium">{label}</span>
        {description && <span className="menu-item__description text-2xs-regular">{description}</span>}
      </span>
      {selected && <Icon name="check" size={16} className="menu-item__check" />}
    </div>
  );
}
