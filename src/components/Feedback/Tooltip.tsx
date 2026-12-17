import { cloneElement, useId, useState, type ReactElement, type ReactNode } from 'react';
import { cx } from '../utils';
import './Feedback.css';

export interface TooltipProps {
  /** 말풍선 글자 */
  content: ReactNode;
  /** 마우스를 올리거나 포커스할 요소 (버튼 · 아이콘 버튼 등 하나) */
  children: ReactElement<{ 'aria-describedby'?: string }>;
  /** 말풍선 위치 */
  position?: 'top' | 'bottom' | 'left' | 'right';
  /** small 12px 한 줄 · medium 13px 여러 줄 */
  size?: 'small' | 'medium';
  /** 항상 보이기 (문서 · 테스트용) */
  open?: boolean;
  className?: string;
}

/** 툴팁(Tooltip). 아이콘 버튼 이름이나 짧은 도움말을 보여줘요. 누를 수 있는 내용은 넣지 않아요. */
export function Tooltip({ content, children, position = 'top', size = 'small', open, className }: TooltipProps) {
  const [shown, setShown] = useState(false);
  const id = useId();
  const visible = open ?? shown;
  return (
    <span
      className={cx('tooltip-anchor', className)}
      onMouseEnter={() => setShown(true)}
      onMouseLeave={() => setShown(false)}
      onFocus={() => setShown(true)}
      onBlur={() => setShown(false)}
      onKeyDown={(e) => e.key === 'Escape' && setShown(false)}
    >
      {cloneElement(children, { 'aria-describedby': id })}
      <span role="tooltip" id={id} hidden={!visible} className={cx('tooltip', `tooltip--${position}`, `tooltip--${size}`, size === 'small' ? 'text-2xs-medium' : 'text-xs-medium')}>
        {content}
      </span>
    </span>
  );
}
