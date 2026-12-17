import type { MouseEventHandler } from 'react';
import { Avatar, type AvatarProps } from './Avatar';
import { UnderlineButton } from '../UnderlineButton/UnderlineButton';
import './Avatar.css';

export interface AvatarActionProps {
  /** 안쪽 Avatar(2xl 고정) 속성 — type · shape · label · src 등 */
  avatar?: Omit<AvatarProps, 'size'>;
  /** 아래 텍스트 버튼 표시 */
  showAction?: boolean;
  /** 버튼 문구 */
  actionLabel?: string;
  onAction?: MouseEventHandler<HTMLElement>;
  className?: string;
}

/** 아바타 2xl + 아래 텍스트 버튼. 프로필 사진 변경처럼 아바타 바로 아래에서 동작할 때 써요. */
export function AvatarAction({
  avatar = { type: 'image' },
  showAction = true,
  actionLabel = '수정',
  onAction,
  className,
}: AvatarActionProps) {
  return (
    <div className={['avatar-action', className].filter(Boolean).join(' ')}>
      <Avatar {...avatar} size="2xl" />
      {showAction && (
        <UnderlineButton size="xs" onClick={onAction}>
          {actionLabel}
        </UnderlineButton>
      )}
    </div>
  );
}
