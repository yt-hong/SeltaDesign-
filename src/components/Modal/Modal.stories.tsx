import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { ActionBar } from '../Button/ActionBar';
import { Button } from '../Button/Button';
import { Field } from '../Field/Field';
import { TextInput } from '../Input/TextInput';
import { Modal } from './Modal';

const meta = preview.meta({
  title: 'Components/Modal',
  component: Modal,
  args: { open: true, onClose: fn(), title: '모달 제목' },
  parameters: { layout: 'fullscreen', docs: { story: { inline: false, height: '420px' } } },
});

export const Left = meta.story({
  args: {
    supportingText: '워크스페이스 이름을 바꿔요.',
    children: (
      <Field label="이름">
        <TextInput size="sm" defaultValue="기본 워크스페이스" />
      </Field>
    ),
    actions: <ActionBar primaryLabel="저장" />,
  },
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByRole('dialog', { name: '모달 제목' })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: '닫기' }));
    await expect(args.onClose).toHaveBeenCalled();
  },
});

export const CenterInfo = meta.story({
  args: {
    type: 'center',
    status: 'info',
    title: '메시지 제목',
    body: '사용자가 알아야 할 내용을 한두 문장으로 적어요.',
    actions: <ActionBar layout="fill" />,
  },
});

export const CenterError = meta.story({
  args: { type: 'center', status: 'error', title: '삭제할까요?', body: '삭제하면 되돌릴 수 없어요.', actions: <ActionBar layout="fill" primaryLabel="삭제" /> },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('alertdialog')).toHaveAccessibleDescription('삭제하면 되돌릴 수 없어요.');
  },
});

export const Loading = meta.story({ args: { type: 'center', status: 'loading', title: '처리 중이에요', showClose: false } });

export const EscapeCloses = meta.story({
  args: { children: '내용', actions: <ActionBar /> },
  play: async ({ userEvent, args }) => {
    await userEvent.keyboard('{Escape}');
    await expect(args.onClose).toHaveBeenCalled();
  },
});

/** 버튼으로 열고 닫기 */
export const Trigger = meta.story({
  args: { open: false },
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ padding: 24 }}>
        <Button onClick={() => setOpen(true)}>모달 열기</Button>
        <Modal {...args} open={open} onClose={() => setOpen(false)} actions={<ActionBar onSecondary={() => setOpen(false)} onPrimary={() => setOpen(false)} />}>
          내용
        </Modal>
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: '모달 열기' }));
    await expect(canvas.getByRole('dialog')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: '취소' }));
    await expect(canvas.queryByRole('dialog')).toBeNull();
  },
});
