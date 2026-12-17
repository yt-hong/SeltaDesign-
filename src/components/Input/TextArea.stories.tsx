import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { TextArea } from './TextArea';

const meta = preview.meta({
  title: 'Components/Input/Text Area',
  component: TextArea,
  args: { placeholder: '내용을 입력해 주세요', 'aria-label': '내용', maxLength: 100 },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
});

export const Medium = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: '내용' }), '안녕');
    await expect(canvas.getByText('2/100')).toBeVisible();
  },
});

export const Large = meta.story({ args: { size: 'lg' } });

export const Small = meta.story({ args: { size: 'sm' } });

export const ErrorState = meta.story({ name: 'Error', args: { error: true, defaultValue: '필수 항목이 빠졌어요' } });

export const Disabled = meta.story({ args: { disabled: true } });

export const ReadOnly = meta.story({ args: { readOnly: true, defaultValue: '읽기 전용 내용' } });
