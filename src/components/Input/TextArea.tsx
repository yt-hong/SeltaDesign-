import { forwardRef, useState, type TextareaHTMLAttributes } from 'react';
import { cx, text } from '../utils';
import './fieldBox.css';
import './Input.css';

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** 높이 xs 28 · sm 32 · md 88 · lg 248 (한두 줄은 xs · sm) */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  error?: boolean;
  /** 아래 글자 수 (maxLength가 있으면 "n/최대") */
  showCount?: boolean;
  /** 오른쪽 아래 크기 조절 손잡이 */
  resizable?: boolean;
  width?: number | string;
}

/** 여러 줄 입력(Text Area v1.2). */
export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { size = 'md', error = false, showCount = true, resizable = true, width, className, disabled, readOnly, maxLength, value, defaultValue, onChange, ...rest },
  ref,
) {
  const [len, setLen] = useState(String(value ?? defaultValue ?? '').length);
  const count = value !== undefined ? String(value).length : len;
  const multiline = size === 'md' || size === 'lg';
  return (
    <div
      className={cx('field-box', 'textarea', `textarea--${size}`, error && 'field-box--error', disabled && 'field-box--disabled', readOnly && 'field-box--readonly', text(size === 'xs' ? '2xs' : 'sm'), className)}
      style={{ width }}
    >
      <textarea
        ref={ref}
        className={cx('field-box__control', 'textarea__control', multiline && resizable && 'textarea__control--resize')}
        disabled={disabled}
        readOnly={readOnly}
        maxLength={maxLength}
        aria-invalid={error || undefined}
        value={value}
        defaultValue={defaultValue}
        rows={multiline ? undefined : 1}
        onChange={(e) => {
          setLen(e.target.value.length);
          onChange?.(e);
        }}
        {...rest}
      />
      {multiline && showCount && (
        <div className="textarea__footer text-2xs-regular" aria-live="polite">
          {maxLength ? `${count}/${maxLength}` : count}
        </div>
      )}
    </div>
  );
});
