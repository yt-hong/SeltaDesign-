// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13196-2868
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Navigation/Sidebar.tsx
// component=SidebarFlyout
import figma from 'figma'
const instance = figma.selectedInstance

const title = instance.getBoolean('Show Title') ? instance.getString('Title') : undefined
const items = instance.getSlot('Items')
const example = figma.code`<SidebarFlyout${title ? ` title="${title}"` : ''}>
  ${items}
</SidebarFlyout>`

export default {
  example,
  imports: ['import { SidebarFlyout } from "./components"'],
  id: 'sidebar-flyout',
  metadata: { nestable: true },
}
