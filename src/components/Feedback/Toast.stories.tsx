import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { Toast } from './Toast';

const meta = preview.meta({
  title: 'Components/Feedback/Toast', component: Toast, args: { message: '변경사항이 저장되었습니다.' } });

export const Positive = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('변경사항이 저장되었습니다.');
  },
});

export const Cautionary = meta.story({ args: { status: 'cautionary', message: '일부 항목이 비어 있어요.' } });

export const Negative = meta.story({
  args: { status: 'negative', message: '저장하지 못했어요.' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('alert')).toBeVisible();
  },
});

export const Active = meta.story({ args: { status: 'active', message: '새 버전이 있어요.' } });

export const NoIcon = meta.story({ args: { showIcon: false } });
