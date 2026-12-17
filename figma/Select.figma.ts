// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12641-1008
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Select/Select.tsx
// component=Select
import figma from 'figma'
const instance = figma.selectedInstance

function swap(name) {
  const i = instance.getInstanceSwap(name)
  return i && i.type === 'INSTANCE' ? i.executeTemplate().example : undefined
}

const text = instance.getString('Text')
const variant = instance.getEnum('Variant', { Outlined: 'outlined', Ghost: 'ghost' })
const size = instance.getEnum('Size', { xs: 'xs', sm: 'sm', md: 'md' })
const state = instance.getEnum('State', { Empty: 'empty', Hover: 'empty', Focused: 'filled', Filled: 'filled', Error: 'error', 'Error-Focused': 'error', Disabled: 'disabled', 'Read Only': 'readonly' })
const leading = instance.getBoolean('Show Leading Icon') ? swap('Leading Icon') : undefined
const count = instance.getBoolean('Show Count')
const example = figma.code`<Select size="${size}"${variant === 'ghost' ? ' variant="ghost"' : ''} options={options}${state === 'empty' ? ` placeholder="${text}"` : ' value={value} onChange={setValue}'}${leading ? figma.code` leadingIcon={${leading}}` : ''}${count ? ' count={2}' : ''}${state === 'error' ? ' error' : ''}${state === 'disabled' ? ' disabled' : ''}${state === 'readonly' ? ' readOnly' : ''} />`

export default {
  example,
  imports: ['import { Select } from "./components"'],
  id: 'select',
  metadata: { nestable: true },
}
