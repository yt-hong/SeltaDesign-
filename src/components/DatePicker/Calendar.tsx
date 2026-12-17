import { useState } from 'react';
import { ActionBar } from '../Button/ActionBar';
import { IconButton } from '../Button/IconButton';
import { Icon } from '../Icon/Icon';
import { TextInput } from '../Input/TextInput';
import { cx } from '../utils';
import './DatePicker.css';

/** 'YYYY-MM-DD' 문자열 ↔ 날짜 */
export function toISO(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
export function fromISO(s?: string): Date | undefined {
  if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return undefined;
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}

const WEEK = ['일', '월', '화', '수', '목', '금', '토'];

export type CalendarValue = string | [string | undefined, string | undefined];

export interface CalendarProps {
  /** single 하루 · range 기간 */
  type?: 'single' | 'range';
  /** 처음 선택값 — single 'YYYY-MM-DD' · range ['시작', '끝'] */
  defaultValue?: CalendarValue;
  /** 적용을 눌렀을 때 (버튼이 없으면 날짜를 누를 때마다) */
  onApply?: (value: CalendarValue, time?: string) => void;
  onCancel?: () => void;
  /** 아래 취소 · 적용 버튼 */
  showActions?: boolean;
  /** 오른쪽 시간 입력 */
  showTime?: boolean;
  /** 고를 수 있는 범위 */
  min?: string;
  max?: string;
  /** 오늘 (테스트 · 문서용으로 고정할 때) */
  today?: string;
  className?: string;
}

/** 달력(Date picker v1.2 · Calendar cell v1.2). Date Picker가 여는 팝오버예요. 단독으로도 써요. */
export function Calendar({ type = 'single', defaultValue, onApply, onCancel, showActions = true, showTime = false, min, max, today, className }: CalendarProps) {
  const init = Array.isArray(defaultValue) ? defaultValue : [defaultValue, undefined];
  const [start, setStart] = useState<string | undefined>(init[0]);
  const [end, setEnd] = useState<string | undefined>(type === 'range' ? init[1] : undefined);
  const [hover, setHover] = useState<string>();
  const [time, setTime] = useState('');
  const base = fromISO(start) ?? fromISO(today) ?? new Date();
  const [view, setView] = useState({ y: base.getFullYear(), m: base.getMonth() });
  const [yearView, setYearView] = useState(false);
  const todayISO = today ?? toISO(new Date());

  const first = new Date(view.y, view.m, 1);
  const days: Array<Date | null> = Array(first.getDay()).fill(null);
  const count = new Date(view.y, view.m + 1, 0).getDate();
  for (let d = 1; d <= count; d++) days.push(new Date(view.y, view.m, d));

  const value = (): CalendarValue => (type === 'range' ? [start, end] : start ?? '');
  const pick = (iso: string) => {
    if (type === 'single') {
      setStart(iso);
      if (!showActions) onApply?.(iso, time || undefined);
      return;
    }
    if (!start || end) {
      setStart(iso);
      setEnd(undefined);
    } else if (iso < start) {
      setEnd(start);
      setStart(iso);
    } else {
      setEnd(iso);
      if (!showActions) onApply?.([start, iso]);
    }
  };
  const move = (step: number) => {
    const d = new Date(view.y, view.m + step, 1);
    setView({ y: d.getFullYear(), m: d.getMonth() });
  };
  const rangeEnd = end ?? (start && hover && hover > start ? hover : undefined);

  return (
    <div className={cx('calendar', className)}>
      <div className="calendar__panels">
        <div className="calendar__main">
          <div className="calendar__header">
            <IconButton variant="ghost" size="2xs" label={yearView ? '이전 12년' : '이전 달'} icon={<Icon name="chevron-left" />} onClick={() => (yearView ? setView({ ...view, y: view.y - 12 }) : move(-1))} />
            <button type="button" className="calendar__title text-sm-semibold" aria-live="polite" onClick={() => setYearView(!yearView)}>
              {yearView ? `${view.y - 5} – ${view.y + 6}` : `${view.y}년 ${view.m + 1}월`}
            </button>
            <IconButton variant="ghost" size="2xs" label={yearView ? '다음 12년' : '다음 달'} icon={<Icon name="chevron-right" />} onClick={() => (yearView ? setView({ ...view, y: view.y + 12 }) : move(1))} />
          </div>
          {yearView ? (
            <div className="calendar__years">
              {Array.from({ length: 12 }, (_, i) => view.y - 5 + i).map((y) => (
                <button
                  type="button"
                  key={y}
                  className={cx('calendar__year text-sm-medium', y === view.y && 'calendar__year--selected')}
                  onClick={() => {
                    setView({ ...view, y });
                    setYearView(false);
                  }}
                >
                  {y}
                </button>
              ))}
            </div>
          ) : (
            <div role="grid" aria-label={`${view.y}년 ${view.m + 1}월`} className="calendar__grid" onMouseLeave={() => setHover(undefined)}>
              <div role="row" className="calendar__row">
                {WEEK.map((w, i) => (
                  <span role="columnheader" key={w} className={cx('calendar__weekday text-2xs-medium', i === 0 && 'calendar__cell--sun', i === 6 && 'calendar__cell--sat')}>
                    {w}
                  </span>
                ))}
              </div>
              {Array.from({ length: Math.ceil(days.length / 7) }, (_, r) => (
                <div role="row" className="calendar__row" key={r}>
                  {days.slice(r * 7, r * 7 + 7).map((d, i) => {
                    if (!d) return <span role="gridcell" key={`b${i}`} className="calendar__cell" />;
                    const iso = toISO(d);
                    const disabled = (min && iso < min) || (max && iso > max) || false;
                    const isStart = iso === start;
                    const isEnd = type === 'range' && iso === rangeEnd;
                    const inRange = type === 'range' && start && rangeEnd && iso > start && iso < rangeEnd;
                    const selected = isStart || isEnd;
                    return (
                      <span role="gridcell" key={iso} aria-selected={selected || undefined} className={cx('calendar__cell', inRange && 'calendar__cell--in-range', type === 'range' && isStart && rangeEnd && 'calendar__cell--range-start', isEnd && 'calendar__cell--range-end')}>
                        <button
                          type="button"
                          disabled={disabled}
                          aria-label={`${d.getMonth() + 1}월 ${d.getDate()}일`}
                          aria-current={iso === todayISO ? 'date' : undefined}
                          className={cx(
                            'calendar__day text-sm-regular',
                            d.getDay() === 0 && 'calendar__cell--sun',
                            d.getDay() === 6 && 'calendar__cell--sat',
                            iso === todayISO && 'calendar__day--today',
                            selected && (type === 'range' ? 'calendar__day--edge' : 'calendar__day--selected'),
                          )}
                          onMouseEnter={() => setHover(iso)}
                          onClick={() => pick(iso)}
                        >
                          {d.getDate()}
                        </button>
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </div>
        {showTime && (
          <div className="calendar__time">
            <span className="text-xs-semibold">시간</span>
            <TextInput size="xs" type="time" aria-label="시간" value={time} onChange={(e) => setTime(e.target.value)} />
          </div>
        )}
      </div>
      {showActions && (
        <ActionBar size="sm" separator primaryLabel="적용" secondaryLabel="취소" onSecondary={onCancel} onPrimary={() => onApply?.(value(), time || undefined)} primaryDisabled={type === 'range' ? !(start && end) : !start} />
      )}
    </div>
  );
}
