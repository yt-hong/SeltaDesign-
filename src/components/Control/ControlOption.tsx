import type { ReactNode } from 'react';
import { cx } from '../utils';

export interface ControlOptionProps {
  control: ReactNode;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
  /** 값은 보이지만 바꿀 수 없음 — 라벨이 회색(field/label-placeholder)이 돼요. */
  readOnly?: boolean;
  /** 컨트롤 위치 (Switch Option만 right를 써요) */
  position?: 'left' | 'right';
  className?: string;
}

/** 컨트롤 + 라벨 · 설명 묶음 (Checkbox · Radio · Switch Option 공통). 라벨을 눌러도 선택돼요. */
export function ControlOption({ control, label, description, disabled, readOnly, position = 'left', className }: ControlOptionProps) {
  return (
    <label className={cx('control-option', `control-option--${position}`, disabled && 'control-option--disabled', readOnly && 'control-option--readonly', className)}>
      <span className="control-option__control">{control}</span>
      <span className="control-option__content">
        <span className="control-option__label text-sm-medium">{label}</span>
        {description && <span className="control-option__description text-xs-regular">{description}</span>}
      </span>
    </label>
  );
}
