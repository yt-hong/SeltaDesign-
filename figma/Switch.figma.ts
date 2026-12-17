// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12596-1045
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Control/Switch.tsx
// component=Switch
import figma from 'figma'
const instance = figma.selectedInstance

const checked = instance.getEnum('Value', { Off: false, On: true })
const disabled = instance.getEnum('State', { Default: false, Disabled: true })
const example = figma.code`<Switch aria-label="설정 이름"${checked ? ' checked' : ''}${disabled ? ' disabled' : ''} onChange={handleChange} />`

export default {
  example,
  imports: ['import { Switch } from "./components"'],
  id: 'switch',
  metadata: { nestable: true },
}
