// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=9915-38423
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/DatePicker/DatePicker.tsx
// component=DatePicker
import figma from 'figma'
const instance = figma.selectedInstance

const size = instance.getEnum('Size', { xs: 'xs', sm: 'sm', md: 'md' })
const type = instance.getEnum('Type', { Range: 'range', Single: 'single' })
const status = instance.getEnum('Status', { Empty: 'empty', 'Empty-Hover': 'empty', Focused: 'empty', Value: 'value', 'Value-Hover': 'value', Error: 'error', 'Error-Focused': 'error', Disabled: 'disabled', 'Read Only': 'readonly' })
const label = instance.getBoolean('Label') ? instance.getString('Label Text') : undefined
const help = instance.getBoolean('Help Text')
const value = type === 'range' ? "['2026-01-01', '2026-01-31']" : "'2026-01-01'"
const picker = figma.code`<DatePicker${type === 'range' ? ' type="range"' : ''} size="${size}"${status !== 'empty' ? ` value={${value}}` : ''}${status === 'error' ? ' error' : ''}${status === 'disabled' ? ' disabled' : ''}${status === 'readonly' ? ' readOnly' : ''} onChange={handleChange} />`
const example = label || help
  ? figma.code`<Field${label ? ` label="${label}"` : ''}${help ? ' supportingText="도움말"' : ''}${status === 'error' ? ' error' : ''}>
  ${picker}
</Field>`
  : picker

export default {
  example,
  imports: ['import { DatePicker } from "./components"',
    'import { Field } from "./components"'],
  id: 'date-picker',
  metadata: { nestable: true },
}
