// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13226-2945
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Avatar/Avatar.tsx
// component=Avatar
import figma from 'figma'
const instance = figma.selectedInstance

const label = instance.getString('Label')
const size = instance.getEnum('Size', { xs: 'xs', sm: 'sm', md: 'md', lg: 'lg', xl: 'xl', '2xl': '2xl' })
const type = instance.getEnum('Type', { Initial: 'initial', Icon: 'icon', Image: 'image' })
const shape = instance.getEnum('Shape', { Circle: 'circle', Square: 'square' })

// Icon: 기본 아이콘(user-01)은 Avatar가 크기별로 알아서 그려요. 다른 아이콘으로 바꾼 경우에만 icon을 넘겨요.
let iconCode
if (type === 'icon') {
  const icon = instance.getInstanceSwap('Icon')
  if (icon && icon.type === 'INSTANCE' && icon.codeConnectId() !== 'icon-line-user-01') {
    iconCode = icon.executeTemplate().example
  }
}

export default {
  example: figma.code`<Avatar size="${size}" type="${type}" shape="${shape}"${type === 'initial' ? figma.code` label="${label}"` : ''}${type === 'image' ? figma.code` src={imageUrl} alt="이름"` : ''}${iconCode ? figma.code` icon={${iconCode}}` : ''} />`,
  imports: ['import { Avatar } from "./components"'],
  id: 'avatar',
  metadata: { nestable: true, props: { type, shape, label } },
}
