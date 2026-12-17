import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { Icon } from '../Icon/Icon';
import { Lnb } from './Lnb';
import { SidebarIconItem, SidebarItem, SidebarSectionLabel, SidebarTree } from './Sidebar';

const menu = (expanded: boolean) =>
  expanded ? (
    <>
      <SidebarSectionLabel>메뉴</SidebarSectionLabel>
      <SidebarItem label="홈" icon={<Icon name="home-02" />} selected />
      <SidebarTree label="마스터 데이터" icon={<Icon name="database-01" />} defaultExpanded>
        <SidebarItem level={2} label="제품" />
        <SidebarItem level={2} label="거래처" />
      </SidebarTree>
      <SidebarItem label="로그" icon={<Icon name="clock-rewind" />} />
      <SidebarItem label="공지" icon={<Icon name="announcement-01" />} />
    </>
  ) : (
    <>
      <SidebarIconItem icon={<Icon name="home-02" />} label="홈" selected />
      <SidebarIconItem icon={<Icon name="database-01" />} label="마스터 데이터" />
      <SidebarIconItem icon={<Icon name="clock-rewind" />} label="로그" />
      <SidebarIconItem icon={<Icon name="announcement-01" />} label="공지" />
    </>
  );

const meta = preview.meta({
  title: 'Components/Navigation/LNB',
  component: Lnb,
  args: { children: menu(true), onExpandedChange: () => {}, brandIcon: <img src="./favicon.svg" alt="" />, brand: <span className="text-md-semibold">iVigilance Square</span>, footer: <span className="text-2xs-regular">SELTA SQUARE</span> },
  decorators: [(Story) => <div style={{ height: 560 }}><Story /></div>],
});

export const Expanded = meta.story({});

export const Collapsed = meta.story({ args: { expanded: false, children: menu(false) } });

/** 버튼으로 접고 펼쳐요. */
export const Toggle = meta.story({
  render: (args) => {
    const [open, setOpen] = useState(true);
    return <Lnb {...args} expanded={open} onExpandedChange={setOpen}>{menu(open)}</Lnb>;
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: '메뉴 접기' }));
    await expect(canvas.getByRole('button', { name: '메뉴 펼치기' })).toBeVisible();
    await expect(canvas.getByRole('button', { name: '홈' })).toHaveAttribute('aria-current', 'page');
  },
});
