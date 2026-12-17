// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12596-1028
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Control/Radio.tsx
// component=Radio
import figma from 'figma'
const instance = figma.selectedInstance

const checked = instance.getEnum('Value', { Unchecked: false, Checked: true })
const disabled = instance.getEnum('State', { Default: false, Hover: false, Disabled: true })
const error = instance.getBoolean('Error')
const example = figma.code`<Radio name="group" value="value" aria-label="항목 이름"${checked ? ' checked' : ''}${error ? ' error' : ''}${disabled ? ' disabled' : ''} onChange={handleChange} />`

export default {
  example,
  imports: ['import { Radio } from "./components"'],
  id: 'radio',
  metadata: { nestable: true },
}
