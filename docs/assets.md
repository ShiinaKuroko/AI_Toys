# 资产体系

> 角色：资产规则、现有资产包摘要、命名与许可 ｜ 最后核对：2026-12-17

## 核心原则

1. **资产与代码分离**：成品素材统一放 `assets/<bundle>/`，不混在 `src/`、`public/` 或项目根目录；代码只按需引用。
2. **目录和文件名全英文**：目录、文件一律小写 ASCII kebab-case；中文只保留在内容、素材原始标题和角色设定正文里。
3. **每个资产包自描述**：至少包含 `README.md`（来源、说明、许可与使用限制）和 `manifest.json`（机器可读索引）；多个同类素材附表格清单（如 `catalog.csv`）。
4. **引用必须可校验**：包内 Markdown 相对链接、`manifest.json` 与 CSV 中的路径都要指向真实文件；改名/移动必须同步全部引用并重新校验。
5. **过程产物不入库**：抓取脚本、探测 HTML、下载日志、未整理素材属于一次性调研产物，放 `.scratch/`；确认不再需要后直接清理，不塞进 `assets/`。

资产区总规则见 [assets/README.md](../assets/README.md)。

## 现有资产包：ai-girl-catalog（AI 娘图鉴）

| 项目 | 事实 |
| --- | --- |
| 来源 | genderswapai.com 的 AI 拟人化角色档案与画廊（公开静态页面整理），抓取日期 2026-12-17 |
| 内容 | 18 位 AI 拟人化角色；83 张图片；18 份人物设定 Markdown；素材表与结构化清单 |
| 图片构成 | 官方素材 38 张（18 立绘 + 18 三视图 + 2 额外参考）+ 画廊 45 张（23 立绘与变体 + 9 三视图变体 + 10 壁纸 + 3 群像） |
| 规模 | 104 个文件；83 张图片共 52,846,064 字节（约 50.40 MB，按 1024 计），资产包整体约 50.40 MB |
| 校验 | 原始 83/83 张图通过 Pillow `verify()`+`load()`；迁移后逐文件比对 SHA-256 与清单一致；289 个 Markdown 本地链接全部可解析 |
| 入口 | [资产包 README](../assets/ai-girl-catalog/README.md) · [manifest.json](../assets/ai-girl-catalog/manifest.json) · [catalog.csv](../assets/ai-girl-catalog/catalog.csv) |

### 目录结构

```text
assets/ai-girl-catalog/
├── README.md                    # 图鉴总览、角色表、画廊 45 张、许可说明
├── manifest.json                # 机器可读：角色资料、文件尺寸/字节/SHA-256/来源 URL、画廊关联
├── catalog.csv                  # 83 行素材表（UTF-8 带 BOM，可用 Excel 打开）
├── characters/                  # 18 份角色设定 <slug>.md
├── portraits/                   # 18 张官方立绘 <slug>-portrait.webp
├── three-views/                 # 18 张官方三视图 <slug>-turnaround.png
├── extras/                      # 2 张额外参考：deepseek-chibi-turnaround.png、grok-ani-turnaround.png
└── gallery/
    ├── portrait-variants/       # 23 张画廊立绘与变体
    ├── three-view-variants/     # 9 张三视图变体
    ├── wallpapers/              # 10 张角色壁纸（1920×1080）
    └── groups/                  # 3 张群像
```

### 命名与字段约定

- 角色用固定 slug：`deepseek`、`gpt`、`claude`、`grok`、`gemini`、`kimi`、`glm`、`qwen`、`seed`、`minimax`、`llama`、`mistral`、`perplexity`、`wenxin`、`jev`、`doubao`、`hunyuan`、`rwkv`。
- 官方立绘 `portraits/<slug>-portrait.webp`；官方三视图 `three-views/<slug>-turnaround.png`；设定 `characters/<slug>.md`。
- 画廊角色立绘 `gallery/portrait-variants/<slug>-character-portrait.webp`；壁纸 `gallery/wallpapers/<slug>-character-wallpaper.webp`；变体与群像用含义明确的英文 kebab 名（如 `deepseek-maid-turnaround-1.webp`、`small-models-group-photo.webp`）。
- 文件名中的中文素材标题仍保留在 `manifest.json` 的 `title` 等字段与 `README.md` 的表格标题中；仅 `settingsDoc`、`official[].file`、`gallery[].file` 及 CSV 的相对路径使用英文路径。
- `manifest.json` 是机器读取与校验的主来源：包含每个文件尺寸、字节数、SHA-256、来源 URL、作者/许可、画廊编号与关联角色。

## 许可与合规（必读）

- **角色档案页**：18 位中仅 **DeepSeek 娘** 页面明确标注 **CC BY-NC-SA 4.0**（上善无形 原角色、ZipZipPipe 二创）；其余 17 位档案页整理时未见单独许可标注；豆包娘页面署明形象创作者为 **GenderSwapAI**。
- **画廊卡片**：45 张中仅 8 张 DeepSeek 相关卡片明确标注 CC BY-NC-SA 4.0；其余卡片大多附 B站原帖但页面未见开放许可标注；具体卡片署名见资产包 README。
- 模型名称、商标、官方 App 头像及第三方角色形象权利归各自权利方；本地副本仅供个人查阅、学习与研究，**不构成授权**。
- 项目所有者的决定：资产落库保留来源与许可说明，不在仓库内逐项处理许可不明素材；这不等同于可以商用或公开再分发。正式 Toy 若计划使用某张素材上线或传播，仍需先核对其许可与原帖授权。
- 如需下架或替换某素材，按 `.agents/skills/asset-management/SKILL.md` 同步更新 `README.md`、`manifest.json`、`catalog.csv`、角色设定和本文摘要。

## 在代码中使用资产

- 当前 starter 未引用图鉴资产，因此 `pnpm build` 的 `dist/` 不包含这 50.40 MB；这是预期行为，不要在入口无差别导入整个资产库。
- 新模块只引入实际展示所需的图片，例如在模块内 `import portraitUrl from '../../../assets/ai-girl-catalog/portraits/deepseek-portrait.webp'`（或通过集中的资产映射模块转发）；仅 `<img>` 使用的图片会被 Vite 作为静态资源处理并带上相对路径。
- 大图优先选择压缩格式/合理尺寸，按需懒加载；关注 Toy 发布包体积与文件数（零碎小文件多时应合并图集/配置，见 [release.md](release.md)）。
- 若新增资产映射或运行时加载约定，同步更新本文与 [architecture.md](architecture.md)。

## 新增或修改资产包

1. 加载 `.agents/skills/asset-management/SKILL.md`，按其流程执行。
2. 在 `.scratch/` 完成抓取与清洗；确认成品后用英文 kebab-case 命名放入 `assets/<bundle>/`。
3. 生成或更新 README、manifest、表格清单，校验哈希与全部本地链接。
4. 更新 [assets/README.md](../assets/README.md) 的资产包索引与本文章节；若结构/引用方式变化，再同步 [docs/README.md](README.md) 索引说明（通常无需新增文档）。
