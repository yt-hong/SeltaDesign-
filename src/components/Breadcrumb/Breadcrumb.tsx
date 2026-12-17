import { Fragment, type ReactNode } from 'react';
import { cx } from '../utils';
import './Breadcrumb.css';

export interface BreadcrumbItem {
  /** 글자 또는 요소(워크스페이스 Select 등) */
  label: ReactNode;
  /** 이동 주소. 비우면 글자만 보여요. */
  href?: string;
}

export interface BreadcrumbProps {
  /** 첫 단계부터 현재 페이지까지 순서대로 (1~5단계) */
  items: BreadcrumbItem[];
  /** 4단계 이상일 때 가운데를 … 로 줄여요 (처음 2개 + … + 마지막). */
  truncated?: boolean;
  className?: string;
}

/** 브레드크럼(Breadcrumb v1.2). 헤더에서 현재 위치를 보여줘요. 마지막 항목이 현재 페이지예요. */
export function Breadcrumb({ items, truncated = false, className }: BreadcrumbProps) {
  const shown: Array<BreadcrumbItem | 'ellipsis'> =
    truncated && items.length > 3 ? [items[0], items[1], 'ellipsis', items[items.length - 1]] : items;
  return (
    <nav aria-label="현재 위치" className={cx('breadcrumb', className)}>
      <ol className="breadcrumb__list">
        {shown.map((item, i) => {
          const last = i === shown.length - 1;
          return (
            <Fragment key={i}>
              {i > 0 && (
                <li aria-hidden="true" className="breadcrumb__separator text-sm-regular">
                  /
                </li>
              )}
              <li className="breadcrumb__item">
                {item === 'ellipsis' ? (
                  <span className="breadcrumb__ellipsis text-sm-regular" aria-label="생략된 단계">
                    …
                  </span>
                ) : last ? (
                  <span aria-current="page" className="breadcrumb__current text-sm-semibold">
                    {item.label}
                  </span>
                ) : item.href ? (
                  <a href={item.href} className="breadcrumb__link text-sm-medium">
                    {item.label}
                  </a>
                ) : (
                  <span className="breadcrumb__link text-sm-medium">{item.label}</span>
                )}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
