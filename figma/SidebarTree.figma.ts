// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13110-2409
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Navigation/Sidebar.tsx
// component=SidebarTree
import figma from 'figma'
const instance = figma.selectedInstance

const expanded = instance.getEnum('Expanded', { true: true, false: false })
let label = '메뉴'
const p = instance.findInstance('Parent')
if (p && p.type === 'INSTANCE') {
  const t = p.findText('Label')
  if (t && t.type === 'TEXT') label = t.textContent
}
const items = instance.getSlot('Items')
const example = figma.code`<SidebarTree label="${label}"${expanded ? ' defaultExpanded' : ''}>
  ${items}
</SidebarTree>`

export default {
  example,
  imports: ['import { SidebarTree } from "./components"'],
  id: 'sidebar-tree',
  metadata: { nestable: true },
}
