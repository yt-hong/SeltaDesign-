// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12435-4438
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/DatePicker/Calendar.tsx
// component=Calendar
import figma from 'figma'
const instance = figma.selectedInstance

const time = instance.getBoolean('Time')
const example = figma.code`<Calendar${time ? ' showTime' : ''} onApply={handleApply} onCancel={handleCancel} />`

export default {
  example,
  imports: ['import { Calendar } from "./components"'],
  id: 'calendar',
  metadata: { nestable: true },
}
