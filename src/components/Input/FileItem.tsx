import { Icon } from '../Icon/Icon';
import { cx } from '../utils';
import './Input.css';

export type FileItemState = 'default' | 'uploading' | 'error' | 'disabled';

/** 확장자 → 파일 아이콘 (graphics) */
function fileIcon(name: string) {
  const ext = name.split('.').pop()?.toLowerCase();
  if (ext === 'pdf') return 'file-pdf-symbol';
  if (ext === 'xlsx' || ext === 'xls' || ext === 'csv') return 'file-xlsx-symbol';
  if (ext === 'xml') return 'file-xml-symbol';
  if (ext === 'zip') return 'file-zip-symbol';
  return null;
}

export interface FileItemProps {
  name: string;
  /** uploading 올리는 중 · error 실패 · disabled 수정 불가 */
  state?: FileItemState;
  /** 넣으면 × 버튼이 생겨요. */
  onRemove?: () => void;
  className?: string;
}

/** 첨부 파일 한 개(File Item v1.2). File Input 안 · 첨부 목록에 써요. */
export function FileItem({ name, state = 'default', onRemove, className }: FileItemProps) {
  const icon = fileIcon(name);
  return (
    <span className={cx('file-item', `file-item--${state}`, 'text-2xs-regular', className)} aria-busy={state === 'uploading' || undefined}>
      {state === 'uploading' ? (
        <Icon name="loading-spinner" variant="graphics" size={16} className="file-item__spin" />
      ) : icon ? (
        <Icon name={icon} variant="graphics" size={16} />
      ) : (
        <Icon name="paperclip" size={16} />
      )}
      <span className="file-item__name">{name}</span>
      {onRemove && state !== 'disabled' && (
        <button type="button" className="file-item__remove" aria-label={`${name} 삭제`} onClick={onRemove}>
          <Icon name="x-close" size={12} />
        </button>
      )}
    </span>
  );
}
