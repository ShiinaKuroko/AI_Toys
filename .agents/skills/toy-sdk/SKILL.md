---
name: toy-sdk
description: 接入、扩展或排查 Toy JS SDK 能力（window.toy、用户资料、安全区、云存储、排行、分享等）时使用：先查能力约束，再经 src/sdk 适配层调用并做好降级与隐私保护。
---

# Toy SDK 使用规范（toy-sdk）

## 事实来源

- 平台能力快照：[docs/reference/toy-sdk-abilities.md](../../../docs/reference/toy-sdk-abilities.md)（2026-12-11 版）。调用前查对应方法的参数、返回值、同步/异步、是否需用户手势、频率限制、数据使用限制与支持环境，不要凭记忆猜测。
- 平台文档若与本仓库封装不一致，以平台最新文档为准，并同步更新适配层与文档。
- 当前类型与辅助函数集中在 [src/sdk/index.ts](../../../src/sdk/index.ts)：`ToySDK`、`getToy()`、`normalizeToyError()`、`applySafeArea()` 等。

## 调用规则

1. **唯一入口**：业务模块从 `src/sdk/index.ts` 导入类型与函数，不直接写 `window.toy` 或另建全局声明。
2. **加载与缺失**：`window.toy` 可能不存在；`getToy()` 返回 `undefined` 时展示可读的降级提示并禁用相关功能。
3. **先探测再增强**：调用非通用/仅 App 能力前先 `await toy.isSupport('<ability>')`，不支持则降级；仍要捕获调用异常，不能白屏或抛未处理 Promise。
4. **用户手势**：`getUserProfile` 等涉及授权/敏感数据的调用只放在点击等真实用户手势之后；禁止启动时自动请求、循环重试弹窗或绕过拒绝。
5. **错误归一化**：SDK 错误带 `[ToySDK]` 前缀及 `type`/`code`/`message`；统一用 `normalizeToyError(error)`，按 `type` 给用户可行动文案，不向用户暴露堆栈。常见类型：`user_denied`、`not_logged_in`、`unsupported`、`http_error`，未知类型保留给反馈。
6. **频率与并发**：遵守平台频率限制；交互入口做加载中禁用/去重，避免连点触发多次调用。
7. **容器与安全区**：`getContainerState`/`onContainerChange` 只在支持的容器内使用；`applySafeArea` 写入 `--safe-top/right/bottom/left`，普通浏览器保持 `0px`。若组件卸载或重新挂载，按 SDK 返回的取消函数清理监听。

## 扩展 SDK 适配层

1. 从参考文档抄全接口签名与约束到 `src/sdk/index.ts` 对应的 interface（不要发明返回字段）。
2. 需要多处复用、需要错误归一化或平台兼容处理时，在 `src/sdk/` 内新增/扩展辅助函数；保持该层不依赖业务模块。
3. 在业务模块中调用适配函数；补充加载/不支持/拒绝/失败路径与必要的可访问反馈。
4. 若新增数据收集/持久化/对外分享，先更新 [docs/security-privacy.md](../../../docs/security-privacy.md) 与 [docs/design.md](../../../docs/design.md) 的交互说明；涉及新玩法范围同步产品文档。
5. 运行类型检查、构建与文档校验；真机/容器行为未验证时明确标注。

## 隐私与安全红线

- `toyOpenId` 仅用于当前 Toy 内关联用户；本项目不展示、不 console 打印、不上报、不写本地存储或远端。
- 不索取 SDK 不提供的信息（UID/MID、登录令牌、挑战值），不把头像/昵称传给未声明的第三方。
- 外部返回文本只用 `textContent`/安全 DOM 属性渲染，绝不拼接 `innerHTML`。
- 不在前端打包任何密钥或平台凭据；不引入非平台官方来源的 SDK 脚本。

## 常见坑速查

- `isSupport` 支持只代表当前容器具备该能力，不代表用户已登录或已授权；两类失败仍要分别处理。
- 桌面浏览器中 `getContainerState`、相册、分享、播放器、关闭页面等能力通常不支持，探测失败属正常。
- 每个能力只能在其文档规定的环境/限制内使用；不要用轮询模拟已取消的监听，也不要吞掉错误导致用户无反馈。
