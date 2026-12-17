import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import hero from '../../assets/hero.png';
import { Badge } from '../Badge/Badge';
import { Icon } from '../Icon/Icon';
import { MediaCard } from './MediaCard';

const meta = preview.meta({
  title: 'Components/Card/Media Card',
  component: MediaCard,
  args: {
    title: '기본 워크스페이스',
    cover: hero,
    description: '2026.12.01 – 2026.12.31',
    descriptionIcon: <Icon name="calendar" size={16} />,
  },
  decorators: [(Story) => <div style={{ width: 256 }}><Story /></div>],
});

export const Outlined = meta.story({});

export const Plain = meta.story({ args: { variant: 'plain', onClick: fn() } });

export const WithBadges = meta.story({
  args: { coverBadge: <Badge size="sm" color="green">운영 중</Badge>, badge: <Badge size="sm">관리자</Badge>, trailingIcon: true },
});

export const NoCover = meta.story({ args: { cover: undefined, dim: false } });

export const Clickable = meta.story({
  args: { onClick: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: /기본 워크스페이스/ }));
    await expect(args.onClick).toHaveBeenCalled();
  },
});

export const Disabled = meta.story({
  args: { onClick: fn(), disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toBeDisabled();
  },
});
