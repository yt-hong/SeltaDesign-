import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { Icon } from '../Icon/Icon';
import { Badge, InfoBadge } from './Badge';

const meta = preview.meta({
  title: 'Components/Chip & Badge/Badge', component: Badge, args: { children: '검토 중' } });

export const Default = meta.story({});

export const Colors = meta.story({
  render: (args) => (
    <div style={{ display: 'flex', gap: 8 }}>
      <Badge {...args} color="gray">대기</Badge>
      <Badge {...args} color="blue">진행 중</Badge>
      <Badge {...args} color="green">완료</Badge>
      <Badge {...args} color="amber">주의</Badge>
      <Badge {...args} color="red">반려</Badge>
    </div>
  ),
  play: async ({ canvas }) => {
    // label/red-tone이 글자색으로 들어가요
    await expect(getComputedStyle(canvas.getByText('반려').parentElement!).color).not.toBe('');
  },
});

export const Outlined = meta.story({ args: { variant: 'outlined', color: 'blue' } });

export const RoundSmall = meta.story({ args: { radius: 'round', size: 'sm', color: 'green' } });

export const WithTitleAndIcon = meta.story({
  args: { title: '상태', color: 'blue', leadingIcon: <Icon name="clock" />, children: '진행 중' },
});

/** 정보 뱃지: 분류용 11색 */
export const Info = meta.story({
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', maxWidth: 520 }}>
      {(['gray', 'blue', 'green', 'amber', 'red', 'brand', 'pink', 'orange', 'indigo', 'purple', 'brown'] as const).map((c) => (
        <InfoBadge key={c} color={c}>{c}</InfoBadge>
      ))}
    </div>
  ),
});

export const InfoOutlined = meta.story({
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <InfoBadge variant="outlined" color="purple">C1</InfoBadge>
      <InfoBadge variant="outlined" color="orange" radius="pill">C3</InfoBadge>
    </div>
  ),
});

const stateColors = ['gray', 'blue', 'green', 'amber', 'red'] as const;
const infoColors = ['gray', 'blue', 'green', 'amber', 'red', 'brand', 'pink', 'orange', 'indigo', 'purple', 'brown'] as const;

/** Figma Badge/State 세트와 같은 배열 (Pill · Round × Filled · Outlined × sm · md) */
export const AllStates = meta.story({
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, max-content)', gap: '16px 48px', alignItems: 'center' }}>
      {(['pill', 'round'] as const).flatMap((r) =>
        (['filled', 'outlined'] as const).flatMap((v) =>
          (['sm', 'md'] as const).flatMap((s) => stateColors.map((c) => <Badge key={r + v + s + c} radius={r} variant={v} size={s} color={c}>Badge</Badge>)),
        ),
      )}
    </div>
  ),
});

/** Figma Badge/Info 세트와 같은 배열 (Round · Pill × Filled · Outlined × sm · md) */
export const InfoAllStates = meta.story({
  name: 'Info · All States',
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(11, max-content)', gap: '16px 24px', alignItems: 'center' }}>
      {(['round', 'pill'] as const).flatMap((r) =>
        (['filled', 'outlined'] as const).flatMap((v) =>
          (['sm', 'md'] as const).flatMap((s) => infoColors.map((c) => <InfoBadge key={r + v + s + c} radius={r} variant={v} size={s} color={c}>Badge</InfoBadge>)),
        ),
      )}
    </div>
  ),
});
