// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13185-3131
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Navigation/Lnb.tsx
// component=Lnb
import figma from 'figma'
const instance = figma.selectedInstance

const expanded = instance.getEnum('Expanded', { true: true, false: false })
const example = figma.code`<Lnb expanded={${expanded ? 'true' : 'false'}} onExpandedChange={setExpanded} brand={<Logo />}>
  <SidebarSectionLabel>메뉴</SidebarSectionLabel>
  <SidebarItem label="홈" icon={<Icon name="home-02" />} selected />
</Lnb>`

export default {
  example,
  imports: ['import { Lnb } from "./components"',
    'import { SidebarSectionLabel } from "./components"',
    'import { SidebarItem } from "./components"',
    'import { Icon } from "./components"'],
  id: 'lnb',
  metadata: { nestable: false },
}
