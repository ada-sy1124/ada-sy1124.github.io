# 个人主页

从参考仓库的 HTML 和 CSS 重新整理的白底黑字静态页面。此前的网站实现已移除。

- `index.html`：全部内容和样式都在这个文件，直接用浏览器打开即可。
- `favicon-a.svg`、`favicon-a.png`、`favicon.ico`：白底黑色字母 A 的标签页图标。
- `个人资料模板.md`：填写后可交给我替换网站内容；不会自动同步到网页。
- `SOURCE.md`：参考源码与原模板署名。
- `.nojekyll`：GitHub Pages 静态页面标记。

姓名、单位、简介、经历和论文均为占位文字。直接修改 `index.html` 中对应的可见文字即可；不需要的栏目可删除整个 `<section>`。真实邮箱使用 `mailto:` 链接。照片按 HTML 中的注释替换，没有加载其他人的照片。

页面不依赖 JavaScript、外部样式、主题设置、字体服务或构建工具。样式直接放在 HTML 内，避免旧版 CSS 和新版页面混用。图标使用新的文件名与版本参数。

本地查看：用浏览器打开 `index.html`，或运行 `python3 -m http.server 8000 --bind 127.0.0.1` 后访问 `http://127.0.0.1:8000`。

线上入口是 https://ada-sy1124.github.io/ 。本地文件修改需要提交、推送并由 GitHub Pages 部署后，才会反映在线上。更新后若浏览器仍显示旧版，可访问 `https://ada-sy1124.github.io/?v=academic-rebuild-20261205` 或强制刷新；浏览器扩展也可能改变网页配色。
