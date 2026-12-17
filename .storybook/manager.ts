import { addons } from 'storybook/manager-api';
import theme from './selta-theme';

addons.setConfig({
  theme,
  panelPosition: 'right',
  sidebar: { showRoots: true },
});
