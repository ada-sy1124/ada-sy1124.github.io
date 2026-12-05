# 个人简介网站

一个无需安装依赖、无需构建的中文个人网站，适用于当前 GitHub Pages 仓库。包含个人介绍、头像、兴趣、经历、作品、联系方式，以及手机导航和深浅主题切换。

目前是待填写的模板，没有虚构个人履历、作品成果或邮箱。GitHub 入口取自当前仓库所属账号 `ada-sy1124`。

## 填写资料

最方便的方法是填写 [个人资料模板.md](个人资料模板.md)，再交给我更新页面。**Markdown 不会自动同步到网页**。

也可以直接修改 [profile.js](profile.js)：

| 内容 | 配置字段 |
| --- | --- |
| 姓名、导航品牌、网页标题 | `name`、`brand`、`pageTitle` |
| 网页摘要 | `description` |
| 身份、首屏介绍、短句 | `role`、`intro`、`tagline` |
| 头像与图片说明 | `portrait`、`portraitAlt` |
| 关于我的段落 | `about` |
| 兴趣标签与基本信息 | `interests`、`facts` |
| 学习 / 工作经历 | `experience` |
| 作品卡片 | `projects` |
| 邮箱与社交链接 | `email`、`socialLinks` |
| 联系邀请、待补充说明、页脚 | `contactMessage`、`contactPlaceholder`、`footerNote` |

每个列表都可以增加或删除条目。字符串使用引号，条目之间保留逗号。没有填写 `url` 的作品不显示链接；邮箱留空时不显示邮箱入口。资料填好后可把 `contactPlaceholder` 改为 `""`，隐藏待补充提示。

把照片放进 `assets/`，再填写路径，例如 `portrait: "assets/portrait.jpg"`。作品封面使用对应条目的 `image`，配上 `imageAlt`；留空或加载失败时保留插画。作品 `style` 可选 `lilac`、`peach`、`mint`。

页面会在 JavaScript 执行后更新资料及标题摘要。`index.html` 保留了一份基础模板供禁用 JavaScript 时阅读；填写正式资料后，建议同步其中的默认文案及 `<head>` 元信息，确保搜索引擎及社交分享抓取器也能读取最新内容。

## 本地查看

可以直接用浏览器打开 `index.html`。推荐在仓库目录运行：

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

然后访问 <http://127.0.0.1:8000>。按 `Ctrl+C` 停止服务器。

复制联系方式依赖浏览器的剪贴板权限；不可用时会显示可手动复制的文本。主题偏好在浏览器允许时保存在本地。

## GitHub Pages

所有站点文件都在仓库根目录，资源路径使用相对路径，包含 `.nojekyll`，无需构建产物。本次仅编辑本地文件，尚未提交、推送或开启线上发布。

## 文件结构

```text
index.html          页面结构与无脚本基础内容
styles.css          响应式布局、主题与动画
profile.js          个人资料配置
script.js           资料渲染、导航、主题及复制交互
assets/favicon.svg  网站图标；也可在 assets 中放照片
个人资料模板.md     可以直接填写的资料收集模板
.nojekyll           静态文件标记
```

网站使用系统字体与本地插画，没有外部字体、统计脚本或第三方运行时依赖。支持键盘焦点、跳到正文、减少动态效果偏好以及打印布局。
