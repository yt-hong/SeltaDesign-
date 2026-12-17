// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12532-1475
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Input/FileInput.tsx
// component=FileInput
import figma from 'figma'
const instance = figma.selectedInstance

const placeholder = instance.getString('Placeholder')
const size = instance.getEnum('Size', { sm: 'sm', xs: 'xs', md: 'md' })
const content = instance.getEnum('Content', { Empty: 'empty', File: 'file' })
const state = instance.getEnum('State', { Default: 'default', Hover: 'default', Focused: 'default', 'Drag-Over': 'default', Error: 'error', 'Error-Focused': 'error', Disabled: 'disabled' })
const names = content === 'file' ? instance.findConnectedInstances((n) => n.codeConnectId() === 'file-item').map((n) => `{ name: '${n.executeTemplate().metadata.props.name}' }`).join(', ') : ''
const example = figma.code`<FileInput size="${size}" placeholder="${placeholder}"${content === 'file' ? ` files={[${names}]}` : ''} onSelect={handleSelect} onRemove={handleRemove}${state === 'error' ? ' error' : ''}${state === 'disabled' ? ' disabled' : ''} />`

export default {
  example,
  imports: ['import { FileInput } from "./components"'],
  id: 'file-input',
  metadata: { nestable: true },
}
