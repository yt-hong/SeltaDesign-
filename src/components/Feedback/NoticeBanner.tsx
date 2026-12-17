import type { ReactNode } from 'react';
import { cx } from '../utils';
import type { FeedbackStatus } from './Toast';
import './Feedback.css';

export interface NoticeBannerProps {
  message: ReactNode;
  /** 왼쪽 막대 · 바탕 색 */
  status?: FeedbackStatus;
  className?: string;
}

/** 안내 배너(Notice Banner · 임시). 화면 안에 머무는 짧은 안내 문구예요. */
export function NoticeBanner({ message, status = 'active', className }: NoticeBannerProps) {
  return (
    <div role="note" className={cx('notice-banner', `notice-banner--${status}`, className)}>
      <span className="notice-banner__bar" aria-hidden="true" />
      <span className="notice-banner__message text-2xs-medium">{message}</span>
    </div>
  );
}
