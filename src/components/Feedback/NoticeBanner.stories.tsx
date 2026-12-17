import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { NoticeBanner } from './NoticeBanner';

const meta = preview.meta({
  title: 'Components/Feedback/Notice Banner',
  component: NoticeBanner,
  tags: ['status:draft'],
  args: { message: '설정을 변경하면 이후 생성되는 케이스부터 적용됩니다.' },
  decorators: [(Story) => <div style={{ width: 640 }}><Story /></div>],
});

export const Active = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('note')).toBeVisible();
  },
});

export const Positive = meta.story({ args: { status: 'positive' } });

export const Cautionary = meta.story({ args: { status: 'cautionary' } });

export const Negative = meta.story({ args: { status: 'negative' } });
