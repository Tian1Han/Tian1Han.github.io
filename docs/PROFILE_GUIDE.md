# 主页维护说明

主页继续使用 Jekyll / AcademicPages，可以按原来的 GitHub Pages 方式部署。

## 增加 Learning 笔记

在 `_learning` 目录新建 Markdown 文件，例如 `python-notes.md`：

```markdown
---
title: "Python notes"
collection: learning
topic: "Programming"
excerpt: "这篇笔记的简短介绍。"
tags: [Python, Research]
---

## 笔记正文

在这里写 Markdown 内容。
```

保存并重新构建后，文章会自动出现在 `/learning/`，首页的笔记数量、主题筛选和笔记预览也会自动更新。列表按标题排序，搜索支持标题、摘要、主题和标签。

`_learning/ansys_install.md` 原本为空，因此已设置 `published: false`。写好正文后删除这一行即可显示。未写好的笔记都可以这样隐藏。

## 常用修改位置

| 内容 | 文件 |
| --- | --- |
| 姓名、简介、头像、GitHub 链接 | `_config.yml` |
| 顶部导航及顺序 | `_data/navigation.yml` |
| 首页文案、研究方向、模块结构 | `_layouts/home.html` |
| 首页地址及 SEO 描述 | `_pages/about.md` |
| 视觉样式、手机布局 | `assets/css/profile.css` |
| Learning / Programming / Talks 列表说明 | `_pages/learning.html`、`_pages/programming.html`、`_pages/talks.html` |
| 列表模板与搜索筛选 | `_layouts/notebook.html`、`assets/js/notebook.js` |
| Learning 笔记正文排版 | `_layouts/note.html` |
| 首页颗粒网络示意图 | `images/granular-network.svg` |

首页示意图为装饰性科研插图，不代表真实仿真结果。研究介绍沿用原主页提供的背景，没有补充学位、任职或科研成果。

Talks 中仍保留原主题自带的示例文章，并在列表明确标注。换成自己的报告后，删除 `_pages/talks.html` 中的 `examples: true` 以及页面底部的示例提示段落。

## 以后添加其他类别

1. 新建 `_类别名` 文件夹，在 `_config.yml` 的 `collections` 中开启 `output: true`，设置 `permalink: /:collection/:path/`。
2. 在 `defaults` 中给该集合指定 `layout: note` 和 `author_profile: true`。
3. 参照 `_pages/learning.html` 建立列表页，填写 `title`、`permalink`、`collection_name`、`kicker` 和 `description`。
4. 在 `_data/navigation.yml` 中添加入口。

列表模板可以复用，主题筛选会读取笔记的 `topic`，无需另改 JavaScript。若希望首页也有新入口，在 `_layouts/home.html` 中增加对应链接。

## 本地运行

安装 Ruby 和 Bundler 后，在网站根目录运行：

```powershell
bundle install
bundle exec jekyll serve
```

然后打开终端给出的本地地址。修改 `_config.yml` 后需要重启服务。

本次修改未提交、推送或部署；浏览器检查使用临时 Liquid / Markdown / Sass 预览，不能代替正式的 Jekyll / GitHub Pages 构建。
