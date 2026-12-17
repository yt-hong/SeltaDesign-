// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13098-2358
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Card/MediaCard.tsx
// component=MediaCard
import figma from 'figma'
const instance = figma.selectedInstance

function swap(name) {
  const i = instance.getInstanceSwap(name)
  return i && i.type === 'INSTANCE' ? i.executeTemplate().example : undefined
}

const title = instance.getString('Title')
const description = instance.getBoolean('Show Description') ? instance.getString('Description') : undefined
const icon = instance.getBoolean('Show Description Icon') ? swap('Description Icon') : undefined
const variant = instance.getEnum('Style', { Plain: 'plain', Outlined: 'outlined' })
const disabled = instance.getEnum('State', { Default: false, Hover: false, Disabled: true })
const dim = instance.getBoolean('Show Dim')
const coverBadge = instance.getBoolean('Show Cover Badge')
const badge = instance.getBoolean('Show Badge')
const trailing = instance.getBoolean('Show Trailing Icon')
const example = figma.code`<MediaCard title="${title}" cover={coverUrl}${description ? ` description="${description}"` : ''}${icon ? figma.code` descriptionIcon={${icon}}` : ''}${variant === 'plain' ? ' variant="plain"' : ''}${dim ? '' : ' dim={false}'}${coverBadge ? figma.code` coverBadge={<Badge size="sm">뱃지</Badge>}` : ''}${badge ? figma.code` badge={<Badge size="sm">뱃지</Badge>}` : ''}${trailing ? ' trailingIcon' : ''}${disabled ? ' disabled' : ''} onClick={handleOpen} />`

export default {
  example,
  imports: ['import { MediaCard } from "./components"',
    'import { Badge } from "./components"'],
  id: 'media-card',
  metadata: { nestable: true },
}
