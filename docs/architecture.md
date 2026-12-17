# 技术架构

> 角色：技术栈、目录边界、数据流与扩展点 ｜ 最后核对：2026-12-17

## 技术栈（事实）

| 层 | 选择 | 说明 |
| --- | --- | --- |
| 构建 | Vite 8（`^8.4.4`） | `base: './'`、`sourcemap: false`、小于 4KB 资源内联；见 [vite.config.ts](../vite.config.ts) |
| 语言 | TypeScript 7（`^7.0.2`），严格模式 | `strict`、`noUnusedLocals`、`noUnusedParameters`、`noUncheckedIndexedAccess`；见 [tsconfig.json](../tsconfig.json) |
| UI | 原生 DOM + CSS | 当前不引入框架、路由库或状态管理库；页面结构是 [index.html](../index.html) 中的静态骨架 |
| 平台能力 | Toy JS SDK（外链脚本） | [index.html](../index.html) 的 `<head>` 同步加载 `//s1.hdslb.com/bfs/seed/toy/app/sdk/toy-sdk.js`，加载后可用 `window.toy` |
| 包管理 | pnpm 11.28.5 | `packageManager` 字段锁定；依赖与锁文件入库 |
| 校验 | `tsc --noEmit`、`vite build`、`node scripts/check-docs.mjs` | 对应 `pnpm typecheck`、`pnpm build`、`pnpm check:docs` |

## 运行时数据流

```text
index.html（静态 DOM 骨架 + SDK 外链脚本）
  └─ src/main.ts（入口：加载全局样式 → 查找 #app → mountStarter）
       ├─ src/styles/global.css（设计变量、reset、body、.page）
       └─ src/modules/starter/index.ts（业务模块）
            ├─ starter.css（模块私有样式）
            └─ src/sdk/index.ts（ToySDK 类型与适配函数）
                 └─ window.toy（Toy JS SDK）
```

- 启动时 `mountStarter` 在 `#app` 内查询固定 id 的节点，渲染能力占位列表，读取 `window.toy`，逐个调用 `isSupport` 更新状态。
- 用户点击“读取我的 B站资料”后，模块调用 `toy.getUserProfile()`，成功后仅把头像、昵称、等级写入 DOM；失败时归一化错误并显示对应文案。
- 若容器支持 `getContainerState`，模块读取初始安全区并通过 `onContainerChange` 持续更新 CSS 变量；不支持则保持默认 `0px`。

## 目录与职责边界

```text
.
├── index.html                  # HTML 入口：SDK 脚本 + 当前页面静态 DOM 骨架
├── src/
│   ├── main.ts                 # 唯一启动入口：全局样式 + 挂载当前入口模块
│   ├── sdk/                    # Toy SDK 适配层：类型、错误归一化、安全区写入
│   ├── modules/
│   │   └── starter/            # 业务模块：index.ts 入口 + 私有 CSS
│   ├── styles/global.css       # 全局 token、reset、基础布局
│   └── vite-env.d.ts           # Vite 客户端类型引用
├── assets/                     # 成品资产库（与代码分离；见 docs/assets.md）
│   ├── README.md               # 资产区规则与索引
│   └── ai-girl-catalog/        # AI 娘图鉴资产包
├── docs/                       # 唯一知识库（平铺文档 + decisions/ + reference/）
├── .agents/skills/             # 项目级 Skill（随 Git 共享，约束开发流程）
├── scripts/check-docs.mjs      # 知识库门禁：索引覆盖与相对链接校验
├── .scratch/                   # 忽略内容的临时区（仅 .gitignore 入库）
├── dist/                       # 构建产物（忽略，不进 Git）
├── node_modules/               # 依赖（忽略，不进 Git）
└── 配置文件                    # package.json / tsconfig.json / vite.config.ts / .nvmrc 等
```

### 依赖方向规则

1. `main.ts` 只负责全局样式和选择挂载哪个模块；业务逻辑不写在入口文件。
2. 业务模块只从 `src/sdk/index.ts` 使用平台能力，**不直接访问 `window.toy`**；SDK 层不引用任何业务模块。
3. 模块之间不互相深入对方目录；需要复用时提取到 `src/modules/` 之外的公共层或通过模块公开入口导出，并在本文记录边界。
4. 资产不放在 `src/`；业务代码不遍历或整体加载整个资产库，只按需引用当前功能真正需要的文件。
5. 文档、Skill、脚本各司其职：规则细节只在归属文档展开，AGENTS.md 只做路由与红线。

## Toy SDK 适配层

- 当前接口与辅助函数全部在 [src/sdk/index.ts](../src/sdk/index.ts)：`ToyUserProfile`、`ToySafeArea`、`ToyContainerState`、`ToySDK`、`getToy()`、`normalizeToyError()`、`applySafeArea()`。
- `window.toy` 在全局类型中声明为可选，页面必须在缺失时给出降级提示。
- 扩展新能力时：对照 [SDK 能力清单](reference/toy-sdk-abilities.md) 确认参数、返回结构、是否需用户手势、频率限制与支持环境；在 `ToySDK` 补类型；需要多个模块复用或需要容错时在 `src/sdk/` 增加适配函数并遵循 `.agents/skills/toy-sdk/SKILL.md`。
- 仅 App 可用的能力必须先探测或捕获不支持错误，不能在普通浏览器页面对用户抛出未处理异常。

## 样式体系

- `src/styles/global.css`：浅/深色 CSS 变量、安全区变量默认值、盒模型与 body 背景、`.page` 宽度约束。
- `src/modules/starter/starter.css`：starter 私有组件样式，由模块入口导入；其他模块同理维护自己的 CSS。
- 样式命名使用小写 kebab-case；优先复用全局变量；避免全局标签选择器污染多个模块（新增模块时优先类选择器）。

## 构建与制品

- `pnpm build` 先执行 `tsc --noEmit`，再运行 `vite build`，输出到 `dist/`。
- `dist/` 只包含静态产物：`index.html`、带内容哈希的 CSS/JS 等；`index.html` 中资源引用为相对 `./assets/...`，SDK 仍为平台外链脚本。
- 不生成 `.map`；不需要打包源码、`node_modules`、`assets/` 中未被代码引用的文件、`.scratch/`。
- 当前没有路由、状态持久化或后端接口；若未来引入，前端路由用 hash 模式，持久化优先走 SDK 能力并先更新安全与隐私文档。

## 架构演进触发条件

出现以下情况时先写 ADR 再改动：引入 UI 框架/路由/状态库；新增构建插件或后端服务；把 `src/sdk/` 拆成多个子模块；模块间需要共享状态；调整资产进入产物的策略；改变文档/Skill 目录约定。
