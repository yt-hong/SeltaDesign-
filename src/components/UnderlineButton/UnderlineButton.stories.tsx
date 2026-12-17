import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { UnderlineButton } from './UnderlineButton';
import { Icon } from '../Icon/Icon';

const meta = {
  title: 'Components/Button/Underline Button',
  component: UnderlineButton,
  tags: ['ai-generated'],
  args: { size: 'xs', children: '다시 시도' },
  argTypes: { size: { control: 'inline-radio', options: ['xs', 'sm', 'md'] } },
} satisfies Meta<typeof UnderlineButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Medium: Story = { args: { size: 'md' } };

/** 화면 이동이면 a 태그로 렌더링돼요 */
export const AsLink: Story = {
  args: { children: '자세히 보기', href: '#detail' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: '자세히 보기' })).toHaveAttribute('href', '#detail');
  },
};

/** 앞 아이콘: 동작을 보조하는 아이콘 */
export const WithLeadingIcon: Story = {
  args: { size: 'sm', children: '되돌리기', leadingIcon: <Icon name="refresh-ccw-01" /> },
};

/** 외부 링크: 뒤에 ↗ 아이콘, 새 창으로 열림 */
export const External: Story = {
  args: { children: '도움말 보기', href: 'https://www.seltasquare.com', external: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: /도움말 보기/ })).toHaveAttribute('target', '_blank');
  },
};

export const Disabled: Story = {
  args: { children: '다시 시도', disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: '다시 시도' })).toBeDisabled();
  },
};
