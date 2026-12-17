---
name: asset-management
description: 新增、重命名、移动、替换或删除 assets/ 下的资产包与素材时使用：保持全英文 kebab-case 命名、清单/CSV/文档引用一致、来源许可完整并可校验。
---

# 资产维护（asset-management）

## 何时使用

- 向 `assets/` 新增资产包、给现有包加素材、重命名/移动/替换/删除素材、更新图鉴清单时。
- 先读 [docs/assets.md](../../../docs/assets.md)、[assets/README.md](../../../assets/README.md) 与目标资产包 README/manifest；规则冲突时以 docs 与用户明确决定为准，并同步修正。

## 原则与红线

1. 资产与代码分离：成品只放 `assets/<bundle>/`，不进 `src/`、项目根或 `public/`；运行时不无差别导入整个资产库。
2. 目录和文件名一律小写英文 kebab-case（`README.md`、`manifest.json` 例外）；中文只保留在内容、素材标题、角色名等描述性字段，不出现在任何路径中。
3. 每个资产包至少 `README.md` + `manifest.json`；表格清单如 `catalog.csv` 保留其编码（当前为 UTF-8 带 BOM）。
4. 不修改、不删除原作者、来源 URL、许可字段；许可不明如实记录，不宣称已获授权。
5. 抓取/清洗/分析脚本与原始探测页只放 `.scratch/`，不提交；确认成品后清理临时文件。
6. 大范围重命名、替换或删除已有素材前先向用户确认方案与影响；删除不可逆，先复制新树并校验通过再删旧树。

## 工作流程

1. **规划命名与映射**：为每个旧文件确定唯一新路径（脚本中用显式映射，不靠机器翻译猜文件名）；角色 slug 沿用已有稳定值（如 `deepseek`、`gpt`、`minimax`、`wenxin`、`hunyuan` 等）。
2. **在 `.scratch/` 处理**：下载、校验、清洗、重命名脚本都写这里；先把成品写入目标新树，不直接移动/覆盖原资产。
3. **生成或更新元数据**：
   - `manifest.json`：机器可读主来源；路径类字段（如 `settingsDoc`、`official[].file`、`gallery[].file`）必须为新相对路径；保留尺寸、字节数、SHA-256、来源、作者、许可、关联关系；仅转换路径字段，不改写描述性标题。
   - `catalog.csv`：保留 BOM 与表头/列顺序，把相对路径列改为新路径；其它中文分类/标题字段作为内容保留。
   - `README.md` 与角色设定 Markdown：更新目录树、所有本地相对链接与文件展示名（角色设定用 `../` 相对层级）；重命名相关说明文字，不改写来源/许可。
4. **校验（缺一不可）**：
   - 文件数量与预期一致、旧路径全部有映射、新路径唯一；
   - 图片逐一比较 SHA-256 与 `manifest.json` 原值一致；
   - `manifest.json` 中每个路径存在且为 ASCII；
   - CSV 行数、列数、BOM、每行相对路径存在；
   - Markdown 全部本地相对链接可解析，旧的中文路径/旧文件名不残留；
   - 再用 `pnpm check:docs` 校验资产命名与全仓相对链接。
5. **删除旧树与临时物**：只有全部校验通过后才删除旧目录；不保留探针、原始 HTML、下载脚本到 `assets/` 或 Git。
6. **同步文档**：更新 [assets/README.md](../../../assets/README.md) 的资产包索引与 [docs/assets.md](../../../docs/assets.md) 的规模/结构/命名摘要；结构性或难回退决定写 ADR（见 [docs-maintenance](../docs-maintenance/SKILL.md)）；随后 `pnpm build`（如资产被打包）、`pnpm check:docs`。

## 当前图鉴（ai-girl-catalog）关键事实

- 位置 `assets/ai-girl-catalog/`：104 个文件 = README.md + manifest.json + catalog.csv + 18 份 `characters/<slug>.md` + 83 张图。
- 图片：官方 38 = `portraits/<slug>-portrait.webp`（18）+ `three-views/<slug>-turnaround.png`（18）+ `extras/`（2）；画廊 45 = `gallery/portrait-variants/`（23）+ `gallery/three-view-variants/`（9）+ `gallery/wallpapers/`（10）+ `gallery/groups/`（3）。
- 83 张图原始字节数合计 52,846,064；83/83 原始解码校验与迁移后 SHA-256 比对通过；当前 289 个包内本地链接可解析。
- 许可边界见包 README 与 [docs/assets.md](../../../docs/assets.md)；不要在代码或文档里简化成“全部 CC 授权”。
