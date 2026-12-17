import type { ReactNode } from 'react';
import { IconButton } from '../Button/IconButton';
import { Icon } from '../Icon/Icon';
import { cx } from '../utils';
import './Navigation.css';

export interface LnbProps {
  /** 펼침(256px) · 접힘(아이콘만) */
  expanded?: boolean;
  /** 접기 · 펼치기 버튼을 눌렀을 때 */
  onExpandedChange?: (expanded: boolean) => void;
  /** 위 브랜드 아이콘 (24px) — 접혀도 보여요. */
  brandIcon?: ReactNode;
  /** 위 브랜드 이름 (서비스 이름) — 펼쳤을 때만 보여요. */
  brand?: ReactNode;
  /** 메뉴 — SidebarSectionLabel · SidebarItem · SidebarTree (접힘이면 SidebarIconItem) */
  children: ReactNode;
  /** 아래 영역 (회사 로고 등) — 펼쳤을 때만 보여요. */
  footer?: ReactNode;
  /** 메뉴 영역 이름 */
  'aria-label'?: string;
  className?: string;
}

/** 왼쪽 내비게이션(LNB v1.2). */
export function Lnb({ expanded = true, onExpandedChange, brandIcon, brand, children, footer, className, ...aria }: LnbProps) {
  const toggle = onExpandedChange && (
    <IconButton
      variant="ghost"
      size="2xs"
      label={expanded ? '메뉴 접기' : '메뉴 펼치기'}
      icon={<Icon name={expanded ? 'align-left-01' : 'align-right-01'} />}
      onClick={() => onExpandedChange(!expanded)}
    />
  );
  // Figma: 펼침이면 접기 버튼은 위 오른쪽, 접힘이면 펼치기 버튼은 아래에 있어요.
  return (
    <aside className={cx('lnb', expanded ? 'lnb--expanded' : 'lnb--collapsed', className)}>
      <div className="lnb__top">
        {(brandIcon || (expanded && brand)) && (
          <div className="lnb__brand">
            {brandIcon && <span className="lnb__brand-icon">{brandIcon}</span>}
            {expanded && brand}
          </div>
        )}
        {expanded && toggle}
      </div>
      <nav className="lnb__menu" aria-label={aria['aria-label'] ?? '주 메뉴'}>
        {children}
      </nav>
      {expanded ? footer && <div className="lnb__footer">{footer}</div> : toggle && <div className="lnb__footer">{toggle}</div>}
    </aside>
  );
}
