// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13107-2218
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Navigation/Sidebar.tsx
// component=SidebarSectionLabel
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')
const example = figma.code`<SidebarSectionLabel>${label}</SidebarSectionLabel>`

export default {
  example,
  imports: ['import { SidebarSectionLabel } from "./components"'],
  id: 'sidebar-section-label',
  metadata: { nestable: true },
}
