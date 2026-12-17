# Haiqi Shen — Academic Homepage

一个无需构建工具的静态学术主页，设计参考了 [Yunsong Zhou 的主页](https://zhouyunsong.github.io/) 的清晰结构：左侧个人简介与导航，右侧关于、新闻、论文、研究经历、教育和联系方式。

**在线地址：** <https://husky310.github.io/>

![Homepage preview](docs/preview-desktop.png)

## 目录

```text
academic-website/
├── index.html                  # 站点内容（所有文字和论文条目都在这里）
├── assets/
│   ├── css/style.css           # 全部样式
│   ├── js/main.js              # 论文状态筛选 + 当前栏目高亮
│   ├── images/                 # favicon、社交预览图
│   ├── files/Haiqi_Shen_CV.pdf # CV 下载
│   └── papers/                 # 可公开下载的 PDF（1 篇）
├── docs/preview-desktop.png    # README 预览图
├── robots.txt                  # 允许搜索引擎抓取
├── sitemap.xml                 # 站点地图
├── .nojekyll                   # GitHub Pages 直接发布静态文件
└── README.md
```

## 本地预览

在本目录运行：

```powershell
python -m http.server 8000
```

然后打开 <http://localhost:8000>。直接双击 `index.html` 也能浏览，但通过本地服务器预览更接近线上效果。

## 发布到 GitHub Pages

1. 新建仓库。如果仓库名是 `你的用户名.github.io`，网站会发布在 `https://你的用户名.github.io/`；如果使用其他仓库名，网站会发布在 `https://你的用户名.github.io/仓库名/`。
2. 把本目录中的内容（`index.html`、`assets/`、`docs/`、`.nojekyll`、`README.md`）放到仓库根目录，而不是再套一层 `academic-website/` 文件夹。
3. 在仓库的 **Settings → Pages** 中，Source 选择 **Deploy from a branch**，分支选 `main`，目录选 `/ (root)`。
4. 保存后等待一两分钟，GitHub Pages 会给出访问地址。所有站内链接都是相对路径，放在根路径或子路径下都可以正常工作。

## 常用修改位置

所有内容都在 `index.html` 中，按以下搜索词定位：

| 想修改的内容 | 搜索 |
| --- | --- |
| 姓名、研究兴趣、个人简介 | `section--about` |
| 新闻 | `id="news"` |
| 论文列表 | `id="paper-list"` |
| 研究经历 | `id="experience"` |
| 教育与奖项 | `id="education"` |
| 联系方式 | `id="contact"` |
| 侧栏头像、邮箱、Google Scholar、CV | `class="sidebar"` |

论文条目使用 `data-status` 控制筛选：

- `accepted`：已录用 / 已发表
- `review`：审稿中
- `prep`：准备中

新增条目后，记得同时更新筛选按钮 `.filter__count` 中的数字。`assets/js/main.js` 的筛选逻辑会按 `data-status` 自动生效，不需要改动。

## 发布前请确认

- 当前论文状态来自 CV 和文件夹中的稿件：CSCWD 2026、ICAART 2027 已录用；CSCW 2027、ICLR 2027、CVPR 2027、ICASSP 2027、IJHCI 等标注为审稿中。若状态发生变化，直接改对应条目的 `data-status`、状态文字和年份即可。
- `Open X-Tactile` 的本地 PDF 是匿名审稿版，没有作者名单，目前写作 “Haiqi Shen and collaborators”。如果作者署名需要调整，改该条目的 `.paper__authors` 即可。
- 审稿中的匿名 PDF 没有复制到 `assets/papers/`，也没有公开链接，这是有意处理。`assets/papers/` 只保留已录用论文的 PDF。
- 侧栏现在是 `HS` 字母头像。如果有合适的照片，把 `<span class="avatar" ...>...</span>` 替换为 `<img class="avatar" src="assets/images/profile.jpg" alt="Portrait of Haiqi Shen">`，并在 CSS 中给 `.avatar` 加上 `object-fit: cover;` 即可。
- 社交分享图 `assets/images/og-card.png` 已生成，`index.html` 中的 Open Graph / Twitter 图片地址已经配置为 `https://husky310.github.io/assets/images/og-card.png`。
- `bcf3c56db0a14c01bce8ce54f36384a4.txt` 是 IndexNow 验证文件，用于向 Bing 提交网址，保留即可。
- `assets/files/Haiqi_Shen_CV.pdf` 是当前版本的 CV；更新 CV 时直接覆盖这个文件即可。

## 设计说明

- 字体使用系统字体栈（正文无衬线，标题衬线），不依赖外部字体或 CDN。
- 页面是纯 HTML/CSS/JS，没有构建步骤、没有第三方脚本、没有分析或跟踪代码。
- 支持桌面和手机；包含键盘可见焦点、跳转链接、打印样式和 `prefers-reduced-motion` 处理。
- 侧栏导航会随滚动高亮当前栏目；论文可按状态筛选。
