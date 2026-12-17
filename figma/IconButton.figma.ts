// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12328-2070
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Button/IconButton.tsx
// component=IconButton
import figma from 'figma'
const instance = figma.selectedInstance

function swap(name) {
  const i = instance.getInstanceSwap(name)
  return i && i.type === 'INSTANCE' ? i.executeTemplate().example : undefined
}

const variant = instance.getEnum('Variant', { Outlined: 'outlined', Ghost: 'ghost' })
const size = instance.getEnum('Size', { '2xs': '2xs', xs: 'xs', sm: 'sm', md: 'md', lg: 'lg', xl: 'xl' })
const disabled = instance.getEnum('State', { Default: false, Hover: false, Pressed: false, Disabled: true })
const icon = swap('Icon')
const example = figma.code`<IconButton variant="${variant}" size="${size}" label="버튼 이름"${icon ? figma.code` icon={${icon}}` : ''}${disabled ? ' disabled' : ''} />`

export default {
  example,
  imports: ['import { IconButton } from "./components"'],
  id: 'icon-button',
  metadata: { nestable: true },
}
