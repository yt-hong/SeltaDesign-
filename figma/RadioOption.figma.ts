// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12622-1070
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Control/Radio.tsx
// component=Radio
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')
const description = instance.getBoolean('Show Description') ? instance.getString('Description') : undefined
const checked = instance.getEnum('Value', { Unchecked: false, Checked: true })
const state = instance.getEnum('State', { Default: 'default', Disabled: 'disabled', 'Read Only': 'readonly' })
const example = figma.code`<Radio name="group" value="value" label="${label}"${description ? ` description="${description}"` : ''}${checked ? ' checked' : ''}${state === 'disabled' ? ' disabled' : state === 'readonly' ? ' readOnly' : ''} onChange={handleChange} />`

export default {
  example,
  imports: ['import { Radio } from "./components"'],
  id: 'radio-option',
  metadata: { nestable: true },
}
