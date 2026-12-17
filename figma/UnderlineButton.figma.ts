// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13436-3660
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/UnderlineButton/UnderlineButton.tsx
// component=UnderlineButton
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')
const size = instance.getEnum('Size', { xs: 'xs', sm: 'sm', md: 'md' })
// Hover는 CSS 상태라 코드 prop이 없어요. Disabled만 disabled로.
const disabled = instance.getEnum('State', { Default: false, Hover: false, Disabled: true })
const showLeadingIcon = instance.getBoolean('Show Leading Icon')
const external = instance.getBoolean('Show Trailing Icon')

let leadingIconCode
if (showLeadingIcon) {
  const icon = instance.getInstanceSwap('Leading Icon')
  if (icon && icon.type === 'INSTANCE') {
    leadingIconCode = icon.executeTemplate().example
  }
}

export default {
  example: figma.code`<UnderlineButton size="${size}"${leadingIconCode ? figma.code` leadingIcon={${leadingIconCode}}` : ''}${external ? figma.code` href="https://" external` : ''}${disabled ? ' disabled' : ''}>${label}</UnderlineButton>`,
  imports: ['import { UnderlineButton } from "./components"'],
  id: 'underline-button',
  metadata: { nestable: true, props: { label } },
}
