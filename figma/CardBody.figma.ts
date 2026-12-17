// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13379-4687
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Card/Card.tsx
// component=CardBody
import figma from 'figma'
const instance = figma.selectedInstance

const size = instance.getEnum('Size', { md: 'md', sm: 'sm' })
const padding = instance.getEnum('Padding', { Default: 'default', None: 'none' })
const content = instance.getSlot('Content')
const example = figma.code`<CardBody${size === 'sm' ? ' size="sm"' : ''}${padding === 'none' ? ' padding="none"' : ''}>
  ${content}
</CardBody>`

export default {
  example,
  imports: ['import { CardBody } from "./components"'],
  id: 'card-body',
  metadata: { nestable: true },
}
