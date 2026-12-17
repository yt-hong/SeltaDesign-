import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Icon } from '../Icon/Icon';
import { IconButton } from './IconButton';

const meta = preview.meta({
  title: 'Components/Button/Icon Button',
  component: IconButton,
  args: { icon: <Icon name="settings-01" />, label: '설정', onClick: fn() },
});

export const Outlined = meta.story({
  args: { variant: 'outlined' },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: '설정' }));
    await expect(args.onClick).toHaveBeenCalled();
  },
});

export const Ghost = meta.story({ args: { variant: 'ghost' } });

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: '설정' })).toBeDisabled();
  },
});

export const Sizes = meta.story({
  render: (args) => (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      {(['2xs', 'xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <IconButton key={s} {...args} size={s} label={`설정 ${s}`} />
      ))}
    </div>
  ),
});
