import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Avatar } from './Avatar';
// 샘플 이미지: 프로젝트에 있는 그림을 임시로 씀
import samplePhoto from '../../assets/hero.png';

const meta = {
  title: 'Components/Avatar/Avatar',
  component: Avatar,
  tags: ['ai-generated'],
  args: { size: 'lg', type: 'initial', shape: 'circle', label: 'KW' },
  argTypes: {
    size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] },
    type: { control: 'inline-radio', options: ['initial', 'icon', 'image'] },
    shape: { control: 'inline-radio', options: ['circle', 'square'] },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Initial: Story = {
  play: async ({ canvas }) => {
    // label은 2자까지만 보여요
    await expect(canvas.getByRole('img', { name: 'KW' })).toHaveTextContent(/^KW$/);
  },
};

export const Icon: Story = { args: { type: 'icon', alt: '초대 대기' } };

export const Image: Story = { args: { type: 'image', src: samplePhoto, alt: '권하은' } };

export const Workspace: Story = { args: { shape: 'square', label: 'SS' } };

/** 크기 · 유형 · 모양 전체 조합 (Figma 컴포넌트 세트와 같은 배열) */
export const AllVariants: Story = {
  render: (args) => {
    const sizes = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const;
    const rows = [
      { type: 'initial', shape: 'circle' },
      { type: 'initial', shape: 'square' },
      { type: 'icon', shape: 'circle' },
      { type: 'icon', shape: 'square' },
      { type: 'image', shape: 'circle' },
      { type: 'image', shape: 'square' },
    ] as const;
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 56px)', gap: 16, alignItems: 'center', justifyItems: 'center' }}>
        {rows.flatMap((r) =>
          sizes.map((s) => (
            <Avatar key={`${r.type}-${r.shape}-${s}`} {...args} size={s} type={r.type} shape={r.shape} src={samplePhoto} />
          )),
        )}
      </div>
    );
  },
};

export const CssCheck: Story = {
  args: { size: 'lg', label: 'KW' },
  play: async ({ canvas }) => {
    const avatar = canvas.getByRole('img', { name: 'KW' });
    // initial 배경은 color/surface/brand(#ecedfe), lg는 40px — tokens.css가 안 불렸으면 실패
    await expect(getComputedStyle(avatar).backgroundColor).toBe('rgb(236, 237, 254)');
    await expect(getComputedStyle(avatar).width).toBe('40px');
  },
};
