// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13234-2971
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Navigation/Header.tsx
// component=Header
import figma from 'figma'
const instance = figma.selectedInstance

const timer = instance.getBoolean('Show Timer')
const path = instance.getSlot('Path')
let member
const m = instance.findInstance('.Header Member Info v1.2', { traverseInstances: true })
if (m && m.type === 'INSTANCE') member = m.executeTemplate().example
const example = figma.code`<Header
  path={<>${path}</>}
  actions={<>
    <IconButton variant="ghost" size="sm" label="가이드" icon={<Icon name="book-open-01" />} />
    <IconButton variant="ghost" size="sm" label="문의" icon={<Icon name="help-circle" />} />
  </>}${member ? figma.code`
  member={${member}}` : ''}${timer ? figma.code`
  timer={<Badge color="blue">29:58</Badge>}` : ''}
/>`

export default {
  example,
  imports: ['import { Header } from "./components"',
    'import { IconButton } from "./components"',
    'import { Icon } from "./components"',
    'import { Badge } from "./components"'],
  id: 'header',
  metadata: { nestable: false },
}
