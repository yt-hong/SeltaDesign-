import type { ReactNode } from 'react';
import { cx } from '../utils';
import { Button, type ButtonSize } from './Button';
import './Button.css';

export type ActionBarSize = 'sm' | 'md' | 'lg';
export type ActionBarLayout = 'row' | 'stack' | 'fill';

/** Action Bar 크기 → 버튼 크기: sm xs · md md · lg lg */
const buttonSize: Record<ActionBarSize, ButtonSize> = { sm: 'xs', md: 'md', lg: 'lg' };

export interface ActionBarProps {
  /** sm 팝오버 · md 모달 · lg 페이지 하단 */
  size?: ActionBarSize;
  /** row 오른쪽 정렬 · stack 세로로 쌓기(주요 버튼 위) · fill 가로로 꽉 채우기 */
  layout?: ActionBarLayout;
  /** 위쪽 구분선 */
  separator?: boolean;
  /** 주요 버튼 글자. 비우면 주요 버튼을 숨겨요. */
  primaryLabel?: string;
  /** 보조 버튼 글자. 비우면 보조 버튼을 숨겨요. */
  secondaryLabel?: string;
  onPrimary?: () => void;
  onSecondary?: () => void;
  primaryDisabled?: boolean;
  /** 왼쪽 영역 (체크박스 · 안내 문구 등) */
  leading?: ReactNode;
  className?: string;
}

/** 액션 바(Action Bar v1.2). 모달 · 팝오버 · 페이지 하단의 확인/취소 버튼 묶음이에요. */
export function ActionBar({
  size = 'md',
  layout = 'row',
  separator = false,
  primaryLabel = '확인',
  secondaryLabel = '취소',
  onPrimary,
  onSecondary,
  primaryDisabled,
  leading,
  className,
}: ActionBarProps) {
  const bs = buttonSize[size];
  const full = layout !== 'row';
  const primary = primaryLabel ? (
    <Button variant="primary" size={bs} fullWidth={full} onClick={onPrimary} disabled={primaryDisabled}>
      {primaryLabel}
    </Button>
  ) : null;
  const secondary = secondaryLabel ? (
    <Button variant="outlined" size={bs} fullWidth={full} onClick={onSecondary}>
      {secondaryLabel}
    </Button>
  ) : null;
  return (
    <div className={cx('action-bar', `action-bar--${size}`, `action-bar--${layout}`, separator && 'action-bar--separator', className)}>
      {leading && layout === 'row' && <div className="action-bar__leading">{leading}</div>}
      {layout === 'stack' ? (
        <>
          {primary}
          {secondary}
        </>
      ) : (
        <div className="action-bar__buttons">
          {secondary}
          {primary}
        </div>
      )}
    </div>
  );
}
