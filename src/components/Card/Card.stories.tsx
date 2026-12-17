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

/** Figma 컴포넌트 세트와 같은 배열 (Outlined · Filled × Default · Hover · Selected) */
export const AllStates = meta.story({
  decorators: [(Story) => <div style={{ width: 'auto' }}><Story /></div>],
  render: (args) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 360px)', gap: 24 }}>
      {(['outlined', 'filled'] as const).flatMap((v) => [
        <Card key={v + 1} variant={v}>{args.children}</Card>,
        <Card key={v + 2} variant={v} interactive className="is-hover">{args.children}</Card>,
        <Card key={v + 3} variant={v} interactive selected>{args.children}</Card>,
      ])}
    </div>
  ),
});
