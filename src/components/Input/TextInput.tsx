import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { cx, text } from '../utils';
import './fieldBox.css';
import './Input.css';

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** 높이 xs 28 · sm 32 · md 36 */
  size?: 'xs' | 'sm' | 'md';
  /** 오류 테두리 — 오류 문구는 Field의 supportingText로 보여줘요. */
  error?: boolean;
  /** 앞 아이콘 (검색 등) */
  leadingIcon?: ReactNode;
  /** 값이 있을 때 오른쪽 × 버튼을 보여주고, 누르면 불러요. */
  onClear?: () => void;
  /** 오른쪽 뱃지 · 단위 글자 */
  badge?: ReactNode;
  /** 상자 너비. 기본은 부모 너비 */
  width?: number | string;
}

/** 텍스트 입력(Text Input v1.2). 라벨 · 도움말은 Field로 감싸요. */
export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  { size = 'md', error = false, leadingIcon, onClear, badge, width, className, disabled, readOnly, value, ...rest },
  ref,
) {
  const hasValue = value !== undefined && value !== '';
  return (
    <div
      className={cx('field-box', `field-box--${size}`, error && 'field-box--error', disabled && 'field-box--disabled', readOnly && 'field-box--readonly', text(size === 'xs' ? '2xs' : 'sm'), className)}
      style={{ width }}
    >
      {leadingIcon && <span className="field-box__icon input__icon">{leadingIcon}</span>}
      <input ref={ref} className="field-box__control" disabled={disabled} readOnly={readOnly} aria-invalid={error || undefined} value={value} {...rest} />
      {badge}
      {onClear && hasValue && !disabled && !readOnly && (
        <button type="button" className="input__clear" aria-label="입력 지우기" onClick={onClear}>
          <Icon name="x-close" size={16} />
        </button>
      )}
    </div>
  );
});
