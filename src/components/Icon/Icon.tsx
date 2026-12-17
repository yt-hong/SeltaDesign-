import type { CSSProperties } from 'react';
import type { GraphicIconName, LineIconName, SolidIconName } from '../../foundations/icons/icon-names';
import './Icon.css';

const line = import.meta.glob<string>('../../foundations/icons/svg/line/*.svg', { query: '?raw', import: 'default', eager: true });
const solid = import.meta.glob<string>('../../foundations/icons/svg/solid/*.svg', { query: '?raw', import: 'default', eager: true });
const graphics = import.meta.glob<string>('../../foundations/icons/svg/graphics/*.svg', { query: '?raw', import: 'default', eager: true });

const sets = { line, solid, graphics } as const;
const pick = (variant: keyof typeof sets, name: string) =>
  sets[variant][`../../foundations/icons/svg/${variant}/${name}.svg`];

type IconProps = {
  /** 아이콘 크기(px). Figma 원본은 24 */
  size?: number;
  /** 접근성 이름. 비우면 장식용 아이콘(aria-hidden)으로 처리해요. */
  label?: string;
  /** line · solid는 글자색(currentColor)을 따라가요. 색은 color 토큰으로 지정하세요. */
  color?: string;
  className?: string;
  style?: CSSProperties;
} & (
  | { variant?: 'line'; name: LineIconName }
  | { variant: 'solid'; name: SolidIconName }
  | { variant: 'graphics'; name: GraphicIconName }
);

/**
 * SELTA v1.2 아이콘 (Figma Foundations › Icon). line · solid는 단색이라 color로 색을 바꾸고,
 * graphics는 여러 색이 들어간 그래픽이라 색이 고정돼요.
 */
export function Icon({ name, variant = 'line', size = 24, label, color, className, style }: IconProps) {
  const svg = pick(variant, name);
  if (!svg) return null;
  return (
    <span
      className={['icon', className].filter(Boolean).join(' ')}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{ width: size, height: size, color, ...style }}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
