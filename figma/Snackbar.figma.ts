// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12797-1585
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Feedback/Snackbar.tsx
// component=Snackbar
import figma from 'figma'
const instance = figma.selectedInstance

const title = instance.getString('Title')
const description = instance.getBoolean('Show Description') ? instance.getString('Description') : undefined
const countdown = instance.getBoolean('Show Countdown') ? instance.getString('Countdown') : undefined
const showIcon = instance.getBoolean('Show icon')
const status = instance.getEnum('Status', { Positive: 'positive', Cautionary: 'cautionary', Negative: 'negative' })
let action
const a = instance.findInstance('Action')
if (a && a.type === 'INSTANCE') action = a.executeTemplate().example
const example = figma.code`<Snackbar status="${status}" title="${title}"${description ? ` description="${description}"` : ''}${countdown ? ` countdown="${countdown}"` : ''}${showIcon ? '' : ' showIcon={false}'}${action ? figma.code` action={${action}}` : ''} />`

export default {
  example,
  imports: ['import { Snackbar } from "./components"'],
  id: 'snackbar',
  metadata: { nestable: true },
}
