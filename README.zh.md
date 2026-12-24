# Banners（Morz 横幅插件）

为 Morz 笔记添加可自定义的图片 / 视频横幅、页面图标与特效。原生 Morz Native SDK 1 插件，无第三方依赖。

> 当前版本：**0.6.10** · 插件 ID：`morz-banners` · 分类：外观（appearance）

## 功能

- **横幅来源**：库内图片路径、`![[图片]]` / `![](...)` Markdown 图片、`http(s)://` 图片 / 视频地址、关键词（Pexels / Unsplash / Pixabay / Flickr，需自备 API Key）、文件夹规则自动匹配与轮播。
- **尺寸与焦点**：拖拽横幅底部手柄缩放高度（移动端同样支持）；拖动横幅调整焦点（`object-position` 写入 `banner-x` / `banner-y`）。
- **页面图标（page-icon）**：支持 emoji / 文字 / 库内图片 / `![[图片]]` / URL；内置 8 组共 536 个 emoji 并支持中英文关键词过滤；点击图标即可更换；支持居左 / 居右、距横幅边界水平偏移、拖拽微调水平位置、右下角拖拽缩放尺寸。
- **与 Morz「显示页面内标题」协同**：开启页内标题时，页面图标与标题同行相邻排版（居左时图标在左、居右时图标在右）；未开启时插件以文件名渲染页面标题。
- **右侧面板**：单页分组面板（横幅来源 / 位置与样式 / 页面图标 / 文件夹规则 / 工具与诊断），所有参数原地展开；面板数据随当前笔记自动切换并按来源类型（库内图片 / URL / 关键词）自动归位。
- **样式**：圆角、渐变、显示模式（cover / contain / auto）、平铺、对齐、最大宽度、标题颜色、淡入动画、粒子特效（雪花 / 落叶 / 雨 / 烟花 / 纸屑等 14 种预设）。
- **附加视图**：渲染诊断（定位渲染问题）、纯净阅读、文件夹规则管理。
- **持久化**：所有布局与图标设置写入笔记 frontmatter，跨设备同步生效。

## 安装

### 从 Morz 插件市场安装

在 Morz「设置 → 第三方插件 → 插件市场」搜索 **Banners**（或 `morz-banners`）直接安装；本仓库已添加 `morz-plugin` topic，由 Morz 社区索引自动收录。

### 从 GitHub 仓库安装

在 Morz「从仓库安装…」中输入 `juestchaos/morz-banners`，客户端会按 Release tag 安装对应版本。

### 手动安装

将 `manifest.json`、`main.js`、`styles.css` 复制到 Morz 插件目录下的 `morz-banners/` 文件夹（桌面端默认 `<appDataDir>/plugins/morz-banners/`），重启 Morz 后在第三方插件中启用。

## 使用

1. 点击左侧 Ribbon 的「Banners 面板」、运行命令 `Banners：打开面板`，或在编辑器右键选择「Banners：打开面板」。
2. 在右侧面板的「横幅来源」中选择来源（库内图片 / 图片 URL / 关键词），或直接编辑笔记 frontmatter。
3. 在「位置与样式」中通过滑杆调整高度、圆角、渐变、焦点等参数，或直接在页面中拖拽横幅与页面图标。
4. 在「页面图标」中点击图标打开 emoji 选择浮层，支持输入中英文关键词过滤（如 `star`、`星`、`咖啡`）。

### 支持的 frontmatter 字段

| 字段（默认） | 说明 |
| --- | --- |
| `banner` | 横幅来源：路径、`![[...]]`、`![](...)`、URL 或关键词 |
| `banner-height` | 横幅高度（px） |
| `banner-x` / `banner-y` | 焦点百分比（0–100） |
| `banner-display` | `cover` / `contain` / `auto` |
| `banner-repeat` | 是否平铺 |
| `banner-align` | `center` / `left` / `right` |
| `banner-max-width` | 横幅最大宽度（数值或 `readable`） |
| `banner-fade` | 渐变强度（-100 ~ 100） |
| `banner-radius` | 圆角（px） |
| `banner-inline-title-color` | 页内标题颜色 |
| `banner-confetti` | 粒子特效预设名（`snow`、`leaves`、`fireworks` 等） |
| `banner-shuffle` | 文件夹规则内轮播开关 |
| `content-start` | 正文起始位置（与横幅间距联动，封顶 32px） |
| `page-icon` | 页面图标（emoji / 文字 / 图片路径 / URL） |
| `page-icon-size` | 页面图标尺寸（20–240，默认 48） |
| `page-icon-offset` | 页面图标距横幅边界水平距离（0–600，默认 16） |

> 旧笔记中若没有 `page-icon`，会回退读取 `icon` / `icon-image` 作为页面图标。

## 权限与网络

manifest 声明权限：`vault:read`、`vault:write`、`workspace`、`editor:insert`、`editor:direct`、`editor:highlight`、`views`、`settings`、`http`。

- 仅在写入横幅 / 图标 / 样式参数时调用 `ctx.vault.setFrontmatter`，不读取与 Banner 无关的文件内容。
- 网络请求仅发生在两处：① 用户配置 API Key 后按关键词向 Pexels / Unsplash / Pixabay / Flickr 检索图片；② 加载用户填写的 `http(s)` 图片 / 视频地址。不收集遥测，不向第三方发送笔记内容。
- 外部协议（`javascript:`、`file:` 等）会被拒绝。

## 开发与验证

```bash
node --check main.js                                   # 语法检查
node .workbuddy/tests/v0.6.10-smoke.js                 # 桌面端烟测（mock ctx + 轻量 DOM）
node .workbuddy/tests/v0.6.10-smoke.js --mobile        # 移动端烟测
```

`main.js` 中的 `CSS_TEXT` 必须与 `styles.css` 逐行一致（宿主 CSS 注入失败时作为兜底）。

## 更新日志

### 0.6.10

- 图库缩略图按路径去重加载：优先使用宿主托管的 `ctx.vault.resourceUrl`（由宿主缓存、限额与回收，插件不 revoke）；仅在不可用时回退为每路径一次 `readBlob` + `URL.createObjectURL`。
- 缩略图加载走全局队列，并发上限 6，读取完成后就地回填对应 `<img>`；筛选、排序、点击选中不再整表重绘或重复发起读取；回退路径创建的 blob URL 在 `deactivate` 统一释放。

### 0.6.9

- 首个公开发布版本（对应内部开发版 v2.3 功能基线）。
- 清理遗留痕迹：移除 `pixel-banner` 类名与 CSS、`pixel-banner-flag-color` 别名、`hidePixelBannerFields` 等无效设置项；移除已废弃的横幅图标（banner icon）与旗标颜色字段；删除未使用的 CSS（`.pb-banner-preview`）、死函数与变量。
- 内置 536 个 emoji 的中英文关键词搜索；面板按笔记来源自动归类；更精致的滚动条。
- manifest 补齐 `nameI18n` / `descriptionI18n` / `category` / `minAppVersion` / `icon` / `homepage`，版本号统一为 `0.6.9`。

## 致谢

功能设计参考了 Obsidian 社区的 Pixel Banner 插件；本项目为 Morz Native SDK 的独立实现。
