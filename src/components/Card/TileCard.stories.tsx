import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Switch } from '../Control/Switch';
import { Icon } from '../Icon/Icon';
import { TileCard } from './TileCard';

const meta = preview.meta({
  title: 'Components/Card/Tile Card',
  component: TileCard,
  args: { title: 'Safety DB', description: '안전성 정보 데이터베이스', icon: <Icon name="database-01" size={24} /> },
  decorators: [(Story) => <div style={{ width: 256 }}><Story /></div>],
});

export const Horizontal = meta.story({ args: { href: '#safety' } });

export const Vertical = meta.story({ args: { layout: 'vertical', href: '#safety' } });

export const Plain = meta.story({ args: { variant: 'plain', onClick: fn() } });

export const WithSwitch = meta.story({ args: { control: <Switch aria-label="Safety DB 사용" defaultChecked /> } });

export const Clickable = meta.story({
  args: { onClick: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Safety DB/ }));
    await expect(args.onClick).toHaveBeenCalled();
  },
});

export const Disabled = meta.story({ args: { onClick: fn(), disabled: true } });

/** Figma 컴포넌트 세트와 같은 배열 (Outlined · Plain × Horizontal · Vertical × Default · Hover · Disabled) */
export const AllStates = meta.story({
  decorators: [(Story) => <div style={{ width: 'auto' }}><Story /></div>],
  render: (args) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 248px)', gap: '40px 40px' }}>
      {(['outlined', 'plain'] as const).flatMap((v) =>
        (['horizontal', 'vertical'] as const).flatMap((l) => [
          <TileCard key={v + l + 1} {...args} variant={v} layout={l} trailingIcon onClick={() => {}} />,
          <TileCard key={v + l + 2} {...args} variant={v} layout={l} trailingIcon onClick={() => {}} className="is-hover" />,
          <TileCard key={v + l + 3} {...args} variant={v} layout={l} trailingIcon disabled />,
        ]),
      )}
    </div>
  ),
});
