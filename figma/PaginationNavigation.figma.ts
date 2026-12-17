// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13468-3479
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Pagination/Pagination.tsx
// component=PaginationNavigation
import figma from 'figma'
const instance = figma.selectedInstance

const type = instance.getEnum('Type', { Number: 'number', Compact: 'compact' })
const first = instance.getBoolean('Show First')
const last = instance.getBoolean('Show Last')
const example = figma.code`<PaginationNavigation${type === 'compact' ? ' type="compact"' : ''} current={page} totalPages={totalPages} onChange={setPage}${first ? '' : ' showFirst={false}'}${last ? '' : ' showLast={false}'} />`

export default {
  example,
  imports: ['import { PaginationNavigation } from "./components"'],
  id: 'pagination-navigation',
  metadata: { nestable: true },
}
