// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12839-1864
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Button/ActionBar.tsx
// component=ActionBar
import figma from 'figma'
const instance = figma.selectedInstance

const size = instance.getEnum('Size', { sm: 'sm', md: 'md', lg: 'lg' })
const layout = instance.getEnum('Layout', { Row: 'row', Stack: 'stack', Fill: 'fill' })
const separator = instance.getEnum('Show Separator', { false: false, true: true })
const primary = instance.getBoolean('Show Primary')
const secondary = instance.getBoolean('Show Secondary')
const leading = instance.getBoolean('Show Leading') ? instance.getSlot('Leading') : undefined
const example = figma.code`<ActionBar size="${size}" layout="${layout}"${separator ? ' separator' : ''}${primary ? ' primaryLabel="확인"' : ' primaryLabel=""'}${secondary ? ' secondaryLabel="취소"' : ' secondaryLabel=""'}${leading ? figma.code` leading={<>${leading}</>}` : ''} />`

export default {
  example,
  imports: ['import { ActionBar } from "./components"'],
  id: 'action-bar',
  metadata: { nestable: true },
}
