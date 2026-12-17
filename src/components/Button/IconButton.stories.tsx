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

/** Figma 컴포넌트 세트와 같은 배열: 종류별 Default · Hover · Pressed · Disabled × 크기 */
export const AllStates = meta.story({
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 72px)', rowGap: 16, alignItems: 'center' }}>
      {(['outlined', 'ghost'] as const).flatMap((v) =>
        (['', 'is-hover', 'is-pressed', 'disabled'] as const).flatMap((st) =>
          (['2xs', 'xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
            <div key={v + st + s}>
              <IconButton variant={v} size={s} label="확대" icon={<Icon name="placeholder" />} className={st === 'disabled' ? undefined : st} disabled={st === 'disabled'} />
            </div>
          )),
        ),
      )}
    </div>
  ),
});
