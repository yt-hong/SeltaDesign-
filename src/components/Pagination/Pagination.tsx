import type { ReactNode } from 'react';
import { IconButton } from '../Button/IconButton';
import { Icon } from '../Icon/Icon';
import { Select } from '../Select/Select';
import { cx } from '../utils';
import './Pagination.css';

export interface PageButtonProps {
  page: number;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

/** 페이지 번호 버튼(Page Button v1.2). */
export function PageButton({ page, selected = false, disabled = false, onClick }: PageButtonProps) {
  return (
    <button
      type="button"
      className={cx('page-button', selected && 'page-button--selected', 'text-sm-medium')}
      aria-current={selected ? 'page' : undefined}
      aria-label={`${page}페이지`}
      disabled={disabled}
      onClick={onClick}
    >
      {page}
    </button>
  );
}

/** 보여줄 번호 계산 — 현재 주변 5개 + 처음 · 끝, 사이는 … */
export function pageWindow(current: number, total: number, size = 5): Array<number | 'ellipsis'> {
  if (total <= size + 2) return Array.from({ length: total }, (_, i) => i + 1);
  let start = Math.max(2, current - Math.floor(size / 2));
  const end = Math.min(total - 1, start + size - 1);
  start = Math.max(2, end - size + 1);
  const out: Array<number | 'ellipsis'> = [1];
  if (start > 2) out.push('ellipsis');
  for (let p = start; p <= end; p++) out.push(p);
  if (end < total - 1) out.push('ellipsis');
  out.push(total);
  return out;
}

export interface PaginationNavigationProps {
  /** 현재 페이지 (1부터) */
  current: number;
  totalPages: number;
  onChange?: (page: number) => void;
  /** number 번호 목록 · compact "6 / 10" + 이전 · 다음 (좁은 영역) */
  type?: 'number' | 'compact';
  /** number: 처음 · 끝 번호 보이기 */
  showFirst?: boolean;
  showLast?: boolean;
  className?: string;
}

/** 페이지 이동(Pagination Navigation v1.2). */
export function PaginationNavigation({ current, totalPages, onChange, type = 'number', showFirst = true, showLast = true, className }: PaginationNavigationProps) {
  const go = (p: number) => onChange?.(Math.min(totalPages, Math.max(1, p)));
  if (type === 'compact') {
    return (
      <nav aria-label="페이지" className={cx('pagination-nav', 'pagination-nav--compact', className)}>
        <span className="pagination-nav__status text-sm-regular">
          <span aria-current="page">{current}</span> / {totalPages}
        </span>
        <span className="pagination-nav__buttons">
          <IconButton variant="outlined" size="sm" label="이전 페이지" icon={<Icon name="chevron-left" />} disabled={current <= 1} onClick={() => go(current - 1)} />
          <IconButton variant="outlined" size="sm" label="다음 페이지" icon={<Icon name="chevron-right" />} disabled={current >= totalPages} onClick={() => go(current + 1)} />
        </span>
      </nav>
    );
  }
  const pages = pageWindow(current, totalPages).filter((p, i, arr) => {
    if (!showFirst && p === 1 && current > 3) return false;
    if (!showLast && p === totalPages && i === arr.length - 1 && current < totalPages - 2) return false;
    return true;
  });
  return (
    <nav aria-label="페이지" className={cx('pagination-nav', className)}>
      <IconButton variant="ghost" size="sm" label="이전 페이지" icon={<Icon name="chevron-left" />} disabled={current <= 1} onClick={() => go(current - 1)} />
      <span className="pagination-nav__pages">
        {pages.map((p, i) =>
          p === 'ellipsis' ? (
            <span key={`e${i}`} className="pagination-nav__ellipsis" aria-hidden="true">
              <Icon name="dots-horizontal" size={16} />
            </span>
          ) : (
            <PageButton key={p} page={p} selected={p === current} onClick={() => go(p)} />
          ),
        )}
      </span>
      <IconButton variant="ghost" size="sm" label="다음 페이지" icon={<Icon name="chevron-right" />} disabled={current >= totalPages} onClick={() => go(current + 1)} />
    </nav>
  );
}

export interface PaginationProps {
  current: number;
  /** 전체 건수 */
  totalCount: number;
  /** 페이지당 건수 */
  pageSize: number;
  onChange?: (page: number) => void;
  /** 페이지당 건수 바꾸기. 비우면 오른쪽 선택 상자를 숨겨요. */
  onPageSizeChange?: (size: number) => void;
  pageSizeOptions?: number[];
  /** 왼쪽 "총 N건" 보이기 */
  showTotal?: boolean;
  /** 건수 단위 (건 · 명 · 개) */
  unit?: ReactNode;
  /** 페이지당 라벨 */
  rowsLabel?: ReactNode;
  /** 위쪽 구분선 */
  separator?: boolean;
  className?: string;
}

/** 페이지네이션(Pagination v1.2). 표 아래 — 총 건수 · 페이지 이동 · 페이지당 건수. */
export function Pagination({
  current,
  totalCount,
  pageSize,
  onChange,
  onPageSizeChange,
  pageSizeOptions = [10, 25, 50, 100],
  showTotal = true,
  unit = '건',
  rowsLabel = '페이지당',
  separator = false,
  className,
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  return (
    <div className={cx('pagination', separator && 'pagination--separator', className)}>
      <div className="pagination__side">
        {showTotal && (
          <span className="pagination__total text-sm-regular">
            총 <strong className="text-sm-semibold">{totalCount.toLocaleString()}</strong>
            {unit}
          </span>
        )}
      </div>
      <PaginationNavigation current={current} totalPages={totalPages} onChange={onChange} />
      <div className="pagination__side pagination__side--end">
        {onPageSizeChange && (
          <span className="pagination__rows">
            {rowsLabel && <span className="pagination__total text-sm-regular">{rowsLabel}</span>}
            <Select
              size="xs"
              width={96}
              aria-label="페이지당 건수"
              value={String(pageSize)}
              onChange={(v) => onPageSizeChange(Number(v))}
              options={pageSizeOptions.map((n) => ({ value: String(n), label: `${n}개` }))}
            />
          </span>
        )}
      </div>
    </div>
  );
}
