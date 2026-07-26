# 南京绒花宣传网站

这是一个使用 React、TypeScript 和 Vite 制作的南京绒花非遗文化宣传网站，已经配置好 GitHub Pages 自动部署。

## 本地预览

请先安装 Node.js 22 或更新版本，然后在项目目录执行：

```bash
npm install
npm run dev
```

终端会显示本地访问地址，按住 Ctrl 并点击地址即可打开。

## 构建检查

```bash
npm run build
```

构建后的静态文件位于 `dist` 文件夹。

## 上传 GitHub

在 GitHub 创建一个空仓库，然后在本项目目录执行：

```bash
git init
git add .
git commit -m "南京绒花网站初始版本"
git branch -M main
git remote add origin https://github.com/你的用户名/nanjing-ronghua.git
git push -u origin main
```

## GitHub Pages 部署

1. 在 GitHub 新建名为 `nanjing-ronghua` 的仓库。
2. 把本文件夹里的全部内容上传到仓库根目录。
3. 打开仓库的 `Settings` → `Pages`。
4. 在 `Build and deployment` 中把 `Source` 选择为 `GitHub Actions`。
5. 打开仓库的 `Actions` 页面，等待 `Deploy 南京绒花 to GitHub Pages` 运行完成。
6. 网站地址为：

```text
https://你的GitHub用户名.github.io/nanjing-ronghua/
```

项目已在 `.github/workflows/deploy.yml` 中配置自动发布。以后向 `main` 分支提交修改，GitHub 会自动重新构建并更新网站。

## 重要说明

仓库必须命名为：

```text
nanjing-ronghua
```

如果修改仓库名称，还需要同步修改 `vite.config.ts` 中的 `base`。

## Cloudflare Pages 部署参数（可选）

- Framework preset：`React (Vite)`
- Build command：`npm run build`
- Build output directory：`dist`
- Root directory：留空
- Production branch：`main`

部署成功后，每次向 `main` 分支推送代码，Cloudflare Pages 都会自动重新构建和发布网站。
