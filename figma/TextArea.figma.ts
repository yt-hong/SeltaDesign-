// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12505-1503
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Input/TextArea.tsx
// component=TextArea
import figma from 'figma'
const instance = figma.selectedInstance

const text = instance.getString('Text')
const size = instance.getEnum('Size', { md: 'md', lg: 'lg', sm: 'sm', xs: 'xs' })
const state = instance.getEnum('State', { Empty: 'empty', Hover: 'empty', Focused: 'filled', Filled: 'filled', Error: 'error', 'Error-Focused': 'error', Disabled: 'disabled', 'Read Only': 'readonly' })
const count = instance.getBoolean('Show Count')
const resize = instance.getBoolean('Show Resize')
const example = figma.code`<TextArea size="${size}"${state === 'empty' ? ` placeholder="${text}"` : ` defaultValue="${text}"`} maxLength={100}${count ? '' : ' showCount={false}'}${resize ? '' : ' resizable={false}'}${state === 'error' ? ' error' : ''}${state === 'disabled' ? ' disabled' : ''}${state === 'readonly' ? ' readOnly' : ''} />`

export default {
  example,
  imports: ['import { TextArea } from "./components"'],
  id: 'text-area',
  metadata: { nestable: true },
}
