import { useId, useRef, useState, type DragEvent } from 'react';
import { Icon } from '../Icon/Icon';
import { cx, text } from '../utils';
import { FileItem, type FileItemState } from './FileItem';
import './fieldBox.css';
import './Input.css';

export interface FileInputFile {
  name: string;
  state?: FileItemState;
}

export interface FileInputProps {
  /** 지금 보여줄 파일 목록 */
  files?: FileInputFile[];
  /** 파일을 고르거나 끌어다 놓았을 때 */
  onSelect?: (files: File[]) => void;
  /** × 를 눌렀을 때 (목록 순서) */
  onRemove?: (index: number) => void;
  placeholder?: string;
  /** 높이 xs 28 · sm 32 · md 36 */
  size?: 'xs' | 'sm' | 'md';
  /** 한 줄에 보일 최대 파일 수 — 넘치면 +N */
  maxVisible?: number;
  /** 허용 확장자 (input accept) */
  accept?: string;
  multiple?: boolean;
  error?: boolean;
  disabled?: boolean;
  id?: string;
  'aria-label'?: string;
  className?: string;
}

/** 파일 입력(File Input v1.2). 눌러서 고르거나 끌어다 놓아요. */
export function FileInput({
  files = [],
  onSelect,
  onRemove,
  placeholder = '파일을 끌어다 놓거나 선택해 주세요',
  size = 'md',
  maxVisible = 2,
  accept,
  multiple = true,
  error = false,
  disabled = false,
  id,
  className,
  ...aria
}: FileInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const autoId = useId();
  const [over, setOver] = useState(false);
  const visible = files.slice(0, maxVisible);
  const more = files.length - visible.length;
  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setOver(false);
    if (!disabled) onSelect?.(Array.from(e.dataTransfer.files));
  };
  return (
    <div
      className={cx('field-box', `field-box--${size}`, 'file-input', files.length > 0 && 'file-input--files', over && 'file-input--over', error && 'field-box--error', disabled && 'field-box--disabled', text(size === 'xs' ? '2xs' : 'sm'), className)}
      onDragOver={(e) => {
        e.preventDefault();
        if (!disabled) setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={onDrop}
    >
      <input
        ref={inputRef}
        id={id ?? autoId}
        type="file"
        className="file-input__native"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        aria-invalid={error || undefined}
        onChange={(e) => {
          onSelect?.(Array.from(e.target.files ?? []));
          e.target.value = '';
        }}
        {...aria}
      />
      {files.length === 0 ? (
        <span className="field-box__placeholder file-input__placeholder">{placeholder}</span>
      ) : (
        <span className="file-input__files">
          {visible.map((f, i) => (
            <FileItem key={`${f.name}-${i}`} name={f.name} state={disabled ? 'disabled' : f.state} onRemove={onRemove ? () => onRemove(i) : undefined} />
          ))}
          {more > 0 && <span className="file-input__more text-2xs-medium">+{more}</span>}
        </span>
      )}
      <button type="button" className="file-input__button" aria-label="파일 선택" disabled={disabled} onClick={() => inputRef.current?.click()}>
        <Icon name="upload-01" size={16} />
      </button>
    </div>
  );
}
