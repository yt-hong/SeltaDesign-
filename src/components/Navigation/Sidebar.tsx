import { useState, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { cx } from '../utils';
import './Navigation.css';

export interface SidebarItemProps {
  label: ReactNode;
  /** 앞 아이콘 (24px, level 1만) */
  icon?: ReactNode;
  /** 뒤 아이콘 (펼침 › 등) */
  trailing?: ReactNode;
  /** 뒤 뱃지 (새 글 수 등) */
  badge?: ReactNode;
  /** 1 대메뉴 · 2 하위 메뉴 */
  level?: 1 | 2;
  selected?: boolean;
  disabled?: boolean;
  href?: string;
  onClick?: () => void;
  /** 펼침 상태 (Sidebar Tree 부모용) */
  'aria-expanded'?: boolean;
  className?: string;
}

/** 사이드바 메뉴 항목(Sidebar Item v1.2). */
export function SidebarItem({ label, icon, trailing, badge, level = 1, selected = false, disabled = false, href, onClick, className, ...aria }: SidebarItemProps) {
  const body = (
    <>
      {level === 1 && icon && <span className="sidebar-item__icon">{icon}</span>}
      <span className={cx('sidebar-item__label', level === 1 ? 'text-sm-semibold' : 'text-xs-medium')}>{label}</span>
      {badge}
      {trailing && <span className="sidebar-item__trailing">{trailing}</span>}
    </>
  );
  const classes = cx('sidebar-item', `sidebar-item--l${level}`, selected && 'sidebar-item--selected', disabled && 'sidebar-item--disabled', className);
  if (href && !disabled) {
    return <a className={classes} href={href} onClick={onClick} aria-current={selected ? 'page' : undefined}>{body}</a>;
  }
  return (
    <button type="button" className={classes} onClick={onClick} disabled={disabled} aria-current={selected ? 'page' : undefined} {...aria}>
      {body}
    </button>
  );
}

export interface SidebarIconItemProps {
  icon: ReactNode;
  /** 스크린리더 · 툴팁 이름 */
  label: string;
  selected?: boolean;
  disabled?: boolean;
  href?: string;
  onClick?: () => void;
  className?: string;
}

/** 접힌 사이드바의 아이콘 항목(Sidebar Icon Item v1.2). */
export function SidebarIconItem({ icon, label, selected = false, disabled = false, href, onClick, className }: SidebarIconItemProps) {
  const classes = cx('sidebar-icon-item', selected && 'sidebar-item--selected', disabled && 'sidebar-item--disabled', className);
  const body = <span className="sidebar-item__icon">{icon}</span>;
  if (href && !disabled) return <a className={classes} href={href} aria-label={label} title={label} aria-current={selected ? 'page' : undefined} onClick={onClick}>{body}</a>;
  return (
    <button type="button" className={classes} aria-label={label} title={label} aria-current={selected ? 'page' : undefined} disabled={disabled} onClick={onClick}>
      {body}
    </button>
  );
}

export interface SidebarTreeProps {
  /** 부모 메뉴 글자 */
  label: ReactNode;
  icon?: ReactNode;
  /** 하위 SidebarItem(level 2)들 */
  children: ReactNode;
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /** 하위 중 하나가 선택됨 — 부모 글자를 강조하지 않고 펼친 상태로 둬요. */
  className?: string;
}

/** 펼치는 메뉴 묶음(Sidebar Tree v1.2). 부모를 누르면 하위 메뉴가 열려요. */
export function SidebarTree({ label, icon, children, expanded, defaultExpanded = false, onExpandedChange, className }: SidebarTreeProps) {
  const [inner, setInner] = useState(defaultExpanded);
  const open = expanded ?? inner;
  const toggle = () => {
    if (expanded === undefined) setInner(!open);
    onExpandedChange?.(!open);
  };
  return (
    <div className={cx('sidebar-tree', open && 'sidebar-tree--open', className)}>
      <SidebarItem label={label} icon={icon} trailing={<Icon name={open ? 'chevron-up' : 'chevron-down'} size={16} />} onClick={toggle} aria-expanded={open} />
      {open && <div className="sidebar-tree__items" role="group">{children}</div>}
    </div>
  );
}

/** 사이드바 구역 이름(.Sidebar Section Label v1.2). */
export function SidebarSectionLabel({ children }: { children: ReactNode }) {
  return <div className="sidebar-section-label text-xs-semibold">{children}</div>;
}

export interface SidebarFlyoutProps {
  /** 위 제목 (부모 메뉴 이름) */
  title?: ReactNode;
  /** 하위 SidebarItem(level 2)들 */
  children: ReactNode;
  className?: string;
}

/** 접힌 사이드바에서 아이콘에 올리면 뜨는 하위 메뉴 상자(Sidebar Flyout v1.2). */
export function SidebarFlyout({ title, children, className }: SidebarFlyoutProps) {
  return (
    <div className={cx('sidebar-flyout', className)} role="menu">
      {title && <div className="sidebar-flyout__title text-sm-semibold">{title}</div>}
      <div className="sidebar-flyout__items">{children}</div>
    </div>
  );
}
