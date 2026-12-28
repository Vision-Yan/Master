# Vision.｜个人作品集（正式发布仓库）

本仓库用于维护个人游戏策划作品集。正式网站由 GitHub Pages 发布。

**在线访问：** [Vision. | Portfolio](https://vision-yan.github.io/Master/)

## 文件结构

| 路径 | 用途 |
| --- | --- |
| `index.html` | 网站入口、作品列表与项目详情 |
| `css/` | 网页样式与布局 |
| `js/` | 页面切换和交互逻辑 |
| `pic/` | 封面及各项目图片资源 |
| `README.md` | 本项目的管理说明 |
| `ReadMe.txt` | 历史说明文件（保留） |

## 发布配置

- 部署方式：GitHub Pages — Deploy from a branch
- 发布分支：`main`
- 发布目录：`/ (root)`
- 入口文件：`index.html`

在仓库的 **Settings → Pages** 可查看发布配置及网站地址。请勿随意修改发布分支、目录或仓库名称，以免影响网站访问。

## 如何更新网站

1. 进入仓库的 **Code** 页面，确认当前分支为 `main`。
2. 修改网页文字：打开 `index.html`，点击铅笔图标编辑；图片资源放到 `pic/` 对应目录。
3. 较大的改动先创建测试分支，确认无误后通过 Pull Request 合并到 `main`。
4. 提交修改时写明具体内容；在 **Actions** 查看部署状态，再打开在线网站检查。

## 版本管理

- `main`：正式发布分支。
- `master`：历史分支，暂时保留，不作为正式发布来源。
- [Vision](https://github.com/Vision-Yan/Vision)：历史版本及资源仓库，建议保留，不直接用于更新正式网站。
- **Commits** 可以查看历史修改和差异；如需恢复，先确认要撤销的提交，不要直接删除文件或分支。

说明：图片路径的大小写和目录名需要与 HTML 中的引用一致。公开仓库不应上传密码、密钥或不宜公开的资料。
