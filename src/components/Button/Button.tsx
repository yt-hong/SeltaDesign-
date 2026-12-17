import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx, text, type TextSize } from '../utils';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary' | 'outlined' | 'text';
export type ButtonSize = '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/** 크기별 글자 스타일: 2xs·xs 12 · sm·md 14 · lg 16 · xl 18 */
const labelText: Record<ButtonSize, TextSize> = { '2xs': '2xs', xs: '2xs', sm: 'sm', md: 'sm', lg: 'md', xl: 'lg' };
/** 크기별 아이콘 크기: lg·xl 20, 나머지 16 */
export const buttonIconSize: Record<ButtonSize, number> = { '2xs': 16, xs: 16, sm: 16, md: 16, lg: 20, xl: 20 };

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** primary 주요 동작 · secondary 보조 강조 · outlined 일반 · text 가벼운 동작 */
  variant?: ButtonVariant;
  /** 높이 2xs 24 · xs 28 · sm 32 · md 36 · lg 40 · xl 48 */
  size?: ButtonSize;
  children: ReactNode;
  /** 앞 아이콘 (<Icon /> 등). 색은 글자색을 따라가요. */
  leadingIcon?: ReactNode;
  /** 뒤 아이콘 */
  trailingIcon?: ReactNode;
  /** 부모 너비를 꽉 채워요 (Action Bar의 Fill · Stack 배치). */
  fullWidth?: boolean;
}

/** 버튼(Button v1.2). 한 화면 · 한 영역에 primary는 하나만 써요. */
export function Button({
  variant = 'primary',
  size = 'md',
  children,
  leadingIcon,
  trailingIcon,
  fullWidth = false,
  type = 'button',
  className,
  ...rest
}: ButtonProps) {
  const iconBox = (icon: ReactNode) => (
    <span className="btn__icon" style={{ width: buttonIconSize[size], height: buttonIconSize[size] }}>
      {icon}
    </span>
  );
  return (
    <button
      type={type}
      className={cx('btn', `btn--${variant}`, `btn--${size}`, fullWidth && 'btn--full', text(labelText[size], 'semibold'), className)}
      {...rest}
    >
      {leadingIcon && iconBox(leadingIcon)}
      <span className="btn__label">{children}</span>
      {trailingIcon && iconBox(trailingIcon)}
    </button>
  );
}
