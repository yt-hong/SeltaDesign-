// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13402-3079
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Card/TileCard.tsx
// component=TileCard
import figma from 'figma'
const instance = figma.selectedInstance

const title = instance.getString('Title')
const description = instance.getBoolean('Show Description') ? instance.getString('Description') : undefined
const variant = instance.getEnum('Style', { Outlined: 'outlined', Plain: 'plain' })
const layout = instance.getEnum('Layout', { Horizontal: 'horizontal', Vertical: 'vertical' })
const disabled = instance.getEnum('State', { Default: false, Hover: false, Disabled: true })
const trailing = instance.getBoolean('Show Trailing Icon')
const badge = instance.getBoolean('Show Badge')
const sw = instance.getBoolean('Show Switch')
const icon = instance.getSlot('Icon')
const example = figma.code`<TileCard title="${title}"${description ? ` description="${description}"` : ''}${layout === 'vertical' ? ' layout="vertical"' : ''}${variant === 'plain' ? ' variant="plain"' : ''} icon={<>${icon}</>}${badge ? figma.code` badge={<Badge size="sm">뱃지</Badge>}` : ''}${sw ? figma.code` control={<Switch aria-label="${title}" />}` : trailing ? '' : ' trailingIcon={false}'}${disabled ? ' disabled' : ''} href="#" />`

export default {
  example,
  imports: ['import { TileCard } from "./components"',
    'import { Badge } from "./components"',
    'import { Switch } from "./components"'],
  id: 'tile-card',
  metadata: { nestable: true },
}
