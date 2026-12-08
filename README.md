# svior-showcase

**Svior（个人智能体中枢）** 独立项目展示网页，面向面试官与技术读者呈现交互式系统架构图、多端体验视图、核心工程亮点、生产排障实录与量化评测数据，并外链至独立工程博客阅读完整踩坑文章。

## 关联博客配置

所有博客外链统一在 `src/config.ts` 中通过 `BLOG_BASE_URL` 控制：

```ts
export const BLOG_BASE_URL = 'https://leikuman1.github.io/leikuman-site'
```

当独立博客替换至 `https://leikuman1.github.io` 时，只需修改这一行即可全局生效。

## 替换实机截图

将 PNG 截图放到 `public/images/svior/` 下即可自动替换页面内的交互示意图：
- `public/images/svior/webui.png`
- `public/images/svior/feishu.png`
- `public/images/svior/desktop.png`
- `public/images/svior/eval.png`

## 本地开发与构建

```bash
npm install
npm run dev
npm run check
npm run build
```
