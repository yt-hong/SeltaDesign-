// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13573-10555
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/EmptyState/EmptyState.tsx
// component=EmptyState
import figma from 'figma'
const instance = figma.selectedInstance

function swap(name) {
  const i = instance.getInstanceSwap(name)
  return i && i.type === 'INSTANCE' ? i.executeTemplate().example : undefined
}

const title = instance.getString('Title')
const description = instance.getBoolean('Show Description') ? instance.getString('Description') : undefined
const action = instance.getBoolean('Show Action')
const size = instance.getEnum('Size', { lg: 'lg', sm: 'sm' })
const inverse = instance.getEnum('Inverse', { false: false, true: true })
const icon = swap('Icon')
const example = figma.code`<EmptyState title="${title}"${description ? ` description="${description}"` : ''}${size === 'sm' ? ' size="sm"' : ''}${inverse ? ' inverse' : ''}${icon ? figma.code` icon={${icon}}` : ''}${action ? figma.code` action={<Button size="sm" variant="outlined">새로 만들기</Button>}` : ''} />`

export default {
  example,
  imports: ['import { EmptyState } from "./components"',
    'import { Button } from "./components"'],
  id: 'empty-state',
  metadata: { nestable: true },
}
