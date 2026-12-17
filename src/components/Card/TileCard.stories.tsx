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
