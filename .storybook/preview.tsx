import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import '../src/index.css';
import '../src/styles/tokens.css';
import '../src/styles/component-tokens.css';
import addonThemes, { withThemeByDataAttribute } from '@storybook/addon-themes';
import theme from './selta-theme';
import { DocsPage } from './components';

export default definePreview({
  addons: [addonA11y(), addonDocs(), addonThemes()],
  // 컴포넌트마다 Docs 페이지(모든 상태 + 코드 + props 표)를 자동으로 만들어요.
  tags: ['autodocs'],
  decorators: [
    // Sementic 색 브랜드 모드: Neptune(기본) · Tube — tokens.css의 [data-brand] 로 전환
    withThemeByDataAttribute({
      themes: { Neptune: 'neptune', Tube: 'tube' },
      defaultTheme: 'Neptune',
      attributeName: 'data-brand',
    }),
  ],
  parameters: {
    // 미리보기를 가운데 정렬 (넓은 컴포넌트는 스토리에서 fullscreen으로 바꿔요)
    layout: 'centered',
    docs: { theme, page: DocsPage, toc: { headingSelector: 'h2, h3', title: '목차' } },
    controls: {
      expanded: true,
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
    backgrounds: {
      options: {
        bg: { name: 'background/normal', value: 'var(--color-background-normal)' },
        alternative: { name: 'background/alternative', value: 'var(--color-background-alternative)' },
        subtle: { name: 'background/subtle', value: 'var(--color-background-subtle)' },
        inverse: { name: 'background/inverse', value: 'var(--color-background-inverse)' },
      },
    },
  },
  initialGlobals: { backgrounds: { value: 'bg' } },
});