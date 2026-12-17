// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13379-4674
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Card/Card.tsx
// component=CardHeader
import figma from 'figma'
const instance = figma.selectedInstance

const title = instance.getString('Title')
const description = instance.getBoolean('Show Description') ? instance.getString('Description') : undefined
const size = instance.getEnum('Size', { md: 'md', sm: 'sm' })
const separator = instance.getEnum('Show Separator', { false: false, true: true })
const action = instance.getBoolean('Show Action') ? instance.getSlot('Action') : undefined
const badge = instance.getBoolean('Show Badge')
const example = figma.code`<CardHeader title="${title}"${description ? ` description="${description}"` : ''}${size === 'sm' ? ' size="sm"' : ''}${separator ? ' separator' : ''}${badge ? figma.code` badge={<Badge>뱃지</Badge>}` : ''}${action ? figma.code` action={<>${action}</>}` : ''} />`

export default {
  example,
  imports: ['import { CardHeader } from "./components"',
    'import { Badge } from "./components"'],
  id: 'card-header',
  metadata: { nestable: true },
}
