import { Avatar, type AvatarProps } from './Avatar';
import './Avatar.css';

export type AvatarLabelSize = 'sm' | 'md' | 'lg';

/** sm: Avatar 24 + Text xs · md: Avatar 32 + Text sm · lg: Avatar 40 + Text md */
const avatarSize = { sm: 'sm', md: 'md', lg: 'lg' } as const;

export interface AvatarLabelProps {
  size?: AvatarLabelSize;
  /** 이름 */
  label?: string;
  /** 이메일 · 역할 · 구성원 수 같은 보조 정보 */
  description?: string;
  /** 보조 정보 줄 표시 (기본 false) */
  showDescription?: boolean;
  /** 안쪽 Avatar 속성(type · shape · label · src 등). size는 Avatar/Label size를 따라가요. */
  avatar?: Omit<AvatarProps, 'size'>;
  className?: string;
}

export function AvatarLabel({
  size = 'sm',
  label = '권하은',
  description = 'name@seltasquare.com',
  showDescription = false,
  avatar,
  className,
}: AvatarLabelProps) {
  return (
    <div className={['avatar-label', `avatar-label--${size}`, className].filter(Boolean).join(' ')}>
      <Avatar alt={label} {...avatar} size={avatarSize[size]} />
      <div className="avatar-label__text">
        <p className="avatar-label__name">{label}</p>
        {showDescription && <p className="avatar-label__description">{description}</p>}
      </div>
    </div>
  );
}
