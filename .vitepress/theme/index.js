// 自定义主题入口。当前直接继承 VitePress 默认主题。
// 以后想换配色、加组件，都在这里扩展。
import DefaultTheme from 'vitepress/theme'
import './custom.css'

export default {
  extends: DefaultTheme
}
