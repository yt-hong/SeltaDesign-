// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12596-1012
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Control/Checkbox.tsx
// component=Checkbox
import figma from 'figma'
const instance = figma.selectedInstance

const value = instance.getEnum('Value', { Unchecked: 'unchecked', Checked: 'checked', Indeterminate: 'indeterminate' })
const disabled = instance.getEnum('State', { Default: false, Hover: false, Disabled: true })
const error = instance.getBoolean('Error')
const example = figma.code`<Checkbox aria-label="항목 이름"${value === 'checked' ? ' checked' : value === 'indeterminate' ? ' indeterminate' : ''}${error ? ' error' : ''}${disabled ? ' disabled' : ''} onChange={handleChange} />`

export default {
  example,
  imports: ['import { Checkbox } from "./components"'],
  id: 'checkbox',
  metadata: { nestable: true, props: { value, disabled } },
}
