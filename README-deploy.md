# 地热能源站 · 部署说明

网站为纯静态站点（HTML + CSS + JS + 本地图片），无需服务器环境即可部署。

## 方式一：本机 / 局域网部署（已启用）
- 启动服务：双击工作区根目录的 `启动网站.bat`（自动打开浏览器）
- 停止服务：双击 `停止网站.bat`
- 本机访问：http://127.0.0.1:8000/
- 局域网访问（同一路由器/网段的手机、电脑均可）：http://10.69.25.77:8000/ 或 http://10.169.3.84:8000/（以启动脚本窗口显示的地址为准）
- 注意：Windows 防火墙首次可能弹窗，勾选"允许访问"即可让局域网设备访问。

## 方式二：公网部署（免费静态托管，任选其一）
站点无需构建，整个 `geothermal-site` 文件夹内容即为发布物。

### GitHub Pages
1. 注册 GitHub 账号，新建仓库，上传 `geothermal-site` 文件夹内全部内容；
2. 仓库 Settings → Pages → Source 选 `main` 分支根目录 → Save；
3. 数分钟后访问 `https://用户名.github.io/仓库名/`。

### Netlify
1. 注册 netlify.com → 登录 → Add new site → Deploy manually；
2. 直接把 `geothermal-site` 文件夹拖入上传区；
3. 立即获得公网地址（可绑定自定义域名）。

### Vercel
1. 注册 vercel.com → Add New Project → 上传或关联仓库（根目录选 `geothermal-site`）；
2. 框架选 "Other"（无需构建命令），Deploy 完成即得公网地址。

## 联网说明
- 文字、图片、示意图本地加载，离线可用；
- 站内视频为 B 站播放器 iframe、新闻与文献为外链，需要公网环境才能播放/跳转。
