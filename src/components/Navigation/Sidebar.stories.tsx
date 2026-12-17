import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Badge } from '../Badge/Badge';
import { Icon } from '../Icon/Icon';
import { SidebarFlyout, SidebarIconItem, SidebarItem, SidebarSectionLabel, SidebarTree } from './Sidebar';

const meta = preview.meta({
  title: 'Components/Navigation/Sidebar',
  component: SidebarItem,
  args: { label: '홈', icon: <Icon name="home-02" />, onClick: fn() },
  decorators: [(Story) => <div style={{ width: 240 }}><Story /></div>],
});

export const Default = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: '홈' }));
    await expect(args.onClick).toHaveBeenCalled();
  },
});

export const Selected = meta.story({
  args: { selected: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: '홈' })).toHaveAttribute('aria-current', 'page');
  },
});

export const Disabled = meta.story({ args: { disabled: true } });

export const WithBadge = meta.story({ args: { label: '공지', icon: <Icon name="announcement-01" />, badge: <Badge size="sm" color="red">3</Badge> } });

export const Level2 = meta.story({ args: { level: 2, label: '하위 메뉴' } });

/** 부모를 누르면 하위 메뉴가 열려요. */
export const Tree = meta.story({
  render: () => (
    <SidebarTree label="마스터 데이터" icon={<Icon name="database-01" />}>
      <SidebarItem level={2} label="제품" selected />
      <SidebarItem level={2} label="거래처" />
      <SidebarItem level={2} label="코드" />
    </SidebarTree>
  ),
  play: async ({ canvas, userEvent }) => {
    const parent = canvas.getByRole('button', { name: '마스터 데이터' });
    await expect(parent).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(parent);
    await expect(canvas.getByRole('button', { name: '거래처' })).toBeVisible();
  },
});

export const SectionLabel = meta.story({ render: () => <SidebarSectionLabel>빠른 이동</SidebarSectionLabel> });

export const IconItems = meta.story({
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <SidebarIconItem icon={<Icon name="home-02" />} label="홈" selected />
      <SidebarIconItem icon={<Icon name="database-01" />} label="마스터 데이터" />
      <SidebarIconItem icon={<Icon name="settings-01" />} label="설정" disabled />
    </div>
  ),
});

export const Flyout = meta.story({
  render: () => (
    <SidebarFlyout title="마스터 데이터">
      <SidebarItem level={2} label="제품" />
      <SidebarItem level={2} label="거래처" selected />
      <SidebarItem level={2} label="코드" />
    </SidebarFlyout>
  ),
});

/** Figma 컴포넌트 세트와 같은 배열 (Level 1 · 2 × Default · Hover · Selected · Disabled) */
export const AllStates = meta.story({
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 240px)', gap: '24px 24px' }}>
      {([1, 2] as const).flatMap((lv) => [
          <SidebarItem key={`${lv}d`} level={lv} label="Menu" icon={<Icon name="home-02" />} />,
          <SidebarItem key={`${lv}h`} level={lv} label="Menu" icon={<Icon name="home-02" />} className="is-hover" />,
          <SidebarItem key={`${lv}s`} level={lv} label="Menu" icon={<Icon name="home-02" />} selected />,
          <SidebarItem key={`${lv}x`} level={lv} label="Menu" icon={<Icon name="home-02" />} disabled />,
      ])}
    </div>
  ),
});
