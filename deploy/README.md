# Cloudflare Workers 部署

此项目使用 Next.js 静态导出，构建产物为 `out/`，不是 `.next/`。仓库中的 `wrangler.jsonc` 将 `out/` 作为 Workers 静态资源发布，无需 OpenNext 或服务器端 Worker 代码；不存在的路径使用导出的 `404.html` 返回 404。

Cloudflare Workers Builds 设置：

- 构建命令：`pnpm run build`
- 部署命令：`pnpm run deploy`
- Worker 名称：`playstats`（与 `wrangler.jsonc` 一致）
- 如界面要求填写构建输出目录，使用 `out`。

Wrangler 已作为开发依赖锁定，`pnpm-workspace.yaml` 的 `allowBuilds` 允许 `esbuild`、`workerd` 和 `sharp` 的安装脚本，避免非交互 CI 中出现 `ERR_PNPM_IGNORED_BUILDS`。不要在部署阶段自动迁移或安装依赖。

本地构建与预览：

```sh
pnpm install --frozen-lockfile
pnpm run build
pnpm run preview
```

已配置 Cloudflare 认证后，使用 `pnpm run deploy` 发布。仅验证配置时使用 `pnpm exec wrangler deploy --dry-run`。

Workers 的默认域名与 Pages 的 `playstats.pages.dev` 不同。若正式站点地址发生变化，构建前设置 `NEXT_PUBLIC_SITE_URL` 为实际域名，确保 canonical、robots.txt、sitemap.xml 与分享信息使用正确地址。

# VPS 部署准备

服务器地址和 SSH 账号仅在部署时通过本地配置提供，不写入仓库。部署前确认域名、现有 Web 服务及站点目录。

此项目使用 Next.js 静态导出，Nginx 直接服务 `out/`。不需要 PM2、`next start` 或服务器端 Node.js 进程。

## 本地构建

```sh
pnpm install --frozen-lockfile
pnpm run build:webpack
COPYFILE_DISABLE=1 tar -czf /tmp/playstats-web.tar.gz -C out .
shasum -a 256 /tmp/playstats-web.tar.gz
```

使用已经验证可用的 Webpack 构建，规避本地沙箱中的 Turbopack 端口限制。下载链接默认已写入 `src/config.ts`，也可在构建前设置 `.env.local`。

## 服务器准备

1. 确认 SSH 登录账号和密钥、Nginx 是否已安装、80/443 端口上现有服务，以及域名的 DNS 记录。
2. 将压缩包上传到服务器临时目录，校验 SHA-256，再解压至新的版本目录，例如 `/var/www/playstats/releases/<commit>/`。
3. 将 `/var/www/playstats/current` 指向新版本目录。保留上一版目录及链接目标，便于回滚。
4. 根据服务器实际环境，将 `nginx.conf.example` 设置为独立站点配置，替换域名和站点路径；不要覆盖已有站点或默认配置。
5. 执行 `nginx -t`，通过后 reload Nginx。
6. 域名解析生效后，使用服务器现有的证书管理方式配置 HTTPS，并将 HTTP 重定向到 HTTPS。

## 上线验证

- 首页、App 图标和截图返回 200，不存在的路径返回 404。
- App Store / TestFlight 指向正确地址。
- 中英文、三种设备预览、截图横向滚动和亮暗外观正常。
- 验证域名的 HTTPS 证书和 HTTP 跳转。

## 回滚

将 `current` 链接恢复至上一版目录。保留或恢复与该版本匹配的 Nginx 配置；配置有变更时先 `nginx -t`，再 reload。不要删除正在使用或用于回滚的版本目录。

## SEO 与分享预览

默认正式地址为 `https://playstats.pages.dev`。更换域名时，在构建前设置 `NEXT_PUBLIC_SITE_URL`（参考 `.env.example`）；canonical、robots.txt、sitemap.xml、Open Graph、Twitter Card 和结构化数据会使用同一个地址。

