import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { ActionBar } from './ActionBar';

const meta = preview.meta({
  title: 'Components/Button/Action Bar',
  component: ActionBar,
  args: { primaryLabel: '저장', secondaryLabel: '취소', onPrimary: fn(), onSecondary: fn() },
  decorators: [(Story) => <div style={{ width: 400, border: '1px dashed var(--color-line-neutral)' }}><Story /></div>],
});

export const Row = meta.story({
  args: { layout: 'row' },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: '저장' }));
    await expect(args.onPrimary).toHaveBeenCalled();
    await userEvent.click(canvas.getByRole('button', { name: '취소' }));
    await expect(args.onSecondary).toHaveBeenCalled();
  },
});

export const Fill = meta.story({ args: { layout: 'fill' } });

export const Stack = meta.story({ args: { layout: 'stack' } });

export const Small = meta.story({ args: { size: 'sm', separator: true } });

export const WithLeading = meta.story({
  args: { leading: <span className="text-sm-regular">3개 선택됨</span> },
});
