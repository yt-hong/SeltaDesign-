// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13226-2964
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Avatar/AvatarLabel.tsx
// component=AvatarLabel
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')
const description = instance.getString('Description')
const showDescription = instance.getBoolean('Show Description')
const size = instance.getEnum('Size', { sm: 'sm', md: 'md', lg: 'lg' })

// 안쪽 Avatar(노출 인스턴스)의 type · shape · label — Avatar 템플릿의 metadata.props에서 읽어요.
const avatar = instance.findInstance('Avatar')
let avatarProps
if (avatar && avatar.type === 'INSTANCE') {
  const p = avatar.executeTemplate().metadata.props
  if (p) {
    avatarProps = p.type === 'initial'
      ? `{ type: "${p.type}", shape: "${p.shape}", label: "${p.label}" }`
      : `{ type: "${p.type}", shape: "${p.shape}" }`
  }
}

export default {
  example: figma.code`<AvatarLabel size="${size}" label="${label}"${showDescription ? figma.code` description="${description}" showDescription` : ''}${avatarProps ? figma.code` avatar={${avatarProps}}` : ''} />`,
  imports: ['import { AvatarLabel } from "./components"'],
  id: 'avatar-label',
  metadata: { nestable: true },
}
