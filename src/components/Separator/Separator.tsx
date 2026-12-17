import { cx } from '../utils';
import './Separator.css';

export interface SeparatorProps {
  /** horizontal 가로선 · vertical 세로선 */
  direction?: 'horizontal' | 'vertical';
  /** 선 양옆(위아래) 여백 0 · 4 · 8 */
  spacing?: 0 | 4 | 8;
  className?: string;
}

/** 구분선(Separator v1.2). 색은 line/normal, 두께 1px. */
export function Separator({ direction = 'horizontal', spacing = 0, className }: SeparatorProps) {
  return (
    <div
      role="separator"
      aria-orientation={direction}
      className={cx('separator', `separator--${direction}`, className)}
      style={{ ['--separator-spacing' as string]: `${spacing}px` }}
    />
  );
}
