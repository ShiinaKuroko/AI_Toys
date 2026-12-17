/**
 * Toy JS SDK 的类型声明与适配辅助函数。
 * 业务模块不直接操作 window.toy，统一从本目录导入。
 * 完整能力见 docs/reference/toy-sdk-abilities.md，按需在此扩展接口与方法。
 */

export interface ToyUserProfile {
  avatar: string
  nickname: string
  /** 主站账号等级 0–6；undefined 表示拿不到，按「无法判断」处理 */
  level?: number
  /** 当前 Toy 内的稳定假名标识，仅用于当前 Toy 内关联用户 */
  toyOpenId?: string
}

export interface ToySafeArea {
  top: number
  right: number
  bottom: number
  left: number
}

export interface ToyContainerState {
  deviceType: 'phone' | 'tablet' | 'desktop' | 'unknown'
  safeArea: ToySafeArea
  orientation: 'portrait' | 'landscape'
  immersive: boolean
  changedFields: string[]
}

export interface ToySDK {
  isSupport(ability: string): Promise<boolean>
  getUserProfile(): Promise<ToyUserProfile>
  getContainerState(): Promise<ToyContainerState>
  onContainerChange(listener: (state: ToyContainerState) => void): () => void
}

declare global {
  interface Window {
    toy?: ToySDK
  }
}

/** 获取全局 window.toy；SDK 脚本加载失败时为 undefined。 */
export function getToy(): ToySDK | undefined {
  return window.toy
}

export interface ToyErrorInfo {
  type: string
  code?: number
  message: string
}

/** 归一化 SDK 抛出的错误（SDK 错误带 type / code / message，message 以 [ToySDK] 开头）。 */
export function normalizeToyError(error: unknown): ToyErrorInfo {
  if (typeof error === 'object' && error !== null) {
    const candidate = error as { type?: unknown; code?: unknown; message?: unknown }
    return {
      type: typeof candidate.type === 'string' ? candidate.type : 'unknown',
      code: typeof candidate.code === 'number' ? candidate.code : undefined,
      message: typeof candidate.message === 'string' ? candidate.message : String(error),
    }
  }
  return { type: 'unknown', message: String(error) }
}

/**
 * 把容器返回的安全区写入 CSS 变量（--safe-top / right / bottom / left）。
 * 仅 B站 App 内有效；非 App 环境保持默认 0px 即可。
 */
export function applySafeArea(state: ToyContainerState): void {
  const root = document.documentElement.style
  root.setProperty('--safe-top', `${state.safeArea.top}px`)
  root.setProperty('--safe-right', `${state.safeArea.right}px`)
  root.setProperty('--safe-bottom', `${state.safeArea.bottom}px`)
  root.setProperty('--safe-left', `${state.safeArea.left}px`)
}
