import { useEffect, useRef, type ChangeEvent, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { cx } from '../utils';
import { ControlOption } from './ControlOption';
import './Control.css';

export interface CheckboxProps {
  /** 체크 여부 (제어 모드) */
  checked?: boolean;
  defaultChecked?: boolean;
  /** 일부만 선택됨 (−) — 전체 선택 체크박스에 써요. */
  indeterminate?: boolean;
  onChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void;
  /** 옆 글자. 넣으면 Checkbox Option 모양이 돼요. */
  label?: ReactNode;
  /** 라벨 아래 설명 */
  description?: ReactNode;
  disabled?: boolean;
  /** 값은 보이지만 바꿀 수 없어요. */
  readOnly?: boolean;
  /** 필수 동의 누락 등 오류 테두리 */
  error?: boolean;
  name?: string;
  value?: string;
  id?: string;
  /** label이 없을 때 스크린리더 이름 */
  'aria-label'?: string;
  className?: string;
}

/** 체크박스(Checkbox v1.2 · Checkbox Option v1.2). 여러 개를 고를 때 써요. */
export function Checkbox({ indeterminate = false, onChange, label, description, disabled, readOnly, error, className, ...input }: CheckboxProps) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);
  const box = (
    <span className={cx('control', 'checkbox', error && 'control--error', readOnly && 'control--readonly', !label && className)}>
      <input
        ref={ref}
        type="checkbox"
        className="control__input"
        disabled={disabled}
        aria-readonly={readOnly || undefined}
        aria-invalid={error || undefined}
        aria-checked={indeterminate ? 'mixed' : undefined}
        onChange={(e) => {
          if (readOnly) { e.preventDefault(); return; }
          onChange?.(e.target.checked, e);
        }}
        onClick={readOnly ? (e) => e.preventDefault() : undefined}
        {...input}
      />
      <span className="checkbox__box" aria-hidden="true">
        <Icon name="check" size={12} className="checkbox__check" />
        <Icon name="minus" size={12} className="checkbox__minus" />
      </span>
    </span>
  );
  if (!label) return box;
  return <ControlOption control={box} label={label} description={description} disabled={disabled} readOnly={readOnly} className={className} />;
}
