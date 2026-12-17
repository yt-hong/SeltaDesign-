import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { Icon } from './Icon';

const meta = preview.meta({
  title: 'Components/Icon',
  component: Icon,
  args: { name: 'search-md', size: 24 },
});

export const Line = meta.story({
  args: { name: 'search-md', label: '검색' },
  play: async ({ canvas }) => {
    const icon = canvas.getByRole('img', { name: '검색' });
    await expect(icon.querySelector('svg')).not.toBeNull();
  },
});

export const Solid = meta.story({ args: { variant: 'solid', name: 'bell-01' } });

export const Graphics = meta.story({ args: { variant: 'graphics', name: 'success', size: 48 } });

/** line · solid는 color(글자색)를 따라가요. 색은 Sementic 토큰으로 지정하세요. */
export const Colored = meta.story({
  args: { name: 'alert-circle', color: 'var(--color-status-negative)', label: '오류' },
  play: async ({ canvas }) => {
    const icon = canvas.getByRole('img', { name: '오류' });
    // status/negative = red/500 (#f04438)
    await expect(getComputedStyle(icon).color).toBe('rgb(240, 68, 56)');
  },
});

export const Sizes = meta.story({
  render: (args) => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      {[12, 16, 20, 24, 32].map((s) => (
        <Icon key={s} {...args} size={s} />
      ))}
    </div>
  ),
});
