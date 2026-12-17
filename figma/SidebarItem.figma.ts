// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13106-3828
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Navigation/Sidebar.tsx
// component=SidebarItem
import figma from 'figma'
const instance = figma.selectedInstance

function swap(name) {
  const i = instance.getInstanceSwap(name)
  return i && i.type === 'INSTANCE' ? i.executeTemplate().example : undefined
}

const label = instance.getString('Label')
const icon = instance.getBoolean('Show Icon') ? swap('Icon') : undefined
const trailing = instance.getBoolean('Show Trailing') ? swap('Trailing') : undefined
const badge = instance.getBoolean('Show Badge')
const level = instance.getEnum('Level', { '1': 1, '2': 2 })
const state = instance.getEnum('State', { Default: 'default', Hover: 'default', Selected: 'selected', Disabled: 'disabled' })
const example = figma.code`<SidebarItem label="${label}"${level === 2 ? ' level={2}' : ''}${icon && level === 1 ? figma.code` icon={${icon}}` : ''}${trailing ? figma.code` trailing={${trailing}}` : ''}${badge ? figma.code` badge={<Badge size="sm" color="red">N</Badge>}` : ''}${state === 'selected' ? ' selected' : ''}${state === 'disabled' ? ' disabled' : ''} href="#" />`

export default {
  example,
  imports: ['import { SidebarItem } from "./components"',
    'import { Badge } from "./components"'],
  id: 'sidebar-item',
  metadata: { nestable: true },
}
