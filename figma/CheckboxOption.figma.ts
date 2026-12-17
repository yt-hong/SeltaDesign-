// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12622-984
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Control/Checkbox.tsx
// component=Checkbox
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')
const description = instance.getBoolean('Show Description') ? instance.getString('Description') : undefined
const value = instance.getEnum('Value', { Unchecked: 'unchecked', Checked: 'checked', Indeterminate: 'indeterminate' })
const state = instance.getEnum('State', { Default: 'default', Disabled: 'disabled', 'Read Only': 'readonly' })
const example = figma.code`<Checkbox label="${label}"${description ? ` description="${description}"` : ''}${value === 'checked' ? ' checked' : value === 'indeterminate' ? ' indeterminate' : ''}${state === 'disabled' ? ' disabled' : state === 'readonly' ? ' readOnly' : ''} onChange={handleChange} />`

export default {
  example,
  imports: ['import { Checkbox } from "./components"'],
  id: 'checkbox-option',
  metadata: { nestable: true },
}
