// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13541-3571
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Avatar/AvatarAction.tsx
// component=AvatarAction
import figma from 'figma'
const instance = figma.selectedInstance

const showAction = instance.getBoolean('Show Action')

// 노출 인스턴스: Avatar(2xl 고정) · Action(Underline Button)
const avatar = instance.findInstance('Avatar')
let avatarProps
if (avatar && avatar.type === 'INSTANCE') {
  const p = avatar.executeTemplate().metadata.props
  if (p) {
    avatarProps = p.type === 'image'
      ? `{ type: "image", shape: "${p.shape}", src: imageUrl }`
      : p.type === 'initial'
        ? `{ type: "initial", shape: "${p.shape}", label: "${p.label}" }`
        : `{ type: "icon", shape: "${p.shape}" }`
  }
}
const action = instance.findInstance('Action')
let actionLabel
if (action && action.type === 'INSTANCE') {
  const p = action.executeTemplate().metadata.props
  if (p) actionLabel = p.label
}

export default {
  example: figma.code`<AvatarAction${avatarProps ? figma.code` avatar={${avatarProps}}` : ''}${showAction ? (actionLabel ? figma.code` actionLabel="${actionLabel}" onAction={handleEdit}` : figma.code` onAction={handleEdit}`) : figma.code` showAction={false}`} />`,
  imports: ['import { AvatarAction } from "./components"'],
  id: 'avatar-action',
  metadata: { nestable: true },
}
