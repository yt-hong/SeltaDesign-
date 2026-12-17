import type { ChangeEvent, ReactNode } from 'react';
import { cx } from '../utils';
import { ControlOption } from './ControlOption';
import './Control.css';

export interface SwitchProps {
  /** 켜짐 (제어 모드) */
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void;
  /** 옆 글자. 넣으면 Switch Option 모양이 돼요. */
  label?: ReactNode;
  description?: ReactNode;
  /** 스위치를 라벨 왼쪽(left) · 오른쪽(right) 중 어디에 둘지 */
  position?: 'left' | 'right';
  disabled?: boolean;
  readOnly?: boolean;
  name?: string;
  id?: string;
  'aria-label'?: string;
  className?: string;
}

/** 스위치(Switch v1.2 · Switch Option v1.2). 누르는 즉시 적용되는 켜기/끄기에 써요. */
export function Switch({ onChange, label, description, position = 'left', disabled, readOnly, className, ...input }: SwitchProps) {
  const track = (
    <span className={cx('control', 'switch', readOnly && 'control--readonly', !label && className)}>
      <input
        type="checkbox"
        role="switch"
        className="control__input"
        disabled={disabled}
        aria-readonly={readOnly || undefined}
        onChange={(e) => {
          if (!readOnly) onChange?.(e.target.checked, e);
        }}
        onClick={readOnly ? (e) => e.preventDefault() : undefined}
        {...input}
      />
      <span className="switch__track" aria-hidden="true">
        <span className="switch__handle" />
      </span>
    </span>
  );
  if (!label) return track;
  return <ControlOption control={track} label={label} description={description} disabled={disabled} readOnly={readOnly} position={position} className={className} />;
}
