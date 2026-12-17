import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Badge } from '../Badge/Badge';
import { Icon } from '../Icon/Icon';
import { TextInput } from './TextInput';

const meta = preview.meta({
  title: 'Components/Input/Text Input',
  component: TextInput,
  args: { placeholder: '입력해 주세요', 'aria-label': '이름' },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
});

export const Empty = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: '이름' });
    await userEvent.type(input, '권하은');
    await expect(input).toHaveValue('권하은');
  },
});

export const Filled = meta.story({ args: { defaultValue: '권하은' } });

export const WithLeadingIcon = meta.story({ args: { leadingIcon: <Icon name="search-md" size={16} />, placeholder: '검색' } });

/** 값이 있으면 × 버튼이 보이고, 누르면 지워져요. */
export const Clearable = meta.story({
  render: (args) => {
    const [v, setV] = useState('지울 값');
    return <TextInput {...args} value={v} onChange={(e) => setV(e.target.value)} onClear={() => setV('')} />;
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: '입력 지우기' }));
    await expect(canvas.getByRole('textbox')).toHaveValue('');
  },
});

export const WithBadge = meta.story({ args: { defaultValue: '30', badge: <Badge size="sm">일</Badge> } });

export const ErrorState = meta.story({ name: 'Error', args: { error: true, defaultValue: 'abc' } });

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toBeDisabled();
  },
});

export const ReadOnly = meta.story({ args: { readOnly: true, defaultValue: '수정할 수 없는 값', onChange: fn() } });

export const Sizes = meta.story({
  render: (args) => (
    <div style={{ display: 'grid', gap: 8 }}>
      <TextInput {...args} size="xs" aria-label="xs" />
      <TextInput {...args} size="sm" aria-label="sm" />
      <TextInput {...args} size="md" aria-label="md" />
    </div>
  ),
});
