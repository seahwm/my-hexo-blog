# Hexo 常用命令备忘录 (Cheat Sheet)

本文档整理了本项目日常写作、本地调试与发布的最常用命令。

---

## 1. 写作命令 (Writing)

> **提示**：在 Windows PowerShell 下推荐使用 `npx hexo <command>`。

### 1.1 创建正式文章 (Post)
创建的文章会保存在 `source/_posts/文章标题.md`，并在构建时直接发布到线上。
```bash
# 创建一篇新文章
npx hexo new "我的新文章标题"

# 如果文章标题含空格或特殊符号，请用双引号包裹
npx hexo new "2026年投资记录"
```

### 1.2 创建草稿文章 (Draft)
草稿保存在 `source/_drafts/草稿标题.md`，**线上部署时绝对不会被打包发布**。
```bash
# 创建一篇草稿
npx hexo new draft "未完成的想法"
```

### 1.3 将草稿转正发布 (Publish)
当你写完草稿想公开发布时，运行此命令会自动将该草稿从 `_drafts/` 移动到 `_posts/`：
```bash
npx hexo publish "未完成的想法"
```

### 1.4 创建独立页面 (Page)
用于创建像 `/about/`、`/categories/` 这样的独立自定义页面：
```bash
# 会在 source/ 目录下生成 页面名/index.md
npx hexo new page "about"
```

---

## 2. 文章头部信息 (Front-matter 模板)

新建文章后，文件开头的常见配置模板如下：

```markdown
---
title: 文章标题
date: 2026-11-09 15:30:00
updated: 2026-11-09 15:30:00
tags:
  - 标签1
  - 标签2
categories:
  - 分类名
  - [一级分类, 二级分类]
---

这里开始写文章的正文内容...
<!-- more -->
上面这行是 Hexo 的“阅读全文”截断标签，首页只展示以上内容。
```

---

## 3. 本地预览与调试 (Dev & Preview)

基于本项目 [package.json](package.json) 封装的快捷命令：

```bash
# 启动本地服务并预览（最常用）
npm run start
# 打开浏览器访问: http://localhost:4000

# 仅清空缓存（当改了配置或样式没生效时跑一下）
npm run clean

# 仅编译生成 public 静态文件
npm run build

# 单独启动本地服务器（不重新构建）
npm run server

# 本地预览（包含草稿 source/_drafts 里的文章，自动在后台监听 watch 并热更新）
npm run draft
# 打开浏览器访问: http://localhost:4000

# 单独启动草稿监听与生成
npm run watch:draft
```

---

## 4. 本项目特有插件命令

本项目集成了追番与游戏列表插件，更新数据时使用：

```bash
# 更新 Bilibili/Bangumi 追番列表数据
npx hexo bangumi -u

# 更新游戏列表数据
npx hexo game -u

# 完整构建（已包含追番更新、游戏更新和静态页面生成）
npm run build
```

---

## 5. 发布与部署工作流 (Deploy)

本项目已配置 **GitHub Actions 全自动部署**，无需在本地手动执行 `npm run deploy`：

```bash
# 1. 查看改动
git status

# 2. 暂存所有改动
git add .

# 3. 提交更改
git commit -m "feat: 新增文章《xxx》"

# 4. 推送到远程分支（GitHub Actions 会自动触发构建并上线发布）
git push origin master
```
可在 [GitHub Actions 页面](https://github.com/seahwm/my-hexo-blog/actions) 查看实时部署进度。
