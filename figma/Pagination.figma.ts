// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13482-3416
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Pagination/Pagination.tsx
// component=Pagination
import figma from 'figma'
const instance = figma.selectedInstance

const showTotal = instance.getBoolean('Show Total')
const showRows = instance.getBoolean('Show Rows')
const unit = instance.getString('Unit')
const rowsLabel = instance.getBoolean('Show Rows Label') ? instance.getString('Rows Label') : ''
const separator = instance.getEnum('Show Separator', { false: false, true: true })
const example = figma.code`<Pagination current={page} totalCount={totalCount} pageSize={pageSize} onChange={setPage}${showRows ? ' onPageSizeChange={setPageSize}' : ''}${showTotal ? (unit && unit !== '건' ? ` unit="${unit}"` : '') : ' showTotal={false}'}${showRows && rowsLabel !== '페이지당' ? ` rowsLabel="${rowsLabel}"` : ''}${separator ? ' separator' : ''} />`

export default {
  example,
  imports: ['import { Pagination } from "./components"'],
  id: 'pagination',
  metadata: { nestable: true },
}
