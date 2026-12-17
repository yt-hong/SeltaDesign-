import type { ReactNode } from 'react';
import './Avatar.css';
import user12 from './assets/user-01-12.svg';
import user16 from './assets/user-01-16.svg';
import user20 from './assets/user-01-20.svg';
import user24 from './assets/user-01-24.svg';
import user28 from './assets/user-01-28.svg';
import user32 from './assets/user-01-32.svg';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export type AvatarType = 'initial' | 'icon' | 'image';
export type AvatarShape = 'circle' | 'square';

/** Default icon (Untitled UI user-01) per size: xs 12 · sm 16 · md 20 · lg 24 · xl 28 · 2xl 32 */
const userIcon: Record<AvatarSize, { src: string; size: number }> = {
  xs: { src: user12, size: 12 },
  sm: { src: user16, size: 16 },
  md: { src: user20, size: 20 },
  lg: { src: user24, size: 24 },
  xl: { src: user28, size: 28 },
  '2xl': { src: user32, size: 32 },
};

export interface AvatarProps {
  /** xs 20 · sm 24 · md 32 · lg 40 · xl 48 · 2xl 56 */
  size?: AvatarSize;
  /** 가진 정보에 따라 image → initial → icon 순서로 골라요. */
  type?: AvatarType;
  /** 사람은 circle, 워크스페이스·조직은 square */
  shape?: AvatarShape;
  /** type=initial일 때 보이는 이니셜. 한글 2자 · 영문 대문자 2자까지 */
  label?: string;
  /** type=icon일 때 기본 아이콘(user-01)을 바꿀 아이콘 */
  icon?: ReactNode;
  /** type=image일 때 사진 · 로고 주소 */
  src?: string;
  /** 접근성 이름(사람 · 워크스페이스 이름) */
  alt?: string;
  className?: string;
}

export function Avatar({
  size = 'md',
  type = 'initial',
  shape = 'circle',
  label = 'KW',
  icon,
  src,
  alt,
  className,
}: AvatarProps) {
  // 사진 주소가 없으면 icon으로 보여 줘요(정보가 없을 때의 기본).
  const resolvedType: AvatarType = type === 'image' && !src ? 'icon' : type;
  const classes = ['avatar', `avatar--${size}`, `avatar--${shape}`, `avatar--${resolvedType}`, className]
    .filter(Boolean)
    .join(' ');

  if (resolvedType === 'image') {
    return (
      <span className={classes}>
        <img className="avatar__image" src={src} alt={alt ?? ''} />
      </span>
    );
  }

  if (resolvedType === 'icon') {
    const fallback = userIcon[size];
    return (
      <span className={classes} role="img" aria-label={alt}>
        {icon ?? (
          <img
            className="avatar__icon"
            src={fallback.src}
            width={fallback.size}
            height={fallback.size}
            alt=""
          />
        )}
      </span>
    );
  }

  return (
    <span className={classes} role="img" aria-label={alt ?? label}>
      <span className="avatar__label" aria-hidden="true">
        {label.slice(0, 2)}
      </span>
    </span>
  );
}
