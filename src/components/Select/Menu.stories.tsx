import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Icon } from '../Icon/Icon';
import { Menu, MenuItem } from './Menu';

const meta = preview.meta({
  title: 'Components/Menu & Select/Menu',
  component: Menu,
  args: { children: null },
});

const onEdit = fn();

export const Default = meta.story({
  render: () => (
    <div style={{ width: 220 }}>
      <Menu aria-label="작업">
        <MenuItem label="수정" leadingIcon={<Icon name="edit-02" size={16} />} onClick={onEdit} />
        <MenuItem label="복사" leadingIcon={<Icon name="copy-01" size={16} />} />
        <MenuItem label="보관" description="목록에서 숨겨요" selected />
        <MenuItem label="삭제" disabled />
      </Menu>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('menuitem', { name: /수정/ }));
    await expect(onEdit).toHaveBeenCalled();
  },
});
