import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { UnderlineButton } from '../UnderlineButton/UnderlineButton';
import { Snackbar } from './Snackbar';

const undo = fn();

const meta = preview.meta({
  title: 'Components/Feedback/Snackbar',
  component: Snackbar,
  args: { title: '보고서를 삭제했습니다.', action: <UnderlineButton onClick={undo}>되돌리기</UnderlineButton> },
});

export const Positive = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: '되돌리기' }));
    await expect(undo).toHaveBeenCalled();
  },
});

export const WithDescription = meta.story({ args: { description: '휴지통에서 30일 동안 보관돼요.' } });

export const WithCountdown = meta.story({ args: { countdown: '5초' } });

export const Cautionary = meta.story({ args: { status: 'cautionary', title: '연결이 불안정해요.' } });

export const Negative = meta.story({
  args: { status: 'negative', title: '업로드하지 못했어요.', action: <UnderlineButton>다시 시도</UnderlineButton> },
});
