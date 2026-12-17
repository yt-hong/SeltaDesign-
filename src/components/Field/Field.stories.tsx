import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { Icon } from '../Icon/Icon';
import { TextInput } from '../Input/TextInput';
import { Select } from '../Select/Select';
import { Field } from './Field';

const meta = preview.meta({
  title: 'Components/Field',
  component: Field,
  args: { label: '라벨', supportingText: '도움말 텍스트', children: <TextInput size="sm" placeholder="입력해 주세요" /> },
  decorators: [(Story) => <div style={{ width: 480 }}><Story /></div>],
});

/** 라벨을 누르면 입력에 포커스돼요 (id가 이어져 있어요). */
export const Vertical = meta.story({
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: '라벨' });
    await expect(input).toHaveAccessibleDescription('도움말 텍스트');
  },
});

export const Horizontal = meta.story({ args: { layout: 'horizontal' } });

export const Required = meta.story({ args: { required: true, description: '보고자 실명을 적어요.' } });

export const ErrorState = meta.story({
  name: 'Error',
  args: { error: true, supportingText: '필수 항목이에요.', supportingIcon: <Icon name="alert-circle" /> },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  },
});

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toBeDisabled();
  },
});

export const WithSelect = meta.story({
  args: {
    label: '상태',
    children: <Select size="sm" options={[{ value: 'a', label: '검토 중' }, { value: 'b', label: '완료' }]} />,
  },
});
