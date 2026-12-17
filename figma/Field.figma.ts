// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12447-6134
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Field/Field.tsx
// component=Field
import figma from 'figma'
const instance = figma.selectedInstance

function swap(name) {
  const i = instance.getInstanceSwap(name)
  return i && i.type === 'INSTANCE' ? i.executeTemplate().example : undefined
}

const label = instance.getBoolean('Show Label') ? instance.getString('Label') : undefined
const required = instance.getBoolean('Show Required')
const supporting = instance.getBoolean('Show Supporting Text') ? instance.getString('Supporting Text') : undefined
const description = instance.getBoolean('Show Description') ? instance.getString('Description') : undefined
const supportingIcon = instance.getBoolean('Show Supporting Icon') ? swap('Supporting Icon') : undefined
const layout = instance.getEnum('Layout', { Vertical: 'vertical', Horizontal: 'horizontal' })
const input = instance.getEnum('Input', { Custom: 'custom', 'Text Input': 'text' })
const state = instance.getEnum('State', { Default: 'default', Error: 'error', Disabled: 'disabled' })
let control
if (input === 'text') {
  const box = instance.findInstance('Text Input')
  if (box && box.type === 'INSTANCE') control = box.executeTemplate().example
} else {
  control = instance.getSlot('Input Content')
}
const example = figma.code`<Field${label ? ` label="${label}"` : ''}${required ? ' required' : ''}${description ? ` description="${description}"` : ''}${supporting ? ` supportingText="${supporting}"` : ''}${supportingIcon ? figma.code` supportingIcon={${supportingIcon}}` : ''}${layout === 'horizontal' ? ' layout="horizontal"' : ''}${state === 'error' ? ' error' : ''}${state === 'disabled' ? ' disabled' : ''}>
  ${control}
</Field>`

export default {
  example,
  imports: ['import { Field } from "./components"'],
  id: 'field',
  metadata: { nestable: false },
}
