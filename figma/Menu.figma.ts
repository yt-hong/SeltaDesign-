// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12642-1044
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Select/Menu.tsx
// component=Menu
import figma from 'figma'
const instance = figma.selectedInstance

const items = instance.getSlot('Items')
const search = instance.getBoolean('Show Search')
const actions = instance.getBoolean('Show Actions')
const example = figma.code`<Menu aria-label="메뉴"${search ? figma.code` header={<TextInput size="xs" placeholder="검색" />}` : ''}${actions ? figma.code` footer={<ActionBar size="sm" />}` : ''}>
  ${items}
</Menu>`

export default {
  example,
  imports: ['import { Menu } from "./components"',
    'import { TextInput } from "./components"',
    'import { ActionBar } from "./components"'],
  id: 'menu',
  metadata: { nestable: false },
}
