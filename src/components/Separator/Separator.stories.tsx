import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { Separator } from './Separator';

const meta = preview.meta({
  title: 'Components/Separator', component: Separator });

export const Horizontal = meta.story({
  args: { direction: 'horizontal', spacing: 8 },
  decorators: [(Story) => <div style={{ width: 240 }}>위<Story />아래</div>],
  play: async ({ canvas }) => {
    const line = canvas.getByRole('separator');
    await expect(line.getBoundingClientRect().height).toBe(17);
  },
});

export const Vertical = meta.story({
  args: { direction: 'vertical', spacing: 4 },
  decorators: [(Story) => <div style={{ display: 'flex', height: 32, alignItems: 'center' }}>왼쪽<Story />오른쪽</div>],
});
