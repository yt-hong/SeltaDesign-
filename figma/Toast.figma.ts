// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12797-1506
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Feedback/Toast.tsx
// component=Toast
import figma from 'figma'
const instance = figma.selectedInstance

const message = instance.getString('Message')
const showIcon = instance.getBoolean('Show icon')
const status = instance.getEnum('Status', { Positive: 'positive', Cautionary: 'cautionary', Negative: 'negative', Active: 'active' })
const example = figma.code`<Toast status="${status}" message="${message}"${showIcon ? '' : ' showIcon={false}'} />`

export default {
  example,
  imports: ['import { Toast } from "./components"'],
  id: 'toast',
  metadata: { nestable: true },
}
