import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Icon } from '../Icon/Icon';
import { Select } from './Select';

const options = [
  { value: 'all', label: '전체' },
  { value: 'review', label: '검토 중' },
  { value: 'done', label: '완료', description: '최종 승인된 건' },
  { value: 'hold', label: '보류', disabled: true },
];

const meta = preview.meta({
  title: 'Components/Menu & Select/Select',
  component: Select,
  args: { options, 'aria-label': '상태', onChange: fn() },
  decorators: [(Story) => <div style={{ width: 240, minHeight: 220 }}><Story /></div>],
});

export const Empty = meta.story({});

export const Filled = meta.story({ args: { defaultValue: 'review' } });

/** 열어서 고르면 값이 바뀌고 onChange가 불려요. */
export const Choose = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: '상태' }));
    await userEvent.click(canvas.getByRole('option', { name: /완료/ }));
    await expect(args.onChange).toHaveBeenCalledWith('done');
    await expect(canvas.getByRole('combobox')).toHaveTextContent('완료');
  },
});

export const Keyboard = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    canvas.getByRole('combobox').focus();
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
    await expect(args.onChange).toHaveBeenCalledWith('review');
  },
});

export const Ghost = meta.story({ args: { variant: 'ghost', defaultValue: 'all' } });

export const WithIconAndCount = meta.story({
  args: { leadingIcon: <Icon name="filter-lines" size={16} />, count: 2, placeholder: '필터' },
});

export const ErrorState = meta.story({ name: 'Error', args: { error: true } });

export const Disabled = meta.story({
  args: { disabled: true, defaultValue: 'all' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('combobox')).toBeDisabled();
  },
});

export const ReadOnly = meta.story({ args: { readOnly: true, defaultValue: 'done' } });

export const Sizes = meta.story({
  render: (args) => (
    <div style={{ display: 'grid', gap: 8 }}>
      <Select {...args} size="xs" aria-label="xs" />
      <Select {...args} size="sm" aria-label="sm" />
      <Select {...args} size="md" aria-label="md" />
    </div>
  ),
});
