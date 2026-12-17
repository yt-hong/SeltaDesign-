import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { ScrollArea } from './ScrollArea';

const rows = Array.from({ length: 30 }, (_, i) => <p key={i} className="text-sm-regular" style={{ margin: '0 0 8px' }}>{i + 1}번째 줄</p>);

const meta = preview.meta({
  title: 'Components/Scroll',
  component: ScrollArea,
  args: { children: rows, maxHeight: 200, 'aria-label': '목록' },
  decorators: [(Story) => <div style={{ width: 240, border: '1px solid var(--color-line-neutral)', borderRadius: 8 }}><Story /></div>],
});

export const Vertical = meta.story({
  play: async ({ canvas }) => {
    const area = canvas.getByLabelText('목록');
    await expect(area.scrollHeight).toBeGreaterThan(area.clientHeight);
  },
});

export const WithLine = meta.story({ args: { showLine: true } });

export const Horizontal = meta.story({
  args: { direction: 'horizontal', maxHeight: undefined, children: <div style={{ width: 800 }} className="text-sm-regular">가로로 긴 내용 →</div> },
});
