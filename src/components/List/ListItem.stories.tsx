import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Badge } from '../Badge/Badge';
import { Icon } from '../Icon/Icon';
import { ListItem } from './ListItem';

const meta = preview.meta({
  title: 'Components/List Item',
  component: ListItem,
  args: { title: '2026년 1월 정기 점검 안내', meta: '2026.12.16', onClick: fn() },
  decorators: [(Story) => <ul style={{ width: 480, margin: 0, padding: 0 }}><Story /></ul>],
});

export const Ghost = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: /정기 점검/ }));
    await expect(args.onClick).toHaveBeenCalled();
  },
});

export const Filled = meta.story({ args: { variant: 'filled', separator: false } });

export const Outlined = meta.story({ args: { variant: 'outlined', separator: false } });

export const Selected = meta.story({ args: { selected: true } });

export const WithIconAndBadge = meta.story({
  args: { leadingIcon: <Icon name="announcement-01" size={16} />, badge: <Badge size="sm" color="red">N</Badge> },
});

/** 브랜드 색 목록: 부모에 data-list="brand" */
export const Brand = meta.story({
  args: { variant: 'filled', separator: false },
  decorators: [(Story) => <div data-list="brand"><Story /></div>],
});
