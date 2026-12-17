import type { ChangeEvent, ReactNode } from 'react';
import { cx } from '../utils';
import { Radio } from './Radio';
import './Control.css';

export interface RadioCardProps {
  label: ReactNode;
  description?: ReactNode;
  /** 라벨 옆 뱃지 (<Badge />) */
  badge?: ReactNode;
  /** 오른쪽 버튼 영역 (최대 2개) */
  actions?: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (value: string, event: ChangeEvent<HTMLInputElement>) => void;
  name?: string;
  value?: string;
  disabled?: boolean;
  error?: boolean;
  className?: string;
}

/** 라디오 카드(Radio Card v1.2). 설명이 긴 선택지를 상자로 보여줘요. 상자 어디를 눌러도 선택돼요. */
export function RadioCard({ label, description, badge, actions, disabled, error, className, ...radio }: RadioCardProps) {
  return (
    <div className={cx('radio-card', disabled && 'radio-card--disabled', error && 'radio-card--error', className)}>
      <label className="radio-card__main">
        <span className="control-option__control">
          <Radio {...radio} disabled={disabled} error={error} />
        </span>
        <span className="control-option__content">
          <span className="radio-card__title">
            <span className="control-option__label text-sm-medium">{label}</span>
            {badge}
          </span>
          {description && <span className="control-option__description text-xs-regular">{description}</span>}
        </span>
      </label>
      {actions && <div className="radio-card__actions">{actions}</div>}
    </div>
  );
}
