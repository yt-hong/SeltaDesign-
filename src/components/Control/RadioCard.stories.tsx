import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';
import { RadioCard } from './RadioCard';

const meta = preview.meta({
  title: 'Components/Control/Radio Card',
  component: RadioCard,
  args: { name: 'plan', value: 'std', label: '표준 양식', onChange: fn() },
  decorators: [(Story) => <div style={{ width: 400 }}><Story /></div>],
});

export const Default = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByText('표준 양식'));
    await expect(canvas.getByRole('radio', { name: /표준 양식/ })).toBeChecked();
    await expect(args.onChange).toHaveBeenCalled();
  },
});

export const Checked = meta.story({
  args: { defaultChecked: true, description: 'ICH E2B(R3) 항목을 그대로 써요.', badge: <Badge size="sm" color="blue">추천</Badge> },
});

export const WithActions = meta.story({
  args: { description: '양식을 미리 보고 고를 수 있어요.', actions: <Button size="xs" variant="outlined">미리보기</Button> },
});

export const ErrorState = meta.story({ name: 'Error', args: { error: true } });

export const Disabled = meta.story({ args: { disabled: true } });
