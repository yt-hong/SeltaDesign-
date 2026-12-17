// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12798-1509
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Feedback/Tooltip.tsx
// component=Tooltip
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')
const size = instance.getEnum('Size', { Small: 'small', Medium: 'medium' })
const position = instance.getEnum('Position', { Bottom: 'bottom', Top: 'top', Left: 'left', Right: 'right' })
const example = figma.code`<Tooltip content="${label}" position="${position}"${size === 'medium' ? ' size="medium"' : ''}>
  <IconButton variant="ghost" size="sm" label="도움말" icon={<Icon name="help-circle" />} />
</Tooltip>`

export default {
  example,
  imports: ['import { Tooltip } from "./components"',
    'import { IconButton } from "./components"',
    'import { Icon } from "./components"'],
  id: 'tooltip',
  metadata: { nestable: true },
}
