// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=12312-949
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Modal/Modal.tsx
// component=Modal
import figma from 'figma'
const instance = figma.selectedInstance

const type = instance.getEnum('Type', { Left: 'left', Center: 'center' })
const padding = instance.getEnum('Padding', { Default: 'default', None: 'none' })
const heading = instance.getString('Heading')
const body = instance.getBoolean('Show Body') ? instance.getString('Body') : undefined
const showIcon = instance.getBoolean('Show Icon')
const showActions = instance.getBoolean('Show Actions')
const separator = instance.getBoolean('Show Separator')
let title = heading
let supporting
if (type === 'left') {
  const t = instance.findText('Title', { traverseInstances: true })
  if (t && t.type === 'TEXT') title = t.textContent
}
let status
if (type === 'center' && showIcon) {
  const s = instance.findInstance('Status Icon')
  if (s && s.type === 'INSTANCE') status = s.executeTemplate().metadata.props.status
}
let actions
const a = instance.findInstance('Actions', { traverseInstances: true })
if (showActions && a && a.type === 'INSTANCE') actions = a.executeTemplate().example
const content = type === 'left' || instance.getBoolean('Show Extra Content') ? instance.getSlot('Content') : undefined
const example = figma.code`<Modal open={open} onClose={handleClose}${type === 'center' ? ' type="center"' : ''} title="${title}"${body && type === 'center' ? ` body="${body}"` : ''}${status ? ` status="${status}"` : ''}${padding === 'none' ? ' padding="none"' : ''}${separator ? '' : ' separator={false}'}${actions ? figma.code` actions={${actions}}` : ''}>
  ${content}
</Modal>`

export default {
  example,
  imports: ['import { Modal } from "./components"'],
  id: 'modal',
  metadata: { nestable: false },
}
