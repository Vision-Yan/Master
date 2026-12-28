# Vision-Web · MAGNETO 作品集

[访问网站](https://vision-yan.github.io/Master/) · [查看部署](https://github.com/Vision-Yan/Master/actions) · [提交历史](https://github.com/Vision-Yan/Master/commits/main/)

GitHub Pages 从 `main` 分支根目录发布静态站。新版保留原项目的 MAGNETO 品牌、Aria Voss 文案、示例项目及外部图片和视频链接。实时聊天、在线人数、草稿预览和管理后台需要在本地启动 Node.js 服务。

## 本地运行

使用 Node.js 22.12 或更高版本。在仓库根目录打开 PowerShell，依次运行以下命令。

```powershell
cd _web
npm ci
npm run build
npm start
```

用浏览器访问 [本地网站](http://127.0.0.1:8787/)。按 Ctrl+C 停止服务。

如需使用[本地管理后台](http://127.0.0.1:8787/admin/)，首次启动前可在 PowerShell 7 中运行 `$env:ADMIN_PASSWORD = Read-Host "本地管理密码" -MaskInput`，再执行 `npm start`。未设置密码时禁止登录。通过后台改密后使用本地保存的密码。不要把密码写进仓库。

## 更新和发布

1. 在后台编辑并保存，或直接修改 `_web/src/content.json`。这个文件包含将公开的作品、文案、联系方式与链接。前端入口是 `_web/index.html`，脚本和样式位于 `_web/src/`。
2. 在 `_web` 中执行下面的命令。先构建本地版，再生成根目录的静态网站，最后测试本地服务和静态构建。

```powershell
npm run build
npm run build:pages
npm test
cd ..
git status --short
git add -- _web index.html assets fonts
git diff --cached --stat
```

3. 核对以上清单，确保只有要发布的内容，再提交并推送。

```powershell
git commit -m "更新作品集"
git push origin main
```

4. 等待 Actions 的 Pages 部署完成，打开网站检查。根目录的 `index.html`、`assets/` 和 `fonts/` 由构建生成，直接编辑会在下次构建时被覆盖。

## 文件和历史版本

- `_web/admin/` 和 `_web/server/` 是本地管理界面和 Node.js 服务。运行数据 `_web/server/data/` 不参与提交。
- `_web/public/` 保存静态资源。新增本地媒体时请确认构建后的路径适用于 `/Master/` 子目录，并更新发布脚本的复制范围。
- `css/`、`js/`、`pic/` 和 `ReadMe.txt` 保留了旧站资源。可查阅[改版前的完整版本](https://github.com/Vision-Yan/Master/tree/6e0dc70bff62c7b04071bd77ab794dcbc6835b61)。
- 如需撤销一次发布，确认工作区干净后运行 `git revert <要撤销的提交编号>`，检查结果再运行 `git push origin main`。这样会保留原有历史。
