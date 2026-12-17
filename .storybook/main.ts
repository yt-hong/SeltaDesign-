import { defineMain } from '@storybook/react-vite/node';

export default defineMain({
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-themes"
  ],
  "framework": "@storybook/react-vite",
  // 로고 · 파비콘
  staticDirs: ["./public"],
  // 사이드바 순서 — Figma 페이지 순서와 같아요.
  storySorts: [
    {
      order: [
        '소개',
        ['홈', '사용법'],
        'Foundations',
        ['Color', 'Typography', 'Spacing', 'Radius', 'Effects', 'Icon'],
        'Components',
        [
          'Avatar', ['Avatar', 'Avatar Label', 'Avatar Action'],
          'Breadcrumb',
          'Button', ['Button', 'Icon Button', 'Action Bar', 'Underline Button'],
          'Card', ['Card', 'Media Card', 'Tile Card'],
          'Chip & Badge', ['Chip', 'Badge'],
          'Control', ['Checkbox', 'Radio', 'Radio Card', 'Switch'],
          'Date Picker', ['Date Picker', 'Calendar'],
          'Empty State',
          'Feedback', ['고르는 법', 'Toast', 'Snackbar', 'Tooltip', 'Notice Banner'],
          'Field',
          'Icon',
          'Input', ['Text Input', 'Text Area', 'File Input'],
          'List Item',
          'Menu & Select', ['Select', 'Menu'],
          'Modal',
          'Navigation', ['Header', 'LNB', 'Sidebar'],
          'Pagination',
          'Scroll',
          'Separator',
        ],
      ],
    },
  ],
});