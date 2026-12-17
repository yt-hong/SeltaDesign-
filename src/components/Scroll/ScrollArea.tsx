import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../utils';
import './ScrollArea.css';

export interface ScrollAreaProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** vertical 세로 · horizontal 가로 · both 양쪽 */
  direction?: 'vertical' | 'horizontal' | 'both';
  /** 스크롤 막대 옆 얇은 선 (Show Line) */
  showLine?: boolean;
  /** 최대 높이(px) — 넘치면 스크롤 */
  maxHeight?: number | string;
}

/** 스크롤 영역(Scroll Bar v1.2). 브라우저 스크롤 막대를 디자인 시스템 모양(4px 손잡이)으로 바꿔요. */
export function ScrollArea({ children, direction = 'vertical', showLine = false, maxHeight, className, style, ...rest }: ScrollAreaProps) {
  return (
    <div
      tabIndex={0}
      className={cx('scroll-area', `scroll-area--${direction}`, showLine && 'scroll-area--line', className)}
      style={{ maxHeight, ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}
