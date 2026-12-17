// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12642-1043
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Select/Menu.tsx
// component=MenuItem
import figma from 'figma'
const instance = figma.selectedInstance

function swap(name) {
  const i = instance.getInstanceSwap(name)
  return i && i.type === 'INSTANCE' ? i.executeTemplate().example : undefined
}

const label = instance.getString('Label')
const description = instance.getBoolean('Show Description') ? instance.getString('Description') : undefined
const leading = instance.getBoolean('Show Leading Icon') ? swap('Leading Icon') : undefined
const selected = instance.getBoolean('Selected')
const disabled = instance.getEnum('State', { Default: false, Hover: false, Disabled: true })
const example = figma.code`<MenuItem label="${label}"${description ? ` description="${description}"` : ''}${leading ? figma.code` leadingIcon={${leading}}` : ''}${selected ? ' selected' : ''}${disabled ? ' disabled' : ''} onClick={handleSelect} />`

export default {
  example,
  imports: ['import { MenuItem } from "./components"'],
  id: 'menu-item',
  metadata: { nestable: true },
}
