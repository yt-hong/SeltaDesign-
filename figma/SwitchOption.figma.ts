// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12622-1171
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Control/Switch.tsx
// component=Switch
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')
const description = instance.getBoolean('Show Description') ? instance.getString('Description') : undefined
const checked = instance.getEnum('Value', { Off: false, On: true })
const position = instance.getEnum('Position', { Left: 'left', Right: 'right' })
const state = instance.getEnum('State', { Default: 'default', Disabled: 'disabled', 'Read Only': 'readonly' })
const example = figma.code`<Switch label="${label}"${description ? ` description="${description}"` : ''}${position === 'right' ? ' position="right"' : ''}${checked ? ' checked' : ''}${state === 'disabled' ? ' disabled' : state === 'readonly' ? ' readOnly' : ''} onChange={handleChange} />`

export default {
  example,
  imports: ['import { Switch } from "./components"'],
  id: 'switch-option',
  metadata: { nestable: true },
}
