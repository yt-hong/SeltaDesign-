// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12140-8338
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Chip/Chip.tsx
// component=Chip
import figma from 'figma'
const instance = figma.selectedInstance

function swap(name) {
  const i = instance.getInstanceSwap(name)
  return i && i.type === 'INSTANCE' ? i.executeTemplate().example : undefined
}

const label = instance.getString('Label')
const size = instance.getEnum('Size', { sm: 'sm', md: 'md' })
const radius = instance.getEnum('Radius', { Round: 'round', Pill: 'pill' })
const selected = instance.getEnum('Selected', { false: false, true: true })
const disabled = instance.getEnum('Disabled', { false: false, true: true })
const variant = instance.getEnum('Variant', { Outlined: 'outlined', Filled: 'filled' })
const leading = instance.getBoolean('Show Leading Icon') ? swap('Leading Icon') : undefined
const title = instance.getBoolean('Show Title') ? instance.getString('Title') : undefined
const remove = instance.getBoolean('Show Remove')
const example = figma.code`<Chip label="${label}" size="${size}"${variant === 'filled' ? ' variant="filled"' : ''}${radius === 'pill' ? ' radius="pill"' : ''}${title ? ` title="${title}"` : ''}${leading ? figma.code` leadingIcon={${leading}}` : ''}${selected ? ' selected' : ''}${disabled ? ' disabled' : ''} onClick={handleToggle}${remove ? ' onRemove={handleRemove}' : ''} />`

export default {
  example,
  imports: ['import { Chip } from "./components"'],
  id: 'chip',
  metadata: { nestable: true },
}
