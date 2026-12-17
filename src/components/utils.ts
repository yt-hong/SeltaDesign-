/** className 합치기 — false · undefined는 빼요. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export type TextSize = 'lg' | 'md' | 'sm' | 'xs' | '2xs' | '3xs';
export type TextWeight = 'regular' | 'medium' | 'semibold' | 'bold';

/** tokens.css의 텍스트 스타일 클래스 이름 (Figma Text 스타일과 같아요). */
export function text(size: TextSize, weight: TextWeight = 'regular'): string {
  return `text-${size}-${weight}`;
}
