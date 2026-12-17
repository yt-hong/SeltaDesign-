import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { Select } from '../Select/Select';
import { Breadcrumb } from './Breadcrumb';

const meta = preview.meta({
  title: 'Components/Breadcrumb',
  component: Breadcrumb,
  args: {
    items: [
      { label: 'IVI', href: '#' },
      { label: '케이스 관리', href: '#cases' },
      { label: '케이스 상세' },
    ],
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('케이스 상세')).toHaveAttribute('aria-current', 'page');
  },
});

export const OneLevel = meta.story({ args: { items: [{ label: '홈' }] } });

/** 헤더에서는 워크스페이스 · 앱 단계에 Select(sm)를 넣어요. */
export const WithSelect = meta.story({
  args: {
    items: [
      { label: 'IVI' },
      {
        label: (
          <Select
            size="sm"
            width={150}
            aria-label="워크스페이스"
            defaultValue="base"
            options={[{ value: 'base', label: '기본 워크스페이스' }, { value: 'qa', label: 'QA 워크스페이스' }]}
          />
        ),
      },
      { label: '페이지' },
    ],
  },
});

export const Truncated = meta.story({
  args: {
    truncated: true,
    items: [{ label: 'IVI', href: '#' }, { label: '워크스페이스', href: '#' }, { label: '앱', href: '#' }, { label: '목록', href: '#' }, { label: '페이지' }],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('생략된 단계')).toBeInTheDocument();
    await expect(canvas.queryByText('앱')).toBeNull();
  },
});
