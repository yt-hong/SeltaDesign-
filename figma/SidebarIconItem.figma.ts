// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13185-2805
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Navigation/Sidebar.tsx
// component=SidebarIconItem
import figma from 'figma'
const instance = figma.selectedInstance

function swap(name) {
  const i = instance.getInstanceSwap(name)
  return i && i.type === 'INSTANCE' ? i.executeTemplate().example : undefined
}

const icon = swap('Icon')
const state = instance.getEnum('State', { Default: 'default', Hover: 'default', Selected: 'selected', Disabled: 'disabled' })
const example = figma.code`<SidebarIconItem label="메뉴 이름"${icon ? figma.code` icon={${icon}}` : ''}${state === 'selected' ? ' selected' : ''}${state === 'disabled' ? ' disabled' : ''} href="#" />`

export default {
  example,
  imports: ['import { SidebarIconItem } from "./components"'],
  id: 'sidebar-icon-item',
  metadata: { nestable: true },
}
