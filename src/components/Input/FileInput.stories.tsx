import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { FileInput, type FileInputFile } from './FileInput';
import { FileItem } from './FileItem';

const meta = preview.meta({
  title: 'Components/Input/File Input',
  component: FileInput,
  args: { 'aria-label': '첨부 파일', onSelect: fn() },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
});

export const Empty = meta.story({});

export const WithFiles = meta.story({
  args: { files: [{ name: '보고서.pdf' }, { name: '데이터.xlsx' }, { name: '원본.xml' }], onRemove: fn() },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('+1')).toBeVisible();
  },
});

/** 고르면 목록에 붙고, × 로 지워요. */
export const Interactive = meta.story({
  render: (args) => {
    const [files, setFiles] = useState<FileInputFile[]>([{ name: '보고서.pdf' }]);
    return (
      <FileInput
        {...args}
        files={files}
        onSelect={(f) => setFiles([...files, ...f.map((x) => ({ name: x.name }))])}
        onRemove={(i) => setFiles(files.filter((_, n) => n !== i))}
      />
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.upload(canvas.getByLabelText('첨부 파일'), new File(['a'], '추가.zip'));
    await expect(canvas.getByText('추가.zip')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: '보고서.pdf 삭제' }));
    await expect(canvas.queryByText('보고서.pdf')).toBeNull();
  },
});

export const ErrorState = meta.story({ name: 'Error', args: { error: true } });

export const Disabled = meta.story({ args: { disabled: true, files: [{ name: '보고서.pdf' }] } });

/** File Item 상태 */
export const Items = meta.story({
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <FileItem name="파일이름.pdf" onRemove={() => {}} />
      <FileItem name="올리는중.xlsx" state="uploading" />
      <FileItem name="실패.zip" state="error" onRemove={() => {}} />
      <FileItem name="잠김.pdf" state="disabled" />
    </div>
  ),
});
