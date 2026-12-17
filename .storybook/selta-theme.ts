import { create } from 'storybook/theming';

/** Storybook 화면(사이드바 · 툴바 · 문서) 테마 — SELTA v1.2 토큰 값 (Neptune) */
export default create({
  base: 'light',
  brandTitle:
    '<span style="display:inline-flex;align-items:center;gap:8px;font:700 15px/1 Pretendard,system-ui,sans-serif;color:#111827;letter-spacing:-0.01em">' +
    '<span style="display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:6px;background:#3d4ff5;color:#fff;font-size:13px">S</span>' +
    'SELTA Design</span>',
  brandUrl: 'https://yt-hong.github.io/SeltaDesign-/',
  brandTarget: '_self',

  colorPrimary: '#3d4ff5',
  colorSecondary: '#3d4ff5',

  appBg: '#f9fafb',
  appContentBg: '#ffffff',
  appPreviewBg: '#ffffff',
  appBorderColor: '#e5e7eb',
  appBorderRadius: 8,

  fontBase: '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
  fontCode: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',

  textColor: '#111827',
  textInverseColor: '#ffffff',
  textMutedColor: '#6b7280',

  barTextColor: '#6b7280',
  barSelectedColor: '#3d4ff5',
  barHoverColor: '#3d4ff5',
  barBg: '#ffffff',

  buttonBg: '#ffffff',
  buttonBorder: '#e5e7eb',
  booleanBg: '#f3f4f6',
  booleanSelectedBg: '#ffffff',

  inputBg: '#ffffff',
  inputBorder: '#d1d5db',
  inputTextColor: '#111827',
  inputBorderRadius: 6,
});
