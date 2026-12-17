import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { cx, text } from '../utils';
import './Chip.css';

export interface ChipProps {
  label: ReactNode;
  /** 높이 sm 24 · md 28 */
  size?: 'sm' | 'md';
  /** outlined 테두리 · filled 회색 배경 */
  variant?: 'outlined' | 'filled';
  /** round 6px · pill 완전 둥글게 */
  radius?: 'round' | 'pill';
  /** 선택됨 (필터 칩) */
  selected?: boolean;
  disabled?: boolean;
  /** 앞 굵은 제목 (예: "상태") */
  title?: ReactNode;
  leadingIcon?: ReactNode;
  /** 누르면 선택을 바꿔요. 넣으면 칩이 버튼(aria-pressed)이 돼요. */
  onClick?: () => void;
  /** 넣으면 오른쪽에 × 버튼이 생겨요. */
  onRemove?: () => void;
  className?: string;
}

/** 칩(Chip v1.2). 필터 선택 · 입력한 값 표시에 써요. */
export function Chip({
  label,
  size = 'md',
  variant = 'outlined',
  radius = 'round',
  selected = false,
  disabled = false,
  title,
  leadingIcon,
  onClick,
  onRemove,
  className,
}: ChipProps) {
  const iconSize = size === 'sm' ? 12 : 14;
  const ts = size === 'sm' ? '2xs' : 'xs';
  const body = (
    <>
      {leadingIcon && <span className="chip__icon" style={{ width: iconSize, height: iconSize }}>{leadingIcon}</span>}
      {title && <span className={text(ts, 'semibold')}>{title}</span>}
      <span>{label}</span>
    </>
  );
  const classes = cx('chip', `chip--${size}`, `chip--${variant}`, `chip--${radius}`, selected && 'chip--selected', disabled && 'chip--disabled', text(ts, 'medium'), className);
  return (
    <span className={classes}>
      {onClick ? (
        <button type="button" className="chip__main" aria-pressed={selected} disabled={disabled} onClick={onClick}>
          {body}
        </button>
      ) : (
        <span className="chip__main">{body}</span>
      )}
      {onRemove && (
        <button type="button" className="chip__remove" aria-label={`${typeof label === 'string' ? label : ''} 삭제`.trim()} disabled={disabled} onClick={onRemove}>
          <Icon name="x-close" size={iconSize} />
        </button>
      )}
    </span>
  );
}
