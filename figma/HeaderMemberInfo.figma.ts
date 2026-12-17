// url=https://www.figma.com/design/aSCfuzn4Mg5dubx664H7M1/1.2-디자인-시스템--Working-?node-id=13209-3163
// source=https://github.com/yt-hong/SeltaDesign-/blob/main/src/components/Navigation/Header.tsx
// component=HeaderMemberInfo
import figma from 'figma'
const instance = figma.selectedInstance

const name = instance.getString('Name')
const role = instance.getString('Role')
const example = figma.code`<HeaderMemberInfo name="${name}" role="${role}" />`

export default {
  example,
  imports: ['import { HeaderMemberInfo } from "./components"'],
  id: 'header-member-info',
  metadata: { nestable: true },
}
