// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12798-1541
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Feedback/NoticeBanner.tsx
// component=NoticeBanner
import figma from 'figma'
const instance = figma.selectedInstance

const message = instance.getString('Message')
const status = instance.getEnum('Status', { Positive: 'positive', Cautionary: 'cautionary', Negative: 'negative', Active: 'active' })
const example = figma.code`<NoticeBanner status="${status}" message="${message}" />`

export default {
  example,
  imports: ['import { NoticeBanner } from "./components"'],
  id: 'notice-banner',
  metadata: { nestable: true },
}
