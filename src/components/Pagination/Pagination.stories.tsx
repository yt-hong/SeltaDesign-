import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Pagination, PaginationNavigation } from './Pagination';

const meta = preview.meta({
  title: 'Components/Pagination',
  component: Pagination,
  args: { current: 3, totalCount: 2475, pageSize: 25, onChange: fn(), onPageSizeChange: fn() },
  decorators: [(Story) => <div style={{ width: 960, paddingTop: 200 }}><Story /></div>],
});

export const Default = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByRole('button', { name: '3페이지' })).toHaveAttribute('aria-current', 'page');
    await userEvent.click(canvas.getByRole('button', { name: '다음 페이지' }));
    await expect(args.onChange).toHaveBeenCalledWith(4);
  },
});

export const WithSeparator = meta.story({ args: { separator: true } });

export const NavigationOnly = meta.story({ args: { showTotal: false, onPageSizeChange: undefined } });

/** 실제로 넘겨 보기 */
export const Interactive = meta.story({
  render: (args) => {
    const [page, setPage] = useState(1);
    const [size, setSize] = useState(25);
    return <Pagination {...args} current={page} pageSize={size} onChange={setPage} onPageSizeChange={setSize} />;
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: '2페이지' }));
    await expect(canvas.getByRole('button', { name: '2페이지' })).toHaveAttribute('aria-current', 'page');
    await expect(canvas.getByRole('button', { name: '이전 페이지' })).toBeEnabled();
  },
});

export const Compact = meta.story({
  render: () => <PaginationNavigation type="compact" current={6} totalPages={10} />,
});

export const FirstPage = meta.story({
  args: { current: 1 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: '이전 페이지' })).toBeDisabled();
  },
});
