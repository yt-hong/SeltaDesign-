import { create } from 'storybook/theming';

/**
 * Storybook 화면 테마 — Circuit UI(SumUp) 방식의 무채색 틀.
 * 바탕은 거의 흰색, 강조는 검정(선택 항목 · 링크), 브랜드 파랑은 로고에만.
 * 값은 SELTA v1.2 gray 팔레트 (Neptune).
 */
export default create({
  base: 'light',
  brandTitle:
    '<span style="display:inline-flex;align-items:center;gap:8px;font:700 15px/1 Pretendard,system-ui,sans-serif;color:#111827;letter-spacing:-0.01em;white-space:nowrap">' +
    '<img src="./favicon.svg" width="24" height="24" alt="" />SELTA Design System</span>',
  brandUrl: './',
  brandTarget: '_self',

  fontBase: '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
  fontCode: 'ui-monospace, SFMono-Regular, Menlo, monospace',

  colorPrimary: '#111827', // gray/900
  colorSecondary: '#111827', // 선택된 메뉴 바탕

  appBg: '#fafafa',
  appContentBg: '#fafafa',
  appPreviewBg: '#ffffff',
  appHoverBg: '#f3f4f6', // gray/100
  appBorderColor: '#e5e7eb', // gray/200
  appBorderRadius: 0,

  textColor: '#111827',
  textMutedColor: '#6b7280', // gray/500
  textInverseColor: '#ffffff',

  barTextColor: '#6b7280',
  barHoverColor: '#374151',
  barSelectedColor: '#111827',
  barBg: '#fafafa',

  buttonBg: '#f3f4f6',
  buttonBorder: '#e5e7eb',
  booleanBg: '#f3f4f6',
  booleanSelectedBg: '#ffffff',

  inputBg: '#ffffff',
  inputBorder: '#d1d5db',
  inputTextColor: '#111827',
  inputBorderRadius: 6,
});
