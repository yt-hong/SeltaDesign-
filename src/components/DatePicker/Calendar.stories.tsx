import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Calendar } from './Calendar';

const meta = preview.meta({
  title: 'Components/Date Picker/Calendar', component: Calendar, args: { today: '2026-12-17', onApply: fn(), onCancel: fn() } });

export const Single = meta.story({ args: { defaultValue: '2026-12-10' } });

export const Range = meta.story({ args: { type: 'range', defaultValue: ['2026-12-08', '2026-12-12'] } });

export const WithTime = meta.story({ args: { showTime: true } });

export const MinMax = meta.story({
  args: { min: '2026-12-05', max: '2026-12-20' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: '12월 4일' })).toBeDisabled();
  },
});

/** 제목을 누르면 연도를 골라요. */
export const YearView = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: '2026년 12월' }));
    await userEvent.click(canvas.getByRole('button', { name: '2025' }));
    await expect(canvas.getByRole('grid', { name: '2025년 12월' })).toBeVisible();
  },
});
