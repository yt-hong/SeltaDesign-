// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13270-3229
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Control/RadioCard.tsx
// component=RadioCard
import figma from 'figma'
const instance = figma.selectedInstance

function swap(name) {
  const i = instance.getInstanceSwap(name)
  return i && i.type === 'INSTANCE' ? i.executeTemplate().example : undefined
}

const label = instance.getString('Label')
const description = instance.getBoolean('Show Description') ? instance.getString('Description') : undefined
const badge = instance.getBoolean('Show Badge') ? swap('Badge') : undefined
const error = instance.getBoolean('Error')
const b1 = instance.getBoolean('Show Button 1')
const b2 = instance.getBoolean('Show Button 2')
const checked = instance.getEnum('Value', { Unchecked: false, Checked: true })
const disabled = instance.getEnum('State', { Default: false, Hover: false, Disabled: true })
const buttons = b1 || b2 ? figma.code` actions={<>${b1 ? figma.code`<Button size="xs" variant="outlined">버튼</Button>` : ''}${b2 ? figma.code`<Button size="xs" variant="outlined">버튼</Button>` : ''}</>}` : ''
const example = figma.code`<RadioCard name="group" value="value" label="${label}"${description ? ` description="${description}"` : ''}${badge ? figma.code` badge={${badge}}` : ''}${buttons}${checked ? ' checked' : ''}${error ? ' error' : ''}${disabled ? ' disabled' : ''} onChange={handleChange} />`

export default {
  example,
  imports: ['import { RadioCard } from "./components"',
    'import { Button } from "./components"'],
  id: 'radio-card',
  metadata: { nestable: true },
}
