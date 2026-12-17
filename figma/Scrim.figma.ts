// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13026-56207
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Modal/Modal.tsx
// component=Scrim
import figma from 'figma'
const instance = figma.selectedInstance

const example = figma.code`<Scrim onClick={handleClose}>{children}</Scrim>`

export default {
  example,
  imports: ['import { Scrim } from "./components"'],
  id: 'scrim',
  metadata: { nestable: true },
}
