import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { DatePicker } from './DatePicker';

const meta = preview.meta({
  title: 'Components/Date Picker/Date Picker',
  component: DatePicker,
  args: { 'aria-label': '발생일', today: '2026-12-17', onChange: fn() },
  decorators: [(Story) => <div style={{ minHeight: 420 }}><Story /></div>],
});

export const Empty = meta.story({});

export const Value = meta.story({ args: { defaultValue: '2026-12-01' } });

/** 열고 날짜를 고른 뒤 적용 */
export const PickDate = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: '발생일' }));
    await userEvent.click(canvas.getByRole('button', { name: '12월 24일' }));
    await userEvent.click(canvas.getByRole('button', { name: '적용' }));
    await expect(args.onChange).toHaveBeenCalledWith('2026-12-24');
    await expect(canvas.getByRole('button', { name: '발생일' })).toHaveTextContent('2026-12-24');
  },
});

export const Range = meta.story({
  args: { type: 'range', 'aria-label': '기간' },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: '기간' }));
    await userEvent.click(canvas.getByRole('button', { name: '12월 3일' }));
    await userEvent.click(canvas.getByRole('button', { name: '12월 9일' }));
    await userEvent.click(canvas.getByRole('button', { name: '적용' }));
    await expect(args.onChange).toHaveBeenCalledWith(['2026-12-03', '2026-12-09']);
  },
});

export const Open = meta.story({ args: { defaultOpen: true, defaultValue: '2026-12-10' } });

export const WithTime = meta.story({ args: { defaultOpen: true, showTime: true } });

export const ErrorState = meta.story({ name: 'Error', args: { error: true, defaultValue: '2026-13-01' } });

export const Disabled = meta.story({
  args: { disabled: true, defaultValue: '2026-12-01' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: '발생일' })).toBeDisabled();
  },
});

export const ReadOnly = meta.story({ args: { readOnly: true, defaultValue: '2026-12-01' } });
