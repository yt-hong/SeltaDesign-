// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13466-3385
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Pagination/Pagination.tsx
// component=PageButton
import figma from 'figma'
const instance = figma.selectedInstance

const page = instance.getString('Page')
const state = instance.getEnum('State', { Default: 'default', Hover: 'default', Selected: 'selected', Disabled: 'disabled' })
const example = figma.code`<PageButton page={${page}}${state === 'selected' ? ' selected' : ''}${state === 'disabled' ? ' disabled' : ''} onClick={handleClick} />`

export default {
  example,
  imports: ['import { PageButton } from "./components"'],
  id: 'page-button',
  metadata: { nestable: true },
}
