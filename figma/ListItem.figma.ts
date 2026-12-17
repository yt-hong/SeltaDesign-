// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13355-2872
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/List/ListItem.tsx
// component=ListItem
import figma from 'figma'
const instance = figma.selectedInstance

function swap(name) {
  const i = instance.getInstanceSwap(name)
  return i && i.type === 'INSTANCE' ? i.executeTemplate().example : undefined
}

const title = instance.getString('Title')
const meta = instance.getBoolean('Show Meta') ? instance.getString('Meta') : undefined
const badge = instance.getBoolean('Show Badge')
const leading = instance.getBoolean('Show Leading Icon') ? swap('Leading Icon') : undefined
const chevron = instance.getBoolean('Show Chevron')
const variant = instance.getEnum('Style', { Filled: 'filled', Outlined: 'outlined', Ghost: 'ghost' })
const selected = instance.getEnum('State', { Default: false, Hover: false, Selected: true })
const separator = instance.getEnum('Show Separator', { true: true, false: false })
const example = figma.code`<ListItem title="${title}"${meta ? ` meta="${meta}"` : ''}${variant !== 'ghost' ? ` variant="${variant}"` : ''}${leading ? figma.code` leadingIcon={${leading}}` : ''}${badge ? figma.code` badge={<Badge size="sm">N</Badge>}` : ''}${chevron ? '' : ' chevron={false}'}${separator ? '' : ' separator={false}'}${selected ? ' selected' : ''} onClick={handleOpen} />`

export default {
  example,
  imports: ['import { ListItem } from "./components"',
    'import { Badge } from "./components"'],
  id: 'list-item',
  metadata: { nestable: true },
}
