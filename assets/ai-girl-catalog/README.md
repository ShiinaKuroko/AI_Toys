# AI 娘图鉴 · genderswapai.com 角色资产本地整理

> **18 位 AI 拟人化角色** 的立绘、三视图、人物设定与画廊图片，全部整理到本地。
> 抓取日期：2026-12-17 ｜ 来源：[genderswapai.com · AI 拟人化角色](<https://genderswapai.com/zh-CN/ai-gijinka>) ｜ 画廊：[AI 娘画廊（45 张）](<https://genderswapai.com/zh-CN/ai-gijinka/gallery>)

## 一眼看懂

- **角色：18 位**。首页文案写“16 位 AI”，但通过 sitemap 与角色页“其他角色”链接还找到 **混元娘（hunyuan）** 和 **RWKV 娘（rwkv）** 两个独立角色档案页，均已收录。
- **图片：83 张** = 官方角色素材 38 张（18 张立绘 + 18 张三视图 + 2 张额外参考）+ 站点画廊 45 张（立绘与变体 23、三视图变体 9、壁纸 10、群像 3）。
- **校验：83/83 通过**，用 Pillow 对每个文件执行 verify() 校验结构并 load() 完整解码，0 个损坏；尺寸、大小、SHA-256 见 [manifest.json](manifest.json)。
- **人物设定：18 份**，每份包含简介、外貌特征、别称、对应 AI、形象创作者、许可、本地图片链接、来源 URL。
- **总体积：50.40 MB**（52,846,064 字节）。

## 目录结构

~~~text
assets/ai-girl-catalog/
├── README.md                 本索引
├── characters/               18 份人物设定 Markdown（文件名：{slug}.md）
├── portraits/                18 张官方下载版立绘（WebP，透明/不透明视角色而定）
├── three-views/              18 张官方下载版三视图（PNG，均为 1536×1024）
├── extras/                   2 张：deepseek-chibi-turnaround.png、grok-ani-turnaround.png
├── gallery/
│   ├── portrait-variants/    23 张（画廊展示版 WebP）
│   ├── three-view-variants/  9 张
│   ├── wallpapers/           10 张（10 位角色，1920×1080）
│   └── groups/               3 张
├── catalog.csv               83 行素材表（UTF-8 带 BOM，可直接用 Excel 打开）
└── manifest.json             结构化清单（尺寸、字节、SHA-256、来源 URL、作者、许可）
~~~

## 角色总表（18 位）

| # | 角色 | 定位 | 对应 AI | 形象创作者 | 官方立绘 | 官方三视图 | 画廊图片 | 人物设定 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | DeepSeek 娘 | 蓝发鲸鱼娘 | DeepSeek／深度求索 | 上善无形（原角色）、ZipZipPipe（二创） | [WEBP 900×1600](<portraits/deepseek-portrait.webp>) | [PNG 1536×1024](<three-views/deepseek-turnaround.png>) | 8 张 | [人物设定](<characters/deepseek.md>) |
| 2 | GPT 娘 | 白发龙娘 | GPT／OpenAI | ZipZipPipe（立绘局部修图） | [WEBP 893×1600](<portraits/gpt-portrait.webp>) | [PNG 1536×1024](<three-views/gpt-turnaround.png>) | 7 张 | [人物设定](<characters/gpt.md>) |
| 3 | Claude 娘 | 橙发与花朵发饰 | Claude／Anthropic | ZipZipPipe | [WEBP 893×1600](<portraits/claude-portrait.webp>) | [PNG 1536×1024](<three-views/claude-turnaround.png>) | 2 张 | [人物设定](<characters/claude.md>) |
| 4 | Grok 娘 | 金发与黑色礼服 | Grok／xAI | ZipZipPipe | [WEBP 893×1600](<portraits/grok-portrait.webp>) | [PNG 1536×1024](<three-views/grok-turnaround.png>) | 2 张 | [人物设定](<characters/grok.md>) |
| 5 | Gemini 娘 | 异色瞳与蓝紫猫耳 | Gemini／Google | ZipZipPipe | [WEBP 893×1600](<portraits/gemini-portrait.webp>) | [PNG 1536×1024](<three-views/gemini-turnaround.png>) | 1 张 | [人物设定](<characters/gemini.md>) |
| 6 | Kimi 娘 | 银紫长发与非对称女仆装 | Kimi／月之暗面 | ZipZipPipe | [WEBP 900×1600](<portraits/kimi-portrait.webp>) | [PNG 1536×1024](<three-views/kimi-turnaround.png>) | 3 张 | [人物设定](<characters/kimi.md>) |
| 7 | GLM 娘 | 黑发狐耳与女仆装 | GLM／智谱 | ZipZipPipe | [WEBP 900×1600](<portraits/glm-portrait.webp>) | [PNG 1536×1024](<three-views/glm-turnaround.png>) | 3 张 | [人物设定](<characters/glm.md>) |
| 8 | Qwen 娘 | 圆形发饰与蓝紫衣裙 | Qwen／阿里巴巴 | ZipZipPipe | [WEBP 893×1600](<portraits/qwen-portrait.webp>) | [PNG 1536×1024](<three-views/qwen-turnaround.png>) | 3 张 | [人物设定](<characters/qwen.md>) |
| 9 | Seed 娘 | 紫蓝单马尾与豆包挂件 | Seed／字节跳动 | ZipZipPipe | [WEBP 893×1600](<portraits/seed-portrait.webp>) | [PNG 1536×1024](<three-views/seed-turnaround.png>) | 2 张 | [人物设定](<characters/seed.md>) |
| 10 | MiniMax 娘 | 粉色贝雷帽与场记板 | MiniMax | ZipZipPipe | [WEBP 893×1600](<portraits/minimax-portrait.webp>) | [PNG 1536×1024](<three-views/minimax-turnaround.png>) | 3 张 | [人物设定](<characters/minimax.md>) |
| 11 | Llama 娘 | 白色猫耳与宽松外套 | Llama／Meta | ZipZipPipe | [WEBP 893×1600](<portraits/llama-portrait.webp>) | [PNG 1536×1024](<three-views/llama-turnaround.png>) | 1 张 | [人物设定](<characters/llama.md>) |
| 12 | Mistral 娘 | 戴红帽的金发法师 | Mistral／Mistral AI | ZipZipPipe | [WEBP 893×1600](<portraits/mistral-portrait.webp>) | [PNG 1536×1024](<three-views/mistral-turnaround.png>) | 2 张 | [人物设定](<characters/mistral.md>) |
| 13 | Perplexity 娘 | 绿衣法师与星形法杖 | Perplexity | ZipZipPipe | [WEBP 893×1600](<portraits/perplexity-portrait.webp>) | [PNG 1536×1024](<three-views/perplexity-turnaround.png>) | 2 张 | [人物设定](<characters/perplexity.md>) |
| 14 | 文心娘 | 蓝色方块发夹与中式衣裙 | 文心一言／百度 | ZipZipPipe | [WEBP 893×1600](<portraits/wenxin-portrait.webp>) | [PNG 1536×1024](<three-views/wenxin-turnaround.png>) | 3 张 | [人物设定](<characters/wenxin.md>) |
| 15 | JEV 娘 | 手持天平的裁判者 | JEV（角色档案页未列开发商） | ZipZipPipe | [WEBP 900×1600](<portraits/jev-portrait.webp>) | [PNG 1536×1024](<three-views/jev-turnaround.png>) | 1 张 | [人物设定](<characters/jev.md>) |
| 16 | 豆包娘 | 深棕侧分短发、外露单耳与红围巾的 3D 形象 | 豆包 AI 助手／字节跳动 | GenderSwapAI（全身补全与三视图制作；官方头像权利归原权利方） | [WEBP 1024×1536](<portraits/doubao-portrait.webp>) | [PNG 1536×1024](<three-views/doubao-turnaround.png>) | 1 张 | [人物设定](<characters/doubao.md>) |
| 17 | 混元娘 | 算盘与中式长裙 | 混元／腾讯 | ZipZipPipe | [WEBP 900×1600](<portraits/hunyuan-portrait.webp>) | [PNG 1536×1024](<three-views/hunyuan-turnaround.png>) | 1 张 | [人物设定](<characters/hunyuan.md>) |
| 18 | RWKV 娘 | 王冠与紫色羽翼 | RWKV／元始智能 | ZipZipPipe | [WEBP 900×1600](<portraits/rwkv-portrait.webp>) | [PNG 1536×1024](<three-views/rwkv-turnaround.png>) | 3 张 | [人物设定](<characters/rwkv.md>) |

说明：站点画廊里 **豆包娘没有 2D 角色立绘**——她的图片是「红围巾 3D 全身立绘（本站补全）」与 3D 三视图；官方画廊其余 17 位是 2D 立绘（含混元娘、RWKV 娘，不含豆包娘 2D）。

### 额外参考（extras，2 张）

- [deepseek-chibi-turnaround.png](<extras/deepseek-chibi-turnaround.png>) — DeepSeek 娘；1448×1086 PNG；官方 Q 版三视图参考图
- [grok-ani-turnaround.png](<extras/grok-ani-turnaround.png>) — Grok 娘；1536×1024 PNG；Ani 三视图参考图（AI 重绘参考，非官方原画）

## 画廊全部图片（45 张）

以下均为 [官方画廊中文页](<https://genderswapai.com/zh-CN/ai-gijinka/gallery>) 卡片的最高尺寸展示版（WebP）；“原帖”链接取自卡片自带链接，“许可”仅在卡片明确给出 CC 链接时标注。

### 立绘与变体（23 张）

| 画廊# | 标题 | 作者/署名 | 尺寸 | 文件 | 原帖 | 许可 |
| --- | --- | --- | --- | --- | --- | --- |
| #1 | [MiniMax 娘 · 角色立绘](<gallery/portrait-variants/minimax-character-portrait.webp>) | ZipZipPipe | 893×1600 | [打开](<gallery/portrait-variants/minimax-character-portrait.webp>) | [原帖](https://www.bilibili.com/opus/1236803362705375305) | — |
| #2 | [RWKV 娘 · 角色立绘](<gallery/portrait-variants/rwkv-character-portrait.webp>) | ZipZipPipe | 900×1600 | [打开](<gallery/portrait-variants/rwkv-character-portrait.webp>) | [原帖](https://www.bilibili.com/opus/1236803362705375305) | — |
| #3 | [DeepSeek 娘 · 角色立绘](<gallery/portrait-variants/deepseek-character-portrait.webp>) | 上善无形 原角色 · ZipZipPipe 二创 CC BY-NC-SA 4.0 | 900×1600 | [打开](<gallery/portrait-variants/deepseek-character-portrait.webp>) | [原帖](https://www.bilibili.com/opus/1233069202138464289) | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) |
| #4 | [Qwen 娘 · 角色立绘](<gallery/portrait-variants/qwen-character-portrait.webp>) | ZipZipPipe | 893×1600 | [打开](<gallery/portrait-variants/qwen-character-portrait.webp>) | [原帖](https://www.bilibili.com/opus/1233069202138464289) | — |
| #5 | [Llama 娘 · 角色立绘](<gallery/portrait-variants/llama-character-portrait.webp>) | ZipZipPipe | 893×1600 | [打开](<gallery/portrait-variants/llama-character-portrait.webp>) | [原帖](https://www.bilibili.com/opus/1236803362705375305) | — |
| #6 | [Seed 娘 · 角色立绘](<gallery/portrait-variants/seed-character-portrait.webp>) | ZipZipPipe | 893×1600 | [打开](<gallery/portrait-variants/seed-character-portrait.webp>) | [原帖](https://www.bilibili.com/opus/1236803362705375305) | — |
| #7 | [Grok 娘 · 角色立绘](<gallery/portrait-variants/grok-character-portrait.webp>) | ZipZipPipe | 893×1600 | [打开](<gallery/portrait-variants/grok-character-portrait.webp>) | [原帖](https://www.bilibili.com/opus/1233069202138464289) | — |
| #8 | [Kimi 娘 · 角色立绘](<gallery/portrait-variants/kimi-character-portrait.webp>) | ZipZipPipe | 900×1600 | [打开](<gallery/portrait-variants/kimi-character-portrait.webp>) | [原帖](https://www.bilibili.com/opus/1233069202138464289) | — |
| #9 | [GPT 娘 · 角色立绘（局部修图）](<gallery/portrait-variants/gpt-character-portrait-retouched.webp>) | ZipZipPipe | 893×1600 | [打开](<gallery/portrait-variants/gpt-character-portrait-retouched.webp>) | [原帖](https://www.bilibili.com/opus/1233069202138464289) | — |
| #10 | [Perplexity 娘 · 角色立绘](<gallery/portrait-variants/perplexity-character-portrait.webp>) | ZipZipPipe | 893×1600 | [打开](<gallery/portrait-variants/perplexity-character-portrait.webp>) | [原帖](https://www.bilibili.com/opus/1236803362705375305) | — |
| #11 | [Gemini 娘 · 角色立绘](<gallery/portrait-variants/gemini-character-portrait.webp>) | ZipZipPipe | 893×1600 | [打开](<gallery/portrait-variants/gemini-character-portrait.webp>) | [原帖](https://www.bilibili.com/opus/1233069202138464289) | — |
| #12 | [Claude 娘 · 角色立绘](<gallery/portrait-variants/claude-character-portrait.webp>) | ZipZipPipe | 893×1600 | [打开](<gallery/portrait-variants/claude-character-portrait.webp>) | [原帖](https://www.bilibili.com/opus/1233069202138464289) | — |
| #13 | [Mistral 娘 · 角色立绘](<gallery/portrait-variants/mistral-character-portrait.webp>) | ZipZipPipe | 893×1600 | [打开](<gallery/portrait-variants/mistral-character-portrait.webp>) | [原帖](https://www.bilibili.com/opus/1236803362705375305) | — |
| #14 | [GLM 娘 · 角色立绘](<gallery/portrait-variants/glm-character-portrait.webp>) | ZipZipPipe | 900×1600 | [打开](<gallery/portrait-variants/glm-character-portrait.webp>) | [原帖](https://www.bilibili.com/opus/1233069202138464289) | — |
| #15 | [文心娘 · 角色立绘](<gallery/portrait-variants/wenxin-character-portrait.webp>) | ZipZipPipe | 893×1600 | [打开](<gallery/portrait-variants/wenxin-character-portrait.webp>) | [原帖](https://www.bilibili.com/opus/1236803362705375305) | — |
| #16 | [JEV 娘 · 角色立绘](<gallery/portrait-variants/jev-character-portrait.webp>) | ZipZipPipe | 900×1600 | [打开](<gallery/portrait-variants/jev-character-portrait.webp>) | [原帖](https://www.bilibili.com/opus/1253808555541135367) | — |
| #17 | [混元娘 · 角色立绘](<gallery/portrait-variants/hunyuan-character-portrait.webp>) | ZipZipPipe | 900×1600 | [打开](<gallery/portrait-variants/hunyuan-character-portrait.webp>) | [原帖](https://www.bilibili.com/opus/1242184338245681157) | — |
| #18 | [Image 2 黑龙娘](<gallery/portrait-variants/image-2-black-dragon-girl.webp>) | ZipZipPipe | 893×1600 | [打开](<gallery/portrait-variants/image-2-black-dragon-girl.webp>) | [原帖](https://www.bilibili.com/opus/1236803362705375305) | — |
| #19 | [DeepSeek · 小肥鱼 V4F](<gallery/portrait-variants/deepseek-little-fat-fish-v4f.webp>) | 上善无形 原角色 · ZipZipPipe 二创 CC BY-NC-SA 4.0 | 893×1600 | [打开](<gallery/portrait-variants/deepseek-little-fat-fish-v4f.webp>) | [原帖](https://www.bilibili.com/opus/1236803362705375305) | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) |
| #29 | [GPT-6 Astra · 服装差分](<gallery/portrait-variants/gpt-6-astra-outfit-variant.webp>) | ZipZipPipe | 900×1600 | [打开](<gallery/portrait-variants/gpt-6-astra-outfit-variant.webp>) | [原帖](https://www.bilibili.com/opus/1244428286878023718) | — |
| #30 | [DeepSeek V4F · 视觉版本](<gallery/portrait-variants/deepseek-v4f-visual-version.webp>) | 上善无形 原角色 · ZipZipPipe 二创 CC BY-NC-SA 4.0 | 893×1600 | [打开](<gallery/portrait-variants/deepseek-v4f-visual-version.webp>) | [原帖](https://www.bilibili.com/opus/1238966548739129366) | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) |
| #31 | [DeepSeek Harness · 定稿](<gallery/portrait-variants/deepseek-harness-final.webp>) | 上善无形 原角色 · ZipZipPipe 二创 CC BY-NC-SA 4.0 | 900×1600 | [打开](<gallery/portrait-variants/deepseek-harness-final.webp>) | [原帖](https://www.bilibili.com/opus/1236362986801594377) | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) |
| #45 | [豆包娘 · 红围巾 3D 全身立绘（本站补全）](<gallery/portrait-variants/doubao-red-scarf-3d-full-body.webp>) | GenderSwapAI | 1024×1536 | [打开](<gallery/portrait-variants/doubao-red-scarf-3d-full-body.webp>) | — | — |

### 三视图变体（9 张）

| 画廊# | 标题 | 作者/署名 | 尺寸 | 文件 | 原帖 | 许可 |
| --- | --- | --- | --- | --- | --- | --- |
| #20 | [DeepSeek · 女仆装三视图（一）](<gallery/three-view-variants/deepseek-maid-turnaround-1.webp>) | 上善无形 原角色 · ZipZipPipe 二创 CC BY-NC-SA 4.0 | 1920×1080 | [打开](<gallery/three-view-variants/deepseek-maid-turnaround-1.webp>) | [原帖](https://www.bilibili.com/opus/1238267551429951496) | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) |
| #21 | [DeepSeek · 宫廷侍女装三视图](<gallery/three-view-variants/deepseek-court-maid-turnaround.webp>) | 上善无形 原角色 · ZipZipPipe 二创 CC BY-NC-SA 4.0 | 1920×1080 | [打开](<gallery/three-view-variants/deepseek-court-maid-turnaround.webp>) | [原帖](https://www.bilibili.com/opus/1238267551429951496) | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) |
| #22 | [DeepSeek · 女仆装三视图（二）](<gallery/three-view-variants/deepseek-maid-turnaround-2.webp>) | 上善无形 原角色 · ZipZipPipe 二创 CC BY-NC-SA 4.0 | 1920×1080 | [打开](<gallery/three-view-variants/deepseek-maid-turnaround-2.webp>) | [原帖](https://www.bilibili.com/opus/1238267551429951496) | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) |
| #23 | [GLM · 三视图](<gallery/three-view-variants/glm-alternate-turnaround.webp>) | ZipZipPipe | 1920×1080 | [打开](<gallery/three-view-variants/glm-alternate-turnaround.webp>) | [原帖](https://www.bilibili.com/opus/1238267551429951496) | — |
| #24 | [Kimi · 非对称服装三视图](<gallery/three-view-variants/kimi-asymmetric-outfit-turnaround.webp>) | ZipZipPipe | 1920×1080 | [打开](<gallery/three-view-variants/kimi-asymmetric-outfit-turnaround.webp>) | [原帖](https://www.bilibili.com/opus/1238267551429951496) | — |
| #25 | [Qwen · 新版配色三视图](<gallery/three-view-variants/qwen-new-palette-turnaround.webp>) | ZipZipPipe | 1920×1081 | [打开](<gallery/three-view-variants/qwen-new-palette-turnaround.webp>) | [原帖](https://www.bilibili.com/opus/1238267551429951496) | — |
| #26 | [GPT · 龙娘三视图](<gallery/three-view-variants/gpt-dragon-girl-turnaround.webp>) | ZipZipPipe | 1920×1080 | [打开](<gallery/three-view-variants/gpt-dragon-girl-turnaround.webp>) | [原帖](https://www.bilibili.com/opus/1238613841710940181) | — |
| #27 | [Image 2 · 黑龙娘三视图](<gallery/three-view-variants/image-2-black-dragon-girl-turnaround.webp>) | ZipZipPipe | 1920×1080 | [打开](<gallery/three-view-variants/image-2-black-dragon-girl-turnaround.webp>) | [原帖](https://www.bilibili.com/opus/1238613841710940181) | — |
| #28 | [Codex · 龙娘三视图（群友设计）](<gallery/three-view-variants/codex-dragon-girl-turnaround-community-design.webp>) | ZipZipPipe | 1920×1080 | [打开](<gallery/three-view-variants/codex-dragon-girl-turnaround-community-design.webp>) | [原帖](https://www.bilibili.com/opus/1238613841710940181) | — |

### 壁纸（10 张）

| 画廊# | 标题 | 作者/署名 | 尺寸 | 文件 | 原帖 | 许可 |
| --- | --- | --- | --- | --- | --- | --- |
| #35 | [DeepSeek 娘 · 角色壁纸](<gallery/wallpapers/deepseek-character-wallpaper.webp>) | 上善无形 原角色 · ZipZipPipe 二创 CC BY-NC-SA 4.0 | 1920×1080 | [打开](<gallery/wallpapers/deepseek-character-wallpaper.webp>) | [原帖](https://www.bilibili.com/opus/1238515173432492049) | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) |
| #36 | [GPT 娘 · 角色壁纸](<gallery/wallpapers/gpt-character-wallpaper.webp>) | ZipZipPipe | 1920×1080 | [打开](<gallery/wallpapers/gpt-character-wallpaper.webp>) | [原帖](https://www.bilibili.com/opus/1238293905347182642) | — |
| #37 | [Kimi 娘 · 角色壁纸](<gallery/wallpapers/kimi-character-wallpaper.webp>) | ZipZipPipe | 1920×1080 | [打开](<gallery/wallpapers/kimi-character-wallpaper.webp>) | [原帖](https://www.bilibili.com/opus/1238972892433088535) | — |
| #38 | [GLM 娘 · 角色壁纸](<gallery/wallpapers/glm-character-wallpaper.webp>) | ZipZipPipe | 1920×1080 | [打开](<gallery/wallpapers/glm-character-wallpaper.webp>) | [原帖](https://www.bilibili.com/opus/1239259160558698497) | — |
| #39 | [Qwen 娘 · 角色壁纸](<gallery/wallpapers/qwen-character-wallpaper.webp>) | ZipZipPipe | 1920×1080 | [打开](<gallery/wallpapers/qwen-character-wallpaper.webp>) | [原帖](https://www.bilibili.com/opus/1239583108485873687) | — |
| #40 | [Claude 娘 · 角色壁纸](<gallery/wallpapers/claude-character-wallpaper.webp>) | ZipZipPipe | 1920×1080 | [打开](<gallery/wallpapers/claude-character-wallpaper.webp>) | [原帖](https://www.bilibili.com/opus/1239937623660691478) | — |
| #41 | [RWKV 娘 · 角色壁纸](<gallery/wallpapers/rwkv-character-wallpaper.webp>) | ZipZipPipe | 1920×1080 | [打开](<gallery/wallpapers/rwkv-character-wallpaper.webp>) | [原帖](https://www.bilibili.com/opus/1240456717734510599) | — |
| #42 | [Seed 娘 · 角色壁纸](<gallery/wallpapers/seed-character-wallpaper.webp>) | ZipZipPipe | 1920×1080 | [打开](<gallery/wallpapers/seed-character-wallpaper.webp>) | [原帖](https://www.bilibili.com/opus/1240293504667615233) | — |
| #43 | [Grok 娘 · 角色壁纸](<gallery/wallpapers/grok-character-wallpaper.webp>) | ZipZipPipe | 1920×1080 | [打开](<gallery/wallpapers/grok-character-wallpaper.webp>) | [原帖](https://www.bilibili.com/opus/1242345863367360520) | — |
| #44 | [文心娘 · 角色壁纸](<gallery/wallpapers/wenxin-character-wallpaper.webp>) | ZipZipPipe | 1920×1080 | [打开](<gallery/wallpapers/wenxin-character-wallpaper.webp>) | [原帖](https://www.bilibili.com/opus/1241555576489508868) | — |

### 群像（3 张）

| 画廊# | 标题 | 作者/署名 | 尺寸 | 文件 | 原帖 | 许可 |
| --- | --- | --- | --- | --- | --- | --- |
| #32 | [Mistral、Perplexity、MiniMax、RWKV · 小模型合照](<gallery/groups/small-models-group-photo.webp>) | ZipZipPipe | 1254×1254 | [打开](<gallery/groups/small-models-group-photo.webp>) | [原帖](https://www.bilibili.com/opus/1237178790069665792) | — |
| #33 | [文心一言与 Fable 5 · 合照](<gallery/groups/wenxin-and-fable5-group-photo.webp>) | ZipZipPipe | 1254×1254 | [打开](<gallery/groups/wenxin-and-fable5-group-photo.webp>) | [原帖](https://www.bilibili.com/opus/1237359535163703301) | — |
| #34 | [MiniMax、NovelAI、Midjourney、Suno、ElevenLabs · 生成式模型合照](<gallery/groups/generative-models-group-photo.webp>) | ZipZipPipe | 1254×1254 | [打开](<gallery/groups/generative-models-group-photo.webp>) | [原帖](https://www.bilibili.com/opus/1244061599751208994) | — |

## 许可与使用提醒

- **角色档案页**：18 位中仅 **DeepSeek 娘** 页面明确标注 **CC BY-NC-SA 4.0**（上善无形 原角色；ZipZipPipe 二创）。其余 17 位档案页在整理时未见单独许可标注；豆包娘页面署明形象创作者为 **GenderSwapAI**。
- **画廊卡片**：45 张中仅 8 张 DeepSeek 相关卡片（#3、#19、#20、#21、#22、#30、#31、#35）明确标注 **CC BY-NC-SA 4.0**（署名：上善无形 原角色 · ZipZipPipe 二创）；其余卡片署名 **ZipZipPipe**（豆包 #45 为 **GenderSwapAI**）并大多附 B 站原帖，页面未见开放许可标注。原帖链接已写入每份角色设定与清单，商用／转载前请自行核对原帖授权。
- 模型名称、商标、官方 App 头像及第三方角色形象（如 Grok Ani、豆包官方头像、奶龙）权利归各自权利方；本地副本仅供个人查阅、学习与研究使用，不构成授权。

## 整理口径与边界

- **“官方”指**：genderswapai.com 角色档案页 downloads 区域直接提供的文件（downloads/.../ai-gijinka/、ai-gijinka-turnarounds/、ai-gijinka-chibi/、grok-ani/）。其中 Grok Ani 参考图为 AI 重绘参考、非官方原画；豆包娘是站点以官方头像为起点补全的角色。
- **官方立绘规格**：WebP 893×1600 或 900×1600（DeepSeek 娘 900×1600、豆包娘 1024×1536）；三视图 PNG 全部 1536×1024；额外参考 1448×1086（DeepSeek Q 版）与 1536×1024（Grok Ani）。
- **画廊图片规格**：WebP；立绘与变体 893/900×1600（豆包 1024×1536）；三视图变体 1920×1080（Qwen 为 1920×1081）；壁纸 1920×1080；群像 1254×1254。画廊版与官方下载版是站点提供的不同文件（尺寸或压缩可能不同），因此分开保留；豆包娘官方立绘与画廊版立绘哈希不同，均保留。
- **画廊覆盖的衍生形象**：GPT 系有 Image 2 黑龙娘（立绘 + 三视图）、GPT-6 Astra 服装差分、Codex 龙娘三视图（群友设计）；DeepSeek 系有小肥鱼 V4F、DeepSeek V4F 视觉版本、DeepSeek Harness 定稿；另含三张跨角色合照。它们归入对应角色的“画廊图片”，不单列为独立角色。
- **未收录**：站内其他非 AI 拟人化板块、社区二创差分（如豆包奶蛙／豆包奶龙融合图）、视频、页面外链资源；人物设定仅整理自角色档案页公开文字。
- **抓取方式**：仅访问 robots.txt 允许的公开静态页面；从角色档案页与画廊页提取公开图片直链下载，未登录、未绕过付费墙。原始 HTML、解析脚本与下载日志属于一次性调研产物，已清理且不入库；本目录只保留整理后的成品资产。

## 配套文件

- [catalog.csv](catalog.csv)：83 行，一行一个文件，含分类、角色、标题、相对路径、格式、宽高、字节、作者/署名、许可、来源页面、图片直链、原帖/许可链接、备注。
- [manifest.json](manifest.json)：机器可读清单，含每个文件 SHA-256、角色资料、画廊编号与分类。
- characters/：18 份人物设定 Markdown，逐角色列出简介、外貌特征、档案、本地官方图与画廊图链接。

— 整理日期 2026-12-17 —
