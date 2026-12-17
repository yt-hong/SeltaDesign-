import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../utils';
import type { ButtonSize } from './Button';
import './Button.css';

export type IconButtonVariant = 'outlined' | 'ghost';

/** 크기별 아이콘 크기: 2xs 16 · xs·sm 20 · md·lg 24 · xl 28 */
export const iconButtonIconSize: Record<ButtonSize, number> = { '2xs': 16, xs: 20, sm: 20, md: 24, lg: 24, xl: 28 };

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** outlined 테두리 · ghost 배경 없음 */
  variant?: IconButtonVariant;
  /** 정사각형 2xs 24 · xs 28 · sm 32 · md 36 · lg 40 · xl 48 */
  size?: ButtonSize;
  /** 아이콘 (<Icon />). 크기는 버튼 크기에 맞춰져요. */
  icon: ReactNode;
  /** 스크린리더용 이름 — 아이콘만 있으니 꼭 넣어요. */
  label: string;
}

/** 아이콘 버튼(Button v1.2/Icon). */
export function IconButton({ variant = 'outlined', size = 'md', icon, label, type = 'button', className, ...rest }: IconButtonProps) {
  const s = iconButtonIconSize[size];
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cx('icon-btn', `icon-btn--${variant}`, `icon-btn--${size}`, className)}
      {...rest}
    >
      <span className="btn__icon" style={{ width: s, height: s }}>
        {icon}
      </span>
    </button>
  );
}
