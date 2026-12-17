import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Switch } from './Switch';

const meta = preview.meta({
  title: 'Components/Control/Switch', component: Switch, args: { onChange: fn(), 'aria-label': '알림' } });

export const Off = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('switch', { name: '알림' }));
    await expect(args.onChange).toHaveBeenCalledWith(true, expect.anything());
  },
});

export const On = meta.story({ args: { defaultChecked: true } });

export const Disabled = meta.story({
  args: { disabled: true, defaultChecked: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('switch')).toBeDisabled();
  },
});

export const WithLabel = meta.story({
  args: { label: '이메일 알림', description: '케이스가 배정되면 메일을 보내요.', 'aria-label': undefined },
});

/** 설정 목록에서는 스위치를 오른쪽에 둬요. */
export const LabelLeft = meta.story({
  args: { label: '이메일 알림', position: 'right', 'aria-label': undefined },
  decorators: [(Story) => <div style={{ width: 320, display: 'grid' }}><Story /></div>],
});

/** Figma 컴포넌트 세트와 같은 배열: Off · Off 비활성 · On · On 비활성 */
export const AllStates = meta.story({
  render: () => (
    <div style={{ display: 'flex', gap: 32 }}>
      <Switch aria-label="꺼짐" />
      <Switch aria-label="꺼짐 비활성" disabled />
      <Switch aria-label="켜짐" defaultChecked />
      <Switch aria-label="켜짐 비활성" defaultChecked disabled />
    </div>
  ),
});
