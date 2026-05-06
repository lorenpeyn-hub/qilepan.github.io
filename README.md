# Qile Pan · 个人网站

一个温暖文艺风格的中英双语个人网站，单文件实现（HTML/CSS/JS 全部在 `index.html` 里）。

---

## 文件结构

```
website/
└── index.html   ← 整站只有这一个文件
```

字体走 Google Fonts CDN（Fraunces · Cormorant Garamond · JetBrains Mono），无需本地资源。

---

## 你需要修改的地方（在 `index.html` 里搜索关键词）

| 位置 | 怎么改 |
|---|---|
| `hello@qilepan.com` | 换成你的真实邮箱 |
| 五个 `<a href="#">` 社交链接 | 换成你的 Instagram / LinkedIn / 小红书 / GitHub / 微信链接 |
| 六个 `<article class="work">` | 换成你真实的作品（标题、描述、年份）。我现在填的是占位内容 |
| 时间线四个 `<div class="timeline-item">` | 真实经历，目前我已根据你提供的信息填好了 |
| About 三段正文 | 根据你的真实经历改写——目前是按你的背景拟的初稿 |

> 中英双语写法：每个文案都同时写在 `data-zh="..."` 和 `data-en="..."` 两个属性里，右上角的「EN / 中」按钮会切换。改的时候记得两边一起改。

---

## 部署方式（推荐 Vercel，2 分钟搞定）

### 方式 A：Vercel（最快）
1. 把 `index.html` 拖到 https://vercel.com/new 的页面里
2. 它会自动给你一个 `xxx.vercel.app` 的网址
3. 想绑定自己的域名（比如 `qilepan.com`）：在 Vercel 后台 Settings → Domains 添加，按提示改 DNS 即可

### 方式 B：GitHub Pages（适合放进简历当作品）
1. 在 GitHub 新建仓库，命名为 `<你的用户名>.github.io`
2. 把 `index.html` 上传进去
3. 访问 `https://<你的用户名>.github.io` 就能看到
4. 简历上写「Personal Website (hand-coded)」+ 仓库链接，HR 一看就知道你会写代码

### 方式 C：Netlify
- 直接拖 `index.html` 到 https://app.netlify.com/drop 即可

---

## 自定义建议

- **换主色**：在 `<style>` 顶部 `:root` 里改 `--accent: #a8472a;`（现在的赤陶色）。比如换成深绿 `#4a6741` 或墨蓝 `#2d4a5c`
- **换字体**：把 Google Fonts 的 `<link>` 换成你想要的字体，再改 CSS 里 `font-family` 的引用
- **加作品图**：把 `<div class="work-img">` 里的 `<span class="work-glyph">` 换成 `<img src="..." style="width:100%;height:100%;object-fit:cover;">`
- **加 favicon**：在 `<head>` 里加一行 `<link rel="icon" href="favicon.ico">`

---

## 设计说明

- **字体配比**：Fraunces（展示衬线，带浪漫主义曲线）+ Cormorant Garamond（书卷气正文）+ JetBrains Mono（小字标签，作出版印刷感）
- **配色**：米色 `#f4ecd8` 打底 + 赤陶 `#a8472a` 作点缀——参考独立杂志和老式书脊
- **细节**：有纸张噪点纹理、装饰性首字下沉、hero 区的"作品集封面"框架、时间线的圆点 hover 动画、滚动渐显
- **响应式**：900px 以下自动切换为单列布局，移动端可用

祝你做出一个让 HR 多看两眼的网站 ✶
