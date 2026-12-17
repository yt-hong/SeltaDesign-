import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { UnderlineButton } from './UnderlineButton';

const meta = {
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
