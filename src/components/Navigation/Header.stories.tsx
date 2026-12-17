import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { Badge } from '../Badge/Badge';
import { Breadcrumb } from '../Breadcrumb/Breadcrumb';
import { IconButton } from '../Button/IconButton';
import { Icon } from '../Icon/Icon';
import { Header, HeaderMemberInfo } from './Header';

const meta = preview.meta({
  title: 'Components/Navigation/Header',
  component: Header,
  args: {
    path: <Breadcrumb items={[{ label: 'IVI', href: '#' }, { label: '케이스 관리', href: '#' }, { label: '케이스 상세' }]} />,
    actions: (
      <>
        <IconButton variant="ghost" size="sm" label="가이드" icon={<Icon name="book-open-01" />} />
        <IconButton variant="ghost" size="sm" label="문의" icon={<Icon name="help-circle" />} />
      </>
    ),
    member: <HeaderMemberInfo name="권하은" role="UX/UI Designer" />,
    timer: <Badge color="blue" leadingIcon={<Icon name="clock" />}>29:58</Badge>,
  },
  parameters: { layout: 'fullscreen' },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('banner')).toBeVisible();
    await expect(canvas.getByText('권하은')).toBeVisible();
  },
});

export const PathOnly = meta.story({ args: { actions: undefined, member: undefined, timer: undefined } });
