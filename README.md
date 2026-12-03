# code-store-ts

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur) + [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin).

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin) to make the TypeScript language service aware of `.vue` types.

If the standalone TypeScript plugin doesn't feel fast enough to you, Volar has also implemented a [Take Over Mode](https://github.com/johnsoncodehk/volar/discussions/471#discussioncomment-1361669) that is more performant. You can enable it by the following steps:

1. Disable the built-in TypeScript Extension
    1) Run `Extensions: Show Built-in Extensions` from VSCode's command palette
    2) Find `TypeScript and JavaScript Language Features`, right click and select `Disable (Workspace)`
2. Reload the VSCode window by running `Developer: Reload Window` from the command palette.

## Customize configuration

See [Vite Configuration Reference](https://vitejs.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

## 阿里云部署

站点运行在阿里云 ECS，地址为 [demo.slowlyrich.cn](https://demo.slowlyrich.cn/)。
前端使用 History 路由，例如 `/firstFrame`。Nginx 为前端路由返回 `index.html`，支持直接打开和刷新。
Nginx 将 `/ws` 和 `/sse` 转发到由 systemd 管理的两个 Node 服务。两个服务只监听回环地址。
部署包将前端和 Node 服务分开放置，Nginx 只读取前端目录。

启用后，推送到 `main` 会触发 GitHub Actions 的 **Deploy to Alibaba Cloud ECS**，也可手动运行。
工作流使用 Node.js 24 和 `npm ci` 构建，通过 SSH 将部署包发送到 ECS。
ECS 切换版本后检查两个 Node 服务，检查失败时恢复上一版。工作流还会核对公网首页。
服务端配置和工作流位于 [`deploy/`](deploy/) 和 [`.github/workflows/deploy-ecs.yml`](.github/workflows/deploy-ecs.yml)。

在仓库的 Settings → Secrets and variables → Actions 中配置 `ECS_DEPLOY_KEY`。
对应公钥应添加到 ECS 的 `codestore-deploy` 用户，并使用 `restrict,command="/usr/local/libexec/code-store-publish"` 限制为发布命令。工作流通过 `deploy/ecs_known_hosts` 核验服务器身份。

本地生产构建仍使用 `build-only`，因为现有 `vue-tsc` 与 TypeScript 6 不兼容。
运行开发服务器时，可在两个独立终端启动示例服务。

```sh
npm run build-only -- --base /
node public/ws.js
node public/sse.js
```

下载示例通过同一个 Node HTTP 服务的 `GET /api/demo/export` 导出演示 CSV。本地启动 `node public/sse.js` 后可体验。ECS 发布时需要加载包含该接口的 `deploy/demo.nginx.conf`。
Service Worker 在浏览器里模拟 `/api/test`，`/api/submit` 暂无服务端实现。
