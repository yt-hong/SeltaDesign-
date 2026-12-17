// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12444-6362
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Input/TextInput.tsx
// component=TextInput
import figma from 'figma'
const instance = figma.selectedInstance

function swap(name) {
  const i = instance.getInstanceSwap(name)
  return i && i.type === 'INSTANCE' ? i.executeTemplate().example : undefined
}

const text = instance.getString('Text')
const size = instance.getEnum('Size', { xs: 'xs', sm: 'sm', md: 'md' })
const state = instance.getEnum('State', { Empty: 'empty', Hover: 'empty', Focused: 'filled', Filled: 'filled', Error: 'error', 'Error-Focused': 'error', Disabled: 'disabled', 'Read Only': 'readonly' })
const leading = instance.getBoolean('Show Leading Icon') ? swap('Leading Icon') : undefined
const clear = instance.getBoolean('Show Trailing Button')
const badge = instance.getBoolean('Show Badge')
const example = figma.code`<TextInput size="${size}"${state === 'empty' ? ` placeholder="${text}"` : ` value="${text}" onChange={handleChange}`}${leading ? figma.code` leadingIcon={${leading}}` : ''}${clear ? ' onClear={handleClear}' : ''}${badge ? figma.code` badge={<Badge size="sm">단위</Badge>}` : ''}${state === 'error' ? ' error' : ''}${state === 'disabled' ? ' disabled' : ''}${state === 'readonly' ? ' readOnly' : ''} />`

export default {
  example,
  imports: ['import { TextInput } from "./components"',
    'import { Badge } from "./components"'],
  id: 'text-input',
  metadata: { nestable: true },
}
