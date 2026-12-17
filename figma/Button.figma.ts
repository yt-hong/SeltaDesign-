// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12328-1925
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Button/Button.tsx
// component=Button
import figma from 'figma'
const instance = figma.selectedInstance

function swap(name) {
  const i = instance.getInstanceSwap(name)
  return i && i.type === 'INSTANCE' ? i.executeTemplate().example : undefined
}

const label = instance.getString('Label')
const variant = instance.getEnum('Variant', { Primary: 'primary', Secondary: 'secondary', Outlined: 'outlined', Text: 'text' })
const size = instance.getEnum('Size', { '2xs': '2xs', xs: 'xs', sm: 'sm', md: 'md', lg: 'lg', xl: 'xl' })
const disabled = instance.getEnum('State', { Default: false, Hover: false, Pressed: false, Disabled: true })
const leading = instance.getBoolean('Show Leading Icon') ? swap('Leading Icon') : undefined
const trailing = instance.getBoolean('Show Trailing Icon') ? swap('Trailing Icon') : undefined
const example = figma.code`<Button variant="${variant}" size="${size}"${leading ? figma.code` leadingIcon={${leading}}` : ''}${trailing ? figma.code` trailingIcon={${trailing}}` : ''}${disabled ? ' disabled' : ''}>${label}</Button>`

export default {
  example,
  imports: ['import { Button } from "./components"'],
  id: 'button',
  metadata: { nestable: true, props: { label, variant, size } },
}
