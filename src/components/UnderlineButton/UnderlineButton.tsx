import type { MouseEventHandler, ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import './UnderlineButton.css';

export type UnderlineButtonSize = 'xs' | 'sm' | 'md';

/** 아이콘 크기: xs 12 · sm/md 16 */
const iconSize: Record<UnderlineButtonSize, number> = { xs: 12, sm: 16, md: 16 };

export interface UnderlineButtonProps {
  /** xs 12 · sm 14 · md 16 */
  size?: UnderlineButtonSize;
  children: ReactNode;
  /** 화면 이동 · 외부 링크면 href를 넣어요(a 태그). 동작이면 onClick(button 태그). */
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  /** 앞 아이콘 — 동작을 보조하는 아이콘(되돌리기 · 다운로드 등). 색은 글자와 같아요. */
  leadingIcon?: ReactNode;
  /** 외부로 이동할 때 뒤에 ↗ 아이콘을 붙이고 새 창으로 열어요. */
  external?: boolean;
  disabled?: boolean;
  className?: string;
}

/**
 * 밑줄 버튼(Underline Button v1.2). 상자 · 높이 · 여백 없이 밑줄 글자만 있어요.
 * 저장 · 삭제 · 확인처럼 결정이 필요한 동작에는 쓰지 않아요.
 */
export function UnderlineButton({
  size = 'xs',
  children,
  href,
  onClick,
  leadingIcon,
  external = false,
  disabled = false,
  className,
}: UnderlineButtonProps) {
  const classes = ['underline-button', `underline-button--${size}`, className].filter(Boolean).join(' ');
  const content = (
    <>
      {leadingIcon && (
        <span className="underline-button__icon" style={{ width: iconSize[size], height: iconSize[size] }}>
          {leadingIcon}
        </span>
      )}
      <span className="underline-button__label">{children}</span>
      {external && <Icon name="arrow-up-right" size={iconSize[size]} />}
    </>
  );
  if (href && !disabled) {
    return (
      <a
        className={classes}
        href={href}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      >
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={classes} onClick={onClick} disabled={disabled}>
      {content}
    </button>
  );
}