- 标题与描述在静态 HTML 中输出，语言切换后更新浏览器标题和描述。
- 分享图片为 `public/og-image-v6.jpg`（轻量 JPG，旧 PNG 地址仍保留），尺寸 1200 × 630；分享卡片默认使用中文描述。
- Logo 与 favicon 使用透明矢量图，SVG favicon 自动适配浏览器的亮暗配色，并提供透明 PNG、ICO 和 Apple Touch Icon。
- JSON-LD 包含 WebSite 与 MobileApplication 的真实应用信息；未添加未核实的评分或价格。

发布后可向搜索引擎提交 `https://playstats.pages.dev/sitemap.xml`。社交平台的旧预览可能需要刷新其缓存。

Telegram 使用静态 HTML 内的 Open Graph 信息，不依赖 JavaScript。部署完成后可发送 `https://playstats.pages.dev/?preview=6` 测试新链接的预览；已发送的链接可能仍使用 Telegram 的缓存。若新链接也没有预览，需检查正式站点与图片是否能被公开抓取，以及 Cloudflare 的访问或机器人拦截设置。

## 网站语言

支持简体中文、繁體中文和 English。首次访问按浏览器语言偏好列表选择首个支持的语言：`zh-Hans`、大陆与新加坡中文使用简中；`zh-Hant`、台湾、香港与澳门中文使用繁中；无法匹配时使用英语。明确的字形偏好优先于地区。手动选择保存在 `playstats-language` 中，后续访问优先采用；自动识别结果不写入存储。

静态 HTML 默认使用英语，浏览器识别后同步更新页面内容、标题、描述和 `lang`。分享卡片仍使用既有中文预览。繁中页面的 iPhone 与 iPad 预览均使用英语版 App 截图，文案仍使用繁中。繁中使用本地加载的霞鹜文楷 TC 字体子集，简中和英语使用得意黑；字体来源、许可和子集更新方式见 `public/fonts/README.md`。

## Google 搜索和点击统计

构建前将正式站点地址写入 `NEXT_PUBLIC_SITE_URL`。使用 Google Search Console 的网址前缀资源时，将 HTML 验证标签的 content 值填入 `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`。部署后完成验证并提交 `/sitemap.xml`。网域资源需要 DNS 验证。

如需启用 Google Analytics 4，将网站数据流的衡量 ID 填入 `NEXT_PUBLIC_GA_ID`，例如 `G-XXXXXXXXXX`。留空时不加载统计。配置后，网站仅在访客同意后加载 Google 标签。访客可在页底更改选择。启用前请核对隐私披露和 Google Analytics 数据保留设置。

在 GA4 实时报告中检查 `app_store_click`、`testflight_click`、`telegram_click`、`screenshot_view` 和 `language_switch`。前两项统计外链点击，实际下载量请查看 App Store Connect。

## App Store 截图和发布检查

执行 `pnpm sync:screenshots` 可按美国、中国大陆和台湾地区商店的顺序刷新 iPhone、iPad 和 Apple Watch 图片。检查 `src/lib/store.json`、图注和图片尺寸后，将清单与 `public/assets/screenshots/store/` 一起提交。遇到未知的截图名称时，同步会停止以避免图文错配。常规构建使用已提交的图片。

`pnpm build` 导出后会自动运行 `node scripts/check-seo.mjs`，检查页面标题、规范网址、语言链接、结构化数据和截图文件。

使用 Bing 网站管理员工具的 HTML 标签验证时，在构建环境的 `NEXT_PUBLIC_BING_SITE_VERIFICATION` 中填写 msvalidate.01 标签的 content 值。发布后在 Bing 完成验证并提交站点地图。

运行 `pnpm check:live` 检查公开站点的规范网址、抓取指令和指南访问情况。脚本使用环境变量 NEXT_PUBLIC_SITE_URL，默认检查 https://playstats.pages.dev。模拟爬虫标识只能验证 HTTP 响应，实际索引情况请查看搜索平台报告。

`pnpm sync:screenshots --watch-only` 仅同步 Apple Watch。同步截图后运行 `pnpm prepare:images` 并一起提交 `public/previews` 中的 WebP 预览图，原图用于打开大图和搜索索引。
