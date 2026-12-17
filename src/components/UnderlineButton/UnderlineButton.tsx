import type { MouseEventHandler, ReactNode } from 'react';
import './UnderlineButton.css';

export type UnderlineButtonSize = 'xs' | 'sm' | 'md';

export interface UnderlineButtonProps {
  /** xs 12 · sm 14 · md 16 */
  size?: UnderlineButtonSize;
  children: ReactNode;
  /** 화면 이동 · 외부 링크면 href를 넣어요(a 태그). 동작이면 onClick(button 태그). */
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  className?: string;
}

/**
 * 밑줄 버튼(Underline Button v1.2). 상자 · 높이 · 여백 없이 밑줄 글자만 있어요.
 * 저장 · 삭제 · 확인처럼 결정이 필요한 동작에는 쓰지 않아요.
 */
export function UnderlineButton({ size = 'xs', children, href, onClick, className }: UnderlineButtonProps) {
  const classes = ['underline-button', `underline-button--${size}`, className].filter(Boolean).join(' ');
  if (href) {
    return (
      <a className={classes} href={href} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
