import type { ReactNode } from 'react';
import { Avatar } from '../Avatar/Avatar';
import { Separator } from '../Separator/Separator';
import { cx } from '../utils';
import './Navigation.css';

export interface HeaderMemberInfoProps {
  name: string;
  role?: string;
  /** 사진 주소. 비우면 이니셜 */
  avatarSrc?: string;
  className?: string;
}

/** 헤더 오른쪽 사용자 정보(.Header Member Info v1.2). */
export function HeaderMemberInfo({ name, role, avatarSrc, className }: HeaderMemberInfoProps) {
  return (
    <div className={cx('header-member', className)}>
      <Avatar size="md" type={avatarSrc ? 'image' : 'initial'} src={avatarSrc} label={name.slice(0, 2)} alt={name} />
      <div className="header-member__names">
        <span className="header-member__name text-sm-semibold">{name}</span>
        {role && <span className="header-member__role text-3xs-medium">{role}</span>}
      </div>
    </div>
  );
}

export interface HeaderProps {
  /** 왼쪽 현재 위치 (<Breadcrumb />) */
  path?: ReactNode;
  /** 가운데 도움말 · 문의 아이콘 버튼들 */
  actions?: ReactNode;
  /** 오른쪽 사용자 (<HeaderMemberInfo />) */
  member?: ReactNode;
  /** 자동 로그아웃 남은 시간 (<Badge color="blue" />) */
  timer?: ReactNode;
  className?: string;
}

/** 상단 헤더(Header v1.2). 높이 56. */
export function Header({ path, actions, member, timer, className }: HeaderProps) {
  return (
    <header className={cx('app-header', className)}>
      <div className="app-header__path">{path}</div>
      {actions && (
        <>
          <Separator direction="vertical" />
          <div className="app-header__actions">{actions}</div>
        </>
      )}
      {(member || timer) && (
        <div className="app-header__tools">
          {member}
          {timer}
        </div>
      )}
    </header>
  );
}
