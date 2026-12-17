import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Icon } from '../Icon/Icon';
import { Chip } from './Chip';

const meta = preview.meta({
  title: 'Components/Chip & Badge/Chip', component: Chip, args: { label: '검토 중' } });

export const Outlined = meta.story({});

export const Filled = meta.story({ args: { variant: 'filled' } });

export const Selected = meta.story({ args: { selected: true, onClick: fn() } });

export const FilledSelected = meta.story({ args: { variant: 'filled', selected: true, onClick: fn() } });

export const Pill = meta.story({ args: { radius: 'pill', size: 'sm' } });

export const WithTitleAndIcon = meta.story({ args: { title: '담당', leadingIcon: <Icon name="user-01" />, label: '권하은' } });

/** 필터 칩: 누를 때마다 선택이 바뀌어요. */
export const Toggle = meta.story({
  render: (args) => {
    const [on, setOn] = useState(false);
    return <Chip {...args} selected={on} onClick={() => setOn(!on)} />;
  },
  play: async ({ canvas, userEvent }) => {
    const chip = canvas.getByRole('button', { name: '검토 중' });
    await expect(chip).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(chip);
    await expect(chip).toHaveAttribute('aria-pressed', 'true');
  },
});

export const Removable = meta.story({
  args: { onRemove: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: '검토 중 삭제' }));
    await expect(args.onRemove).toHaveBeenCalled();
  },
});

export const Disabled = meta.story({
  args: { disabled: true, onClick: fn() },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: '검토 중' })).toBeDisabled();
  },
});
