import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Radio } from './Radio';

const meta = preview.meta({
  title: 'Components/Control/Radio', component: Radio, args: { name: 'demo', value: 'a', onChange: fn(), 'aria-label': '선택' } });

export const Unchecked = meta.story({});

export const Checked = meta.story({ args: { defaultChecked: true } });

export const ErrorState = meta.story({ name: 'Error', args: { error: true } });

export const Disabled = meta.story({
  args: { disabled: true, defaultChecked: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('radio')).toBeDisabled();
  },
});

/** Radio Option 그룹: 하나만 선택돼요. */
export const Group = meta.story({
  render: (args) => (
    <div role="radiogroup" aria-label="보고 유형" style={{ display: 'grid', gap: 12 }}>
      <Radio {...args} aria-label={undefined} name="type" value="initial" label="최초 보고" defaultChecked />
      <Radio {...args} aria-label={undefined} name="type" value="follow" label="추가 보고" description="이미 보고한 케이스에 정보를 더해요." />
      <Radio {...args} aria-label={undefined} name="type" value="none" label="해당 없음" disabled />
    </div>
  ),
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByText('추가 보고'));
    await expect(canvas.getByRole('radio', { name: /추가 보고/ })).toBeChecked();
    await expect(args.onChange).toHaveBeenCalledWith('follow', expect.anything());
  },
});
