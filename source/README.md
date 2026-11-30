# 黎波 · 个人学术主页

参考经典 Minimal Mistakes 学术主页布局，以 React、TypeScript 和 Vite 实现。个人资料、教育与工作经历、研究领域、课程及 73 条论文题录均迁移自[清华大学经济管理学院教师主页](https://www.sem.tsinghua.edu.cn/info/1210/31951.htm)。

默认首页为英文（`/`），中文版位于 `/zh/`。两版共享论文原文、搜索与年份筛选功能，并可通过页面右上角的语言入口相互切换。

## 本地运行

```bash
npm ci
npm run dev
```

生产构建：

```bash
npm run build
npm run preview
```

## 部署到 `用户名.github.io`

1. 在 GitHub 新建名为 `你的用户名.github.io` 的公开仓库。
2. 将本项目根目录中的全部文件推送到该仓库的 `main` 分支。
3. 打开仓库的 **Settings → Pages**，在 **Build and deployment** 中将来源设为 **GitHub Actions**。
4. 推送到 `main` 后，项目内的 `.github/workflows/deploy.yml` 会自动构建并发布。
5. 发布完成后访问 `https://你的用户名.github.io/`。实际可用地址以 GitHub Pages 返回结果为准。

如果仓库使用其他名称，Vite 的相对资源路径仍可支持项目页部署，网址会带有仓库名前缀。

## 内容维护

- `src/App.tsx`：个人资料、简介、研究、教育、工作经历和课程。
- `src/data/publications.ts`：完整论文题录；搜索和年份筛选会自动更新。
- `src/index.css`：颜色、字体、布局与移动端样式。
- `public/images/`：本地个人照片，不依赖原站图片服务。

网站为纯静态项目，不需要数据库或后端服务。
