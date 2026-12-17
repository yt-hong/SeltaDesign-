// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12532-1362
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Input/FileItem.tsx
// component=FileItem
import figma from 'figma'
const instance = figma.selectedInstance

const name = instance.getString('File Name')
const remove = instance.getBoolean('Show Remove')
const state = instance.getEnum('State', { Default: 'default', Uploading: 'uploading', Error: 'error', Disabled: 'disabled' })
const example = figma.code`<FileItem name="${name}"${state !== 'default' ? ` state="${state}"` : ''}${remove ? ' onRemove={handleRemove}' : ''} />`

export default {
  example,
  imports: ['import { FileItem } from "./components"'],
  id: 'file-item',
  metadata: { nestable: true, props: { name } },
}
