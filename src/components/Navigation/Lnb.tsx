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
  /** 위 브랜드 영역 (로고 · 서비스 이름) — 펼쳤을 때만 보여요. */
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
export function Lnb({ expanded = true, onExpandedChange, brand, children, footer, className, ...aria }: LnbProps) {
  return (
    <aside className={cx('lnb', expanded ? 'lnb--expanded' : 'lnb--collapsed', className)}>
      <div className="lnb__top">
        {expanded && <div className="lnb__brand">{brand}</div>}
        {onExpandedChange && (
          <IconButton
            variant="ghost"
            size="2xs"
            label={expanded ? '메뉴 접기' : '메뉴 펼치기'}
            icon={<Icon name={expanded ? 'close-drawer' : 'open-drawer'} />}
            onClick={() => onExpandedChange(!expanded)}
          />
        )}
      </div>
      <nav className="lnb__menu" aria-label={aria['aria-label'] ?? '주 메뉴'}>
        {children}
      </nav>
      {expanded && footer && <div className="lnb__footer">{footer}</div>}
    </aside>
  );
}
