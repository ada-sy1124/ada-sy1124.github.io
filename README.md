# Siyuan Yuan — 个人主页

**日常只需要编辑 [index.md](index.md)。** 它就是网站的实际内容，不是需要另外转交的资料模板。

保存后提交、推送到当前仓库的 `main` 分支，GitHub Pages 会使用 Jekyll 自动把 Markdown 转成网页。无需手动生成或编辑 `index.html`。[GitHub 官方说明](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/about-github-pages-and-jekyll)

## 自由编辑内容

`index.md` 顶部两个 `---` 之间是基本信息：

- `title`：姓名及网页标题。
- `role`、`affiliation`：身份 / 专业与学校 / 机构。
- `email`：邮箱。
- `photo`：照片路径，设为 `""` 可隐藏照片。
- `links`：GitHub、Google Scholar 或其他主页链接。
- `footer`：页脚，设为 `""` 可隐藏。
- `layout: home`：保留这一项，使页面使用现有黑白样式。

第二个 `---` 之后全部是自由排版的 Markdown 正文，没有预设的必填栏目。可以增加、删除、重命名或移动任意段落；删掉一个标题及其下方内容，就是删除该栏目。

例如，下面这些内容可直接放进 `index.md`：

```markdown
## Teaching

写你自己的介绍，栏目名称可以任意更改。

### 一门课程或一个项目

**加粗文字**、*斜体文字*、[链接名称](https://example.com)。

- 第一项
- 第二项

![图片说明](assets/your-image.jpg)
```

支持普通标题、段落、列表、表格、图片、引用及代码块。可以在 VS Code 的 Markdown 预览里先阅读内容；完整网页排版在 GitHub Pages 上查看。直接打开 `index.md` 不会运行网站模板。

## 成果与 PDF

成果区已经链接仓库根目录的三份原始 PDF：

| 项目 | 文件 | 代码 |
| --- | --- | --- |
| SpatialCrew | [SpatialCrew.pdf](SpatialCrew.pdf) | [GitHub](https://github.com/ada-sy1124/SpatialCrew) |
| GeoTRACE | [GeoTRACE.pdf](GeoTRACE.pdf) | [GitHub](https://github.com/ada-sy1124/GeoTRACE) |
| EVRR | [EVRR.pdf](EVRR.pdf) | [GitHub](https://github.com/ada-sy1124/EVRR) |

增加成果时，在 Markdown 中直接写标题、作者、介绍和链接即可，例如：

```markdown
### 新的论文标题

作者与发表信息。

简短介绍。

[PDF](your-paper.pdf) · [Code](https://github.com/你的账号/项目)
```

目前按提供的 CV 和 PDF 整理为研究稿件 / 报告，没有宣称论文已被接收。SpatialCrew 的 PDF 使用匿名审稿格式，CV 中则标为 Ready，因此页面暂用中性的 “Research manuscript”，不从模板页眉推断实际投稿状态。

CV 中的项目链接、教育与工作时间用于填充页面；公开邮箱为 `sy1124@ic.ac.uk`。头像来自 CV 内嵌照片。原始 DOCX 和电话号码没有加入仓库。

## 文件结构

- `index.md`：**唯一的主页内容编辑入口**。
- `_layouts/home.html`：通用页面外观，只控制字体、留白、标题和照片排版，不限制正文栏目。
- `_config.yml`：GitHub Pages / Jekyll 配置。
- `assets/siyuan-yuan.jpg`：头像。
- 三个 `.pdf` 文件：成果全文，保留原文件。
- `favicon-a.svg`、`favicon-a.png`、`favicon.ico`：原有字母 A 图标。
- `SOURCE.md`：页面样式的来源说明。

旧的空白资料模板已由填写好的 `index.md` 替代。不要重新添加 `.nojekyll` 或手写根目录 `index.html`：它们会禁用或覆盖 Markdown 生成的首页。

网站始终为白底黑字。最终网页不依赖 JavaScript，样式仍直接包含在生成的 HTML 中。
