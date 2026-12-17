import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Icon } from '../Icon/Icon';
import { Button } from './Button';

const meta = preview.meta({
  title: 'Components/Button/Button',
  component: Button,
  args: { children: '버튼', onClick: fn() },
});

export const Primary = meta.story({
  args: { variant: 'primary' },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: '버튼' }));
    await expect(args.onClick).toHaveBeenCalled();
  },
});

export const Secondary = meta.story({ args: { variant: 'secondary' } });

export const Outlined = meta.story({ args: { variant: 'outlined' } });

export const Text = meta.story({ args: { variant: 'text' } });

export const WithIcons = meta.story({
  args: {
    variant: 'outlined',
    children: '다운로드',
    leadingIcon: <Icon name="download-01" />,
    trailingIcon: <Icon name="chevron-down" />,
  },
});

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: '버튼' })).toBeDisabled();
  },
});

/** 크기 2xs 24 · xs 28 · sm 32 · md 36 · lg 40 · xl 48 */
export const Sizes = meta.story({
  render: (args) => (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      {(['2xs', 'xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <Button key={s} {...args} size={s}>
          {s}
        </Button>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'xl' }).getBoundingClientRect().height).toBe(48);
  },
});

/** Figma 컴포넌트 세트와 같은 배열: 종류별 Default · Hover · Pressed · Disabled × 크기 */
export const AllStates = meta.story({
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 140px)', rowGap: 16, alignItems: 'center' }}>
      {(['primary', 'secondary', 'outlined', 'text'] as const).flatMap((v) =>
        (['', 'is-hover', 'is-pressed', 'disabled'] as const).flatMap((st) =>
          (['2xs', 'xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
            <div key={v + st + s}>
              <Button variant={v} size={s} className={st === 'disabled' ? undefined : st} disabled={st === 'disabled'}>
                버튼
              </Button>
            </div>
          )),
        ),
      )}
    </div>
  ),
});
