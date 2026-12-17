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

/** Figma 컴포넌트 세트와 같은 배열: 위 Unchecked(기본 · hover · disabled), 아래 Checked(기본 · disabled) */
export const AllStates = meta.story({
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 16px)', gap: '32px 32px' }}>
      <Radio aria-label="기본" name="a1" />
      <Radio aria-label="hover" name="a2" className="is-hover" />
      <Radio aria-label="비활성" name="a3" disabled />
      <span />
      <Radio aria-label="선택" name="a4" defaultChecked />
      <Radio aria-label="선택 비활성" name="a5" defaultChecked disabled />
    </div>
  ),
});

/** Radio Option: Default · Disabled · Read Only */
export const OptionStates = meta.story({
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: '24px 48px' }}>
      <Radio name="o1" label="라디오 옵션" />
      <Radio name="o2" label="라디오 옵션" disabled />
      <Radio name="o3" label="라디오 옵션" readOnly />
      <Radio name="o4" label="라디오 옵션" defaultChecked />
      <Radio name="o5" label="라디오 옵션" defaultChecked disabled />
      <Radio name="o6" label="라디오 옵션" defaultChecked readOnly />
    </div>
  ),
});
