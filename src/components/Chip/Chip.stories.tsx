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

/** Figma 컴포넌트 세트와 같은 배열 (Default · Hover · Selected · Selected Hover · Disabled · Disabled Selected) */
export const AllStates = meta.story({
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, max-content)', gap: '16px 40px', alignItems: 'center' }}>
      {(['round', 'pill'] as const).flatMap((r) =>
        (['outlined', 'filled'] as const).flatMap((v) =>
          (['sm', 'md'] as const).flatMap((s) => [
            <Chip key={`${r}${v}${s}1`} radius={r} variant={v} size={s} label="검토 중" />,
            <Chip key={`${r}${v}${s}2`} radius={r} variant={v} size={s} label="검토 중" className="is-hover" />,
            <Chip key={`${r}${v}${s}3`} radius={r} variant={v} size={s} label="검토 중" selected />,
            <Chip key={`${r}${v}${s}4`} radius={r} variant={v} size={s} label="검토 중" selected className="is-hover" />,
            <Chip key={`${r}${v}${s}5`} radius={r} variant={v} size={s} label="검토 중" disabled />,
            <Chip key={`${r}${v}${s}6`} radius={r} variant={v} size={s} label="검토 중" disabled selected />,
          ]),
        ),
      )}
    </div>
  ),
});
