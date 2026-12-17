import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { cx, text } from '../utils';
import { Menu, MenuItem } from './Menu';
import '../Input/fieldBox.css';
import './Select.css';

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export type SelectSize = 'xs' | 'sm' | 'md';

export interface SelectProps {
  options: SelectOption[];
  /** 선택값 (제어 모드) */
  value?: string;
  /** 처음 선택값 (비제어 모드) */
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  /** 높이 xs 28 · sm 32 · md 36 */
  size?: SelectSize;
  /** outlined 테두리 상자 · ghost 배경 없음(헤더 · 표 안) */
  variant?: 'outlined' | 'ghost';
  /** 앞 아이콘 */
  leadingIcon?: ReactNode;
  /** 선택 개수 뱃지 (여러 개 선택 필터 등) */
  count?: number;
  error?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  /** 스크린리더 이름 — Field 라벨이 없을 때 넣어요. */
  'aria-label'?: string;
  /** Field 라벨과 연결할 id */
  id?: string;
  /** 상자 너비. 기본은 부모 너비 */
  width?: number | string;
  className?: string;
}

/** 셀렉트(Select v1.2). 누르면 Menu 목록이 열려요. 키보드 ↑↓ · Enter · Esc 지원. */
export function Select({
  options,
  value,
  defaultValue,
  onChange,
  placeholder = '선택해 주세요',
  size = 'md',
  variant = 'outlined',
  leadingIcon,
  count,
  error = false,
  disabled = false,
  readOnly = false,
  id,
  width,
  className,
  ...aria
}: SelectProps) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const selected = options.find((o) => o.value === current);
  const locked = disabled || readOnly;

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  const choose = (o: SelectOption) => {
    if (o.disabled) return;
    if (value === undefined) setInner(o.value);
    onChange?.(o.value);
    setOpen(false);
  };
  const openList = () => {
    setOpen(true);
    setActive(Math.max(0, options.findIndex((o) => o.value === current)));
  };
  const move = (step: number) => {
    let i = active;
    for (let n = 0; n < options.length; n++) {
      i = (i + step + options.length) % options.length;
      if (!options[i].disabled) break;
    }
    setActive(i);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (locked) return;
    if (!open && ['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
      e.preventDefault();
      openList();
      return;
    }
    if (!open) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (options[active]) choose(options[active]); }
    else if (e.key === 'Escape' || e.key === 'Tab') setOpen(false);
  };

  return (
    <div ref={rootRef} className={cx('select', className)} style={{ width }}>
      <button
        type="button"
        id={id}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-invalid={error || undefined}
        aria-readonly={readOnly || undefined}
        aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
        disabled={disabled}
        className={cx(
          'field-box',
          `field-box--${size}`,
          variant === 'ghost' && 'field-box--ghost',
          open && 'field-box--focused',
          error && 'field-box--error',
          disabled && 'field-box--disabled',
          readOnly && 'field-box--readonly',
          'select__trigger',
          text(size === 'xs' ? '2xs' : 'sm'),
        )}
        onClick={() => (locked ? undefined : open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        {...aria}
      >
        {leadingIcon && <span className="field-box__icon select__lead">{leadingIcon}</span>}
        <span className={cx('select__value', !selected && 'field-box__placeholder')}>{selected ? selected.label : placeholder}</span>
        {count !== undefined && count > 0 && <span className="select__count text-3xs-semibold">{count}</span>}
        {!readOnly && (
          <span className="field-box__icon">
            <Icon name="chevron-down" size={16} />
          </span>
        )}
      </button>
      {open && (
        <Menu role="listbox" id={listId} className="select__menu" aria-label={aria['aria-label']}>
          {options.map((o, i) => (
            <MenuItem
              key={o.value}
              id={`${listId}-${i}`}
              role="option"
              label={o.label}
              description={o.description}
              selected={o.value === current}
              disabled={o.disabled}
              active={i === active}
              onMouseEnter={() => setActive(i)}
              onClick={() => choose(o)}
            />
          ))}
        </Menu>
      )}
    </div>
  );
}
