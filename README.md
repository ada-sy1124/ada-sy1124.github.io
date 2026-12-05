# 个人简介网站

白底黑字的单栏个人主页，包含简介、研究兴趣、教育与经历、研究与项目。联系方式放在姓名下方，照片可选。无需安装依赖或构建，可用于当前 GitHub Pages 仓库。

## 填写资料

填写 [个人资料模板.md](个人资料模板.md) 后交给我更新即可。Markdown 不会自动同步到网页。

也可以直接编辑 [profile.js](profile.js)：

| 内容 | 字段 |
| --- | --- |
| 姓名、网页标题、摘要 | `name`、`pageTitle`、`description` |
| 身份、个人简介、补充段落 | `role`、`intro`、`about` |
| 照片开关、路径、图片说明 | `showPortrait`、`portrait`、`portraitAlt` |
| 研究兴趣 | `interests` |
| 教育与经历 | `experience` |
| 研究与项目 | `projects` |
| 邮箱、社交链接 | `email`、`socialLinks` |

照片放在 `assets/` 中，例如 `portrait: "assets/portrait.jpg"`。留空或加载失败时保留小占位框；将 `showPortrait` 设为 `false` 可以完全隐藏照片区域。

经历和项目支持增删。将 `interests`、`experience` 或 `projects` 设为 `[]`，对应栏目会自动隐藏。

项目使用 `title`、`description`、可选的 `metadata`（作者或发表信息）和 `links`。例如：

```js
links: [
  { label: "论文", url: "https://example.com/paper" },
  { label: "代码", url: "https://github.com/你的账号/仓库" }
]
```

链接为空时不显示链接。填写 `email` 后，顶部的邮箱占位文字自动变成真实邮箱链接；也可以将 `contactPlaceholder` 设为 `""` 来隐藏占位提示。

目前展示的是待填写的内容，GitHub 入口来自当前仓库账号 `ada-sy1124`。没有虚构履历、论文、项目成果或邮箱。

## 本地查看

直接用浏览器打开 `index.html`，或在仓库目录运行：

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

访问 <http://127.0.0.1:8000>，按 `Ctrl+C` 停止。

## 文件与发布

- `index.html`：页面结构与无脚本基础内容。
- `styles.css`：黑白排版、手机适配与打印样式。
- `profile.js`：个人资料配置。
- `script.js`：资料渲染与空栏目处理。
- `assets/`：网站图标与个人照片。
- `个人资料模板.md`：资料填写模板。
- `.nojekyll`：GitHub Pages 静态文件标记。

网页使用系统字体和本地资源，没有第三方运行时依赖。始终使用白底黑字，不读取以前的主题设置。

JavaScript 会更新页面资料、标题和摘要。`index.html` 保留基础文案供禁用脚本时阅读；正式填写资料时，也应同步其中的默认文字与元信息，方便搜索引擎及社交分享抓取器读取。

文件位于仓库根目录，可作为静态站点发布；本次修改未执行提交、推送或部署。
