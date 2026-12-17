/**
 * starter 模块：展示 Toy SDK 加载状态、能力探测、用户资料读取与安全区适配。
 * DOM 模板位于根目录 index.html 的 #app 内，模块只负责绑定行为与渲染状态。
 */
import {
  applySafeArea,
  getToy,
  normalizeToyError,
  type ToySDK,
  type ToyUserProfile,
} from '../../sdk'
import './starter.css'

const PROBED_ABILITIES = [
  'getUserProfile',
  'getCloudStorage',
  'getRankList',
  'checkInputSafety',
  'getContainerState',
] as const

const ERROR_MESSAGES: Record<string, string> = {
  user_denied: '你已取消授权，可随时再次点击按钮授权。',
  not_logged_in: '当前未登录 B站账号，请登录后重试。',
  unsupported: '当前环境不支持该能力，请在 B站 App 或 Toy 页面内体验。',
}

function $<T extends Element>(root: ParentNode, selector: string): T {
  const element = root.querySelector<T>(selector)
  if (!element) {
    throw new Error(`页面缺少元素：${selector}`)
  }
  return element
}

export function mountStarter(root: HTMLElement): void {
  const sdkBadge = $<HTMLSpanElement>(root, '#sdk-badge')
  const envHint = $<HTMLParagraphElement>(root, '#env-hint')
  const abilityList = $<HTMLUListElement>(root, '#abilities')
  const feedback = $<HTMLParagraphElement>(root, '#feedback')
  const loadProfileButton = $<HTMLButtonElement>(root, '#load-profile')
  const profileBox = $<HTMLDivElement>(root, '#profile')
  const profileAvatar = $<HTMLImageElement>(root, '#profile-avatar')
  const profileNickname = $<HTMLParagraphElement>(root, '#profile-nickname')
  const profileMeta = $<HTMLParagraphElement>(root, '#profile-meta')

  function setBadge(text: string, tone: 'ok' | 'warn'): void {
    sdkBadge.textContent = text
    sdkBadge.dataset.tone = tone
  }

  function renderAbilityPlaceholders(): void {
    abilityList.replaceChildren()
    for (const ability of PROBED_ABILITIES) {
      const item = document.createElement('li')
      item.dataset.ability = ability

      const name = document.createElement('code')
      name.textContent = ability

      const state = document.createElement('span')
      state.className = 'ability-state'
      state.textContent = '探测中…'

      item.append(name, state)
      abilityList.append(item)
    }
  }

  function renderProfile(profile: ToyUserProfile): void {
    profileNickname.textContent = profile.nickname
    profileMeta.textContent = profile.level === undefined ? 'B站等级：未知' : `B站等级：LV${profile.level}`
    profileAvatar.classList.remove('is-broken')
    profileAvatar.onerror = () => profileAvatar.classList.add('is-broken')
    profileAvatar.src = profile.avatar
    profileBox.hidden = false
  }

  async function probeAbilities(toy: ToySDK): Promise<boolean> {
    let profileSupported = false
    for (const ability of PROBED_ABILITIES) {
      const item = abilityList.querySelector<HTMLLIElement>(`li[data-ability="${ability}"]`)
      const state = item?.querySelector<HTMLSpanElement>('.ability-state')
      if (!state) continue
      try {
        const supported = await toy.isSupport(ability)
        state.textContent = supported ? '支持' : '不支持'
        state.dataset.tone = supported ? 'ok' : 'muted'
        if (ability === 'getUserProfile') profileSupported = supported
      } catch {
        state.textContent = '探测失败'
        state.dataset.tone = 'warn'
      }
    }
    return profileSupported
  }

  async function setupSafeArea(toy: ToySDK): Promise<void> {
    try {
      const supported = await toy.isSupport('getContainerState')
      if (!supported) return
      applySafeArea(await toy.getContainerState())
      toy.onContainerChange((state) => applySafeArea(state))
    } catch {
      // 容器能力仅 B站 App 内可用，失败时按 0 安全区处理，不影响普通浏览器布局
    }
  }

  let loadingProfile = false

  async function loadProfile(): Promise<void> {
    const toy = getToy()
    if (!toy || loadingProfile) return
    loadingProfile = true
    loadProfileButton.disabled = true
    loadProfileButton.textContent = '等待授权…'
    feedback.textContent = '已向平台发起请求，请在平台弹窗中确认。'
    try {
      const profile = await toy.getUserProfile()
      renderProfile(profile)
      feedback.textContent = '读取成功。'
    } catch (error) {
      const info = normalizeToyError(error)
      feedback.textContent = ERROR_MESSAGES[info.type] ?? `读取失败（${info.type}）：${info.message}`
    } finally {
      loadingProfile = false
      loadProfileButton.disabled = false
      loadProfileButton.textContent = '读取我的 B站资料'
    }
  }

  async function bootstrap(): Promise<void> {
    renderAbilityPlaceholders()
    const toy = getToy()
    if (!toy) {
      setBadge('SDK 未加载', 'warn')
      envHint.textContent = '未检测到 window.toy：请检查网络能否访问 s1.hdslb.com，或确认 index.html 中已保留 SDK 脚本。'
      for (const state of abilityList.querySelectorAll<HTMLSpanElement>('.ability-state')) {
        state.textContent = '不可用'
        state.dataset.tone = 'warn'
      }
      feedback.textContent = '当前为普通页面预览，Toy SDK 能力不可用。'
      return
    }

    setBadge('SDK 已加载', 'ok')
    envHint.textContent = '以下是当前环境对部分常用能力的实际探测结果。'
    const profileSupported = await probeAbilities(toy)
    if (profileSupported) {
      loadProfileButton.disabled = false
    } else {
      feedback.textContent = '当前环境不支持 getUserProfile，请在 B站 App 或 Toy 页面内体验。'
    }
    await setupSafeArea(toy)
  }

  loadProfileButton.addEventListener('click', () => {
    void loadProfile()
  })

  void bootstrap()
}
