// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12521-953
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Scroll/ScrollArea.tsx
// component=ScrollArea
import figma from 'figma'
const instance = figma.selectedInstance

const direction = instance.getEnum('Direction', { Vertical: 'vertical', Horizontal: 'horizontal' })
const line = instance.getBoolean('Show Line')
const example = figma.code`<ScrollArea${direction === 'horizontal' ? ' direction="horizontal"' : ''}${line ? ' showLine' : ''} maxHeight={320}>
  {content}
</ScrollArea>`

export default {
  example,
  imports: ['import { ScrollArea } from "./components"'],
  id: 'scroll-area',
  metadata: { nestable: false },
}
