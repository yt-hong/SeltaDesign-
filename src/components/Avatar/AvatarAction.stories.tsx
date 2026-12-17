import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { AvatarAction } from './AvatarAction';
// 샘플 이미지: 프로젝트에 있는 그림을 임시로 씀
import samplePhoto from '../../assets/hero.png';

const meta = {
  title: 'Components/Avatar/Avatar Action',
  component: AvatarAction,
  tags: ['ai-generated'],
  args: {
    avatar: { type: 'image', src: samplePhoto, alt: '권하은' },
    showAction: true,
    actionLabel: '수정',
    onAction: fn(),
  },
} satisfies Meta<typeof AvatarAction>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: '수정' }));
    await expect(args.onAction).toHaveBeenCalledOnce();
  },
};

export const WithoutAction: Story = { args: { showAction: false } };

/** 사진이 없으면 아이콘으로 보여요 */
export const NoPhoto: Story = { args: { avatar: { type: 'image' } } };
