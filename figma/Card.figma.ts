// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13379-4907
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Card/Card.tsx
// component=Card
import figma from 'figma'
const instance = figma.selectedInstance

const variant = instance.getEnum('Style', { Outlined: 'outlined', Filled: 'filled' })
const state = instance.getEnum('State', { Default: 'default', Hover: 'hover', Selected: 'selected' })
let header
if (instance.getBoolean('Show Header')) {
  const h = instance.findInstance('Header')
  if (h && h.type === 'INSTANCE') header = h.executeTemplate().example
}
let body
const b = instance.findInstance('Body')
if (b && b.type === 'INSTANCE') body = b.executeTemplate().example
const example = figma.code`<Card variant="${variant}"${state === 'selected' ? ' selected interactive' : ''}>
  ${header}
  ${body}
</Card>`

export default {
  example,
  imports: ['import { Card } from "./components"'],
  id: 'card',
  metadata: { nestable: false },
}
