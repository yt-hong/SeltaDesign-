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

/** Figma 컴포넌트 세트와 같은 배열 (Outlined · Plain × Default · Hover · Disabled) */
export const AllStates = meta.story({
  decorators: [(Story) => <div style={{ width: 'auto' }}><Story /></div>],
  render: (args) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 248px)', gap: '40px 40px' }}>
      {(['outlined', 'plain'] as const).flatMap((v) => [
        <MediaCard key={v + 1} {...args} variant={v} onClick={() => {}} />,
        <MediaCard key={v + 2} {...args} variant={v} onClick={() => {}} className="is-hover" />,
        <MediaCard key={v + 3} {...args} variant={v} disabled />,
      ])}
    </div>
  ),
});
