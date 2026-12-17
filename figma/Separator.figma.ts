// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12578-955
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Separator/Separator.tsx
// component=Separator
import figma from 'figma'
const instance = figma.selectedInstance

const direction = instance.getEnum('Direction', { Horizontal: 'horizontal', Vertical: 'vertical' })
const spacing = instance.getEnum('Spacing', { '0': 0, '4': 4, '8': 8 })
const example = figma.code`<Separator${direction === 'vertical' ? ' direction="vertical"' : ''}${spacing ? ` spacing={${spacing}}` : ''} />`

export default {
  example,
  imports: ['import { Separator } from "./components"'],
  id: 'separator',
  metadata: { nestable: true },
}
