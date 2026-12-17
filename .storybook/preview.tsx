import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import '../src/index.css';
import '../src/styles/tokens.css';
import '../src/styles/component-tokens.css';
import addonThemes, { withThemeByDataAttribute } from '@storybook/addon-themes';

export default definePreview({
  addons: [addonA11y(), addonDocs(), addonThemes()],
  decorators: [
    // Sementic 색 브랜드 모드: Neptune(기본) · Tube — tokens.css의 [data-brand] 로 전환
    withThemeByDataAttribute({
      themes: { Neptune: 'neptune', Tube: 'tube' },
      defaultTheme: 'Neptune',
      attributeName: 'data-brand',
    }),
  ],
  parameters: {
    controls: {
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