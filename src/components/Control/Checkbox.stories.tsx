import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Checkbox } from './Checkbox';

const meta = preview.meta({
  title: 'Components/Control/Checkbox', component: Checkbox, args: { onChange: fn(), 'aria-label': '동의' } });

export const Unchecked = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('checkbox', { name: '동의' }));
    await expect(args.onChange).toHaveBeenCalledWith(true, expect.anything());
  },
});

export const Checked = meta.story({ args: { defaultChecked: true } });

export const Indeterminate = meta.story({
  args: { indeterminate: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox')).toHaveAttribute('aria-checked', 'mixed');
  },
});

export const ErrorState = meta.story({ name: 'Error', args: { error: true } });

export const Disabled = meta.story({
  args: { disabled: true, defaultChecked: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox')).toBeDisabled();
  },
});

/** Checkbox Option: 라벨 · 설명과 함께. 라벨을 눌러도 체크돼요. */
export const WithLabel = meta.story({
  args: { label: '이용약관 동의', description: '서비스 이용을 위해 필요해요.', 'aria-label': undefined },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('이용약관 동의'));
    await expect(canvas.getByRole('checkbox', { name: /이용약관 동의/ })).toBeChecked();
  },
});

export const ReadOnly = meta.story({
  args: { label: '읽기 전용', readOnly: true, defaultChecked: true, 'aria-label': undefined },
  play: async ({ canvas, userEvent }) => {
    const box = canvas.getByRole('checkbox', { name: /읽기 전용/ });
    await userEvent.click(box);
    await expect(box).toBeChecked();
  },
});
