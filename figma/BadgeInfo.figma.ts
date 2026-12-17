// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12140-8273
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Badge/Badge.tsx
// component=InfoBadge
import figma from 'figma'
const instance = figma.selectedInstance

function swap(name) {
  const i = instance.getInstanceSwap(name)
  return i && i.type === 'INSTANCE' ? i.executeTemplate().example : undefined
}

const text = instance.getString('Text')
const variant = instance.getEnum('Variant', { Filled: 'filled', Outlined: 'outlined' })
const radius = instance.getEnum('Radius', { Pill: 'pill', Round: 'round' })
const color = instance.getEnum('Color', { Gray: 'gray', Blue: 'blue', Green: 'green', Amber: 'amber', Red: 'red', Brand: 'brand', Pink: 'pink', Orange: 'orange', Indigo: 'indigo', Purple: 'purple', Brown: 'brown' })
const size = instance.getEnum('Size', { sm: 'sm', md: 'md' })
const leading = instance.getBoolean('Show Leading Icon') ? swap('Leading Icon') : undefined
const trailing = instance.getBoolean('Show Trailing Icon') ? swap('Trailing Icon') : undefined
const title = instance.getBoolean('Show Title') ? instance.getString('Title') : undefined
const example = figma.code`<InfoBadge color="${color}"${variant === 'outlined' ? ' variant="outlined"' : ''}${radius !== 'round' ? ` radius="${radius}"` : ''}${size === 'sm' ? ' size="sm"' : ''}${title ? ` title="${title}"` : ''}${leading ? figma.code` leadingIcon={${leading}}` : ''}${trailing ? figma.code` trailingIcon={${trailing}}` : ''}>${text}</InfoBadge>`

export default {
  example,
  imports: ['import { InfoBadge } from "./components"'],
  id: 'badge-info',
  metadata: { nestable: true, props: { text, color } },
}
