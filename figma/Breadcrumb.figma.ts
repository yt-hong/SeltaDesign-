// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13208-2864
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Breadcrumb/Breadcrumb.tsx
// component=Breadcrumb
import figma from 'figma'
const instance = figma.selectedInstance

const depth = instance.getEnum('Depth', { '1': 1, '2': 2, '3': 3, '4': 4, '5': 5 })
const truncated = instance.getEnum('Truncated', { false: false, true: true })
const all = [
  `{ label: '${instance.getString('Item 1')}' }`,
  `{ label: '워크스페이스' }`,
  `{ label: '앱' }`,
  `{ label: '${instance.getString('Item 4')}' }`,
  `{ label: '${instance.getString('Item 5')}' }`,
]
const items = all.slice(0, depth).join(', ')
const example = figma.code`<Breadcrumb items={[${items}]}${truncated ? ' truncated' : ''} />`

export default {
  example,
  imports: ['import { Breadcrumb } from "./components"'],
  id: 'breadcrumb',
  metadata: { nestable: true },
}
