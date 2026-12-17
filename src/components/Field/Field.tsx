import { cloneElement, isValidElement, useId, type ReactElement, type ReactNode } from 'react';
import { cx } from '../utils';
import './Field.css';

interface InjectedProps {
  id?: string;
  error?: boolean;
  disabled?: boolean;
  'aria-describedby'?: string;
  'aria-required'?: boolean;
}

export interface FieldProps {
  label?: ReactNode;
  /** 라벨 뒤 * 표시 */
  required?: boolean;
  /** 라벨 아래 보조 설명 */
  description?: ReactNode;
  /** 입력 상자 아래 도움말 · 오류 문구 */
  supportingText?: ReactNode;
  /** 도움말 앞 아이콘 */
  supportingIcon?: ReactNode;
  /** 오류 — 도움말이 빨간색이 되고, 안쪽 입력에도 error를 넘겨요. */
  error?: boolean;
  /** 안쪽 입력에도 disabled를 넘겨요. */
  disabled?: boolean;
  /** vertical 라벨 위 · horizontal 라벨 왼쪽 */
  layout?: 'vertical' | 'horizontal';
  /** horizontal일 때 라벨 너비(px). 비우면 글자 길이에 맞춰요(Figma와 같음). 여러 줄을 맞출 때 지정하세요. */
  labelWidth?: number;
  /** 입력 컴포넌트 하나 (TextInput · Select · DatePicker · FileInput 등). id · error · disabled를 이어줘요. */
  children: ReactElement<InjectedProps>;
  className?: string;
}

/** 필드(Field v1.2). 라벨 · 입력 · 도움말을 묶어요. 입력 컴포넌트를 children으로 넣어요. */
export function Field({
  label,
  required = false,
  description,
  supportingText,
  supportingIcon,
  error = false,
  disabled = false,
  layout = 'vertical',
  labelWidth,
  children,
  className,
}: FieldProps) {
  const auto = useId();
  const inputId = (isValidElement(children) && children.props.id) || `${auto}-input`;
  const helpId = supportingText ? `${auto}-help` : undefined;
  const descId = description ? `${auto}-desc` : undefined;
  const control = isValidElement(children)
    ? cloneElement(children, {
        id: inputId,
        ...(error ? { error: true } : {}),
        ...(disabled ? { disabled: true } : {}),
        'aria-describedby': [descId, helpId].filter(Boolean).join(' ') || undefined,
        ...(required ? { 'aria-required': true } : {}),
      })
    : children;
  return (
    <div className={cx('field', `field--${layout}`, error && 'field--error', disabled && 'field--disabled', className)}>
      {label && (
        <div className="field__header" style={layout === 'horizontal' && labelWidth ? { width: labelWidth } : undefined}>
          <label htmlFor={inputId} className="field__label text-sm-semibold">
            {label}
            {required && <span className="field__required" aria-hidden="true">*</span>}
          </label>
          {description && <span id={descId} className="field__description text-xs-regular">{description}</span>}
        </div>
      )}
      <div className="field__body">
        {control}
        {supportingText && (
          <div id={helpId} className="field__supporting text-2xs-regular" role={error ? 'alert' : undefined}>
            {supportingIcon && <span className="field__supporting-icon">{supportingIcon}</span>}
            {supportingText}
          </div>
        )}
      </div>
    </div>
  );
}
