import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { AvatarLabel } from './AvatarLabel';

const meta = {
  title: 'Components/Avatar/Avatar Label',
  component: AvatarLabel,
  tags: ['ai-generated'],
  args: { size: 'md', label: '권하은', description: 'name@seltasquare.com', showDescription: false },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
} satisfies Meta<typeof AvatarLabel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithDescription: Story = {
  args: { size: 'lg', showDescription: true },
  play: async ({ canvas, args }) => {
    await expect(canvas.getByText(args.description!)).toBeVisible();
  },
};

/** 표 행 담당자처럼 좁은 곳 */
export const Small: Story = { args: { size: 'sm' } };

/** 워크스페이스: 안쪽 Avatar를 square로 */
export const Workspace: Story = {
  args: {
    label: '셀타스퀘어',
    description: '구성원 24명',
    showDescription: true,
    avatar: { shape: 'square', label: 'SS' },
  },
};
