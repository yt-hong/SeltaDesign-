import type { ChangeEvent, ReactNode } from 'react';
import { cx } from '../utils';
import { ControlOption } from './ControlOption';
import './Control.css';

export interface RadioProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (value: string, event: ChangeEvent<HTMLInputElement>) => void;
  /** 같은 그룹은 같은 name을 써요. */
  name?: string;
  value?: string;
  /** 옆 글자. 넣으면 Radio Option 모양이 돼요. */
  label?: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
  readOnly?: boolean;
  error?: boolean;
  id?: string;
  'aria-label'?: string;
  className?: string;
}

/** 라디오(Radio v1.2 · Radio Option v1.2). 여러 개 중 하나만 고를 때 써요. */
export function Radio({ onChange, label, description, disabled, readOnly, error, className, value = '', ...input }: RadioProps) {
  const dot = (
    <span className={cx('control', 'radio', error && 'control--error', readOnly && 'control--readonly', !label && className)}>
      <input
        type="radio"
        className="control__input"
        value={value}
        disabled={disabled}
        aria-readonly={readOnly || undefined}
        aria-invalid={error || undefined}
        onChange={(e) => {
          if (!readOnly) onChange?.(value, e);
        }}
        onClick={readOnly ? (e) => e.preventDefault() : undefined}
        {...input}
      />
      <span className="radio__circle" aria-hidden="true" />
    </span>
  );
  if (!label) return dot;
  return <ControlOption control={dot} label={label} description={description} disabled={disabled} readOnly={readOnly} className={className} />;
}
