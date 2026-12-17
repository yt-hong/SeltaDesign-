import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { IconButton } from '../Button/IconButton';
import { Icon } from '../Icon/Icon';
import { Tooltip } from './Tooltip';

const meta = preview.meta({
  title: 'Components/Feedback/Tooltip',
  component: Tooltip,
  args: {
    content: '도움말',
    children: <IconButton variant="ghost" size="sm" label="도움말 보기" icon={<Icon name="help-circle" />} />,
  },
  decorators: [(Story) => <div style={{ padding: 64, display: 'flex', justifyContent: 'center' }}><Story /></div>],
});

/** 마우스를 올리면 나타나요. */
export const Hover = meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('tooltip', { hidden: true })).not.toBeVisible();
    await userEvent.hover(canvas.getByRole('button', { name: '도움말 보기' }));
    await expect(canvas.getByRole('tooltip')).toBeVisible();
  },
});

export const Top = meta.story({ args: { open: true, position: 'top' } });

export const Bottom = meta.story({ args: { open: true, position: 'bottom' } });

export const Left = meta.story({ args: { open: true, position: 'left' } });

export const Right = meta.story({ args: { open: true, position: 'right' } });

export const Medium = meta.story({
  args: { open: true, size: 'medium', position: 'bottom', content: '증상이 처음 나타난 날짜입니다. 정확하지 않으면 추정일을 입력하세요.' },
});
