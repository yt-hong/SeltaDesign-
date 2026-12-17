// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12897-2751
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Modal/Modal.tsx
// component=ModalStatusIcon
import figma from 'figma'
const instance = figma.selectedInstance

const status = instance.getEnum('Status', { Info: 'info', Success: 'success', Warning: 'warning', Error: 'error', Loading: 'loading' })
const example = figma.code`<ModalStatusIcon status="${status}" />`

export default {
  example,
  imports: ['import { ModalStatusIcon } from "./components"'],
  id: 'modal-status-icon',
  metadata: { nestable: true, props: { status } },
}
