import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';
import { Card, CardBody, CardHeader } from './Card';

const body = <div style={{ height: 120, borderRadius: 8, background: 'var(--color-surface-subtle)' }} />;

const meta = preview.meta({
  title: 'Components/Card/Card',
  component: Card,
  args: {
    children: (
      <>
        <CardHeader title="Card title" description="Supporting description" action={<Button size="xs" variant="secondary">버튼</Button>} />
        <CardBody>{body}</CardBody>
      </>
    ),
  },
  decorators: [(Story) => <div style={{ width: 400 }}><Story /></div>],
});

export const Outlined = meta.story({});

export const Filled = meta.story({ args: { variant: 'filled' } });

export const Selected = meta.story({ args: { selected: true, interactive: true } });

export const Interactive = meta.story({
  args: { interactive: true, onClick: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByText('Card title'));
    await expect(args.onClick).toHaveBeenCalled();
  },
});

export const SmallWithSeparator = meta.story({
  args: {
    children: (
      <>
        <CardHeader size="sm" separator title="최근 케이스" badge={<Badge size="sm" color="blue">3</Badge>} />
        <CardBody size="sm">{body}</CardBody>
      </>
    ),
  },
});

export const BodyOnly = meta.story({ args: { children: <CardBody padding="none">{body}</CardBody> } });
