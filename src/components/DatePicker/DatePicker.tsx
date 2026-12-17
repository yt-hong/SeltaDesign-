import { useEffect, useRef, useState } from 'react';
import { Icon } from '../Icon/Icon';
import { cx, text } from '../utils';
import { Calendar, type CalendarValue } from './Calendar';
import '../Input/fieldBox.css';
import './DatePicker.css';

export interface DatePickerProps {
  /** single 하루 · range 기간 */
  type?: 'single' | 'range';
  /** 선택값 (제어 모드) — single 'YYYY-MM-DD' · range ['시작', '끝'] */
  value?: CalendarValue;
  defaultValue?: CalendarValue;
  onChange?: (value: CalendarValue) => void;
  /** 높이 xs 28 · sm 32 · md 36 */
  size?: 'xs' | 'sm' | 'md';
  placeholder?: string;
  error?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  /** 달력에 시간 입력 */
  showTime?: boolean;
  min?: string;
  max?: string;
  /** 처음부터 달력 열기 (문서용) */
  defaultOpen?: boolean;
  /** 오늘 고정 (테스트 · 문서용) */
  today?: string;
  id?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
  width?: number | string;
  className?: string;
}

/** 날짜 선택(Date Picker v1.2). 누르면 달력이 열리고, 적용을 눌러야 값이 바뀌어요. */
export function DatePicker({
  type = 'single',
  value,
  defaultValue,
  onChange,
  size = 'md',
  placeholder = 'YYYY-MM-DD',
  error = false,
  disabled = false,
  readOnly = false,
  showTime,
  min,
  max,
  defaultOpen = false,
  today,
  id,
  width,
  className,
  ...aria
}: DatePickerProps) {
  const [inner, setInner] = useState<CalendarValue | undefined>(defaultValue);
  const current = value ?? inner;
  const [open, setOpen] = useState(defaultOpen);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);
  const [a, b] = Array.isArray(current) ? current : [current || undefined, undefined];
  const shown = type === 'range' ? (a || b ? `${a ?? placeholder} – ${b ?? placeholder}` : '') : a ?? '';
  const empty = !shown;
  return (
    <div ref={ref} className={cx('date-picker', className)} style={{ width: width ?? (type === 'range' ? 300 : 224) }}>
      <button
        type="button"
        id={id}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-invalid={error || undefined}
        aria-readonly={readOnly || undefined}
        disabled={disabled}
        className={cx('field-box', `field-box--${size}`, open && 'field-box--focused', error && 'field-box--error', disabled && 'field-box--disabled', readOnly && 'field-box--readonly', 'date-picker__trigger', text(size === 'xs' ? '2xs' : 'sm'))}
        onClick={() => !readOnly && setOpen(!open)}
        {...aria}
      >
        <span className={cx('date-picker__value', empty && 'date-picker__placeholder', readOnly && 'date-picker__value--readonly')}>
          {empty ? (type === 'range' ? `${placeholder} – ${placeholder}` : placeholder) : shown}
        </span>
        <span className="field-box__icon">
          <Icon name="calendar" size={16} />
        </span>
      </button>
      {open && (
        <div className="date-picker__popover" role="dialog" aria-label="날짜 선택">
          <Calendar
            type={type}
            defaultValue={current}
            showTime={showTime}
            min={min}
            max={max}
            today={today}
            onCancel={() => setOpen(false)}
            onApply={(v) => {
              if (value === undefined) setInner(v);
              onChange?.(v);
              setOpen(false);
            }}
          />
        </div>
      )}
    </div>
  );
}
