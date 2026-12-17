import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import { EmptyState } from './EmptyState';

const meta = preview.meta({
  title: 'Components/Empty State',
  component: EmptyState,
  args: { title: '데이터가 없습니다', description: '조건을 바꾸거나 새로 추가해 보세요.' },
});

export const Large = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('데이터가 없습니다')).toBeVisible();
  },
});

export const Small = meta.story({ args: { size: 'sm' } });

export const WithAction = meta.story({
  args: { action: <Button size="sm" variant="outlined" leadingIcon={<Icon name="plus" />}>새로 만들기</Button> },
});

export const CustomIcon = meta.story({ args: { icon: <Icon name="search-md" size={40} />, title: '검색 결과가 없어요' } });

export const Inverse = meta.story({
  args: { inverse: true },
  decorators: [(Story) => <div style={{ background: 'var(--color-surface-inverse)', borderRadius: 12 }}><Story /></div>],
});
