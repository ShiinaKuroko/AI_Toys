import './styles/global.css'
import { mountStarter } from './modules/starter'

const root = document.querySelector<HTMLElement>('#app')
if (!root) {
  throw new Error('页面缺少应用挂载点：#app')
}

mountStarter(root)
