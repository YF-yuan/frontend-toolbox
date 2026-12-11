# 前端工具箱

支持在线、离线使用的 Windows 桌面前端代码工具箱。当前已初始化 Electron + Vue 3 + TypeScript + Naive UI 桌面工程，使用 electron-vite 开发构建、electron-builder 打包、pnpm 管理依赖。

目前仅保留首页、功能库和设置页的空路由入口，以及获取应用信息的受限 IPC 接口，未实现页面 UI 和业务功能。SQLite、代码维护、导入导出、账号和服务端同步尚未实现，完整产品范围见开发文档。

## 本地开发

环境要求：Node.js 22.18+（22.x）或 24+、pnpm 10。首次安装依赖需要联网；安装后的桌面基础页面不依赖远端资源。

```sh
pnpm install
pnpm dev
```

所有命令在仓库根目录运行：

| 命令                | 用途                                        |
| ------------------- | ------------------------------------------- |
| `pnpm dev`          | 启动 Electron，页面热更新                   |
| `pnpm typecheck`    | 检查主进程、preload 和 Vue 页面类型         |
| `pnpm build`        | 完整校验通过后构建到 `out/`                 |
| `pnpm start`        | 运行已构建的桌面应用，需先执行 build        |
| `pnpm run pack`     | 构建并生成 Windows x64 免安装目录           |
| `pnpm dist:win`     | 构建并生成 Windows x64 NSIS 安装包          |
| `pnpm lint`         | 使用 ESLint 检查 Vue、TypeScript 和配置文件 |
| `pnpm lint:fix`     | 自动修复 ESLint 可修复的问题                |
| `pnpm format`       | 使用 Prettier 格式化工程文件                |
| `pnpm format:check` | 检查工程文件格式                            |
| `pnpm verify`       | 依次执行 ESLint、格式检查和类型检查         |

ESLint 配置位于 `eslint.config.js`，使用 JavaScript、TypeScript 和 Vue 推荐规则，按渲染进程与 Node.js 环境配置全局变量，允许路由页面使用 `index.vue` 命名，并忽略依赖和构建产物。代码格式由 Prettier 统一管理，类型检查使用 `pnpm typecheck`。

构建、打包和 Git 提交前必须通过 `pnpm verify`。`pnpm build` 会先执行校验，`pnpm run pack` 和 `pnpm dist:win` 通过调用 build 复用校验流程；任一检查失败即停止。Git 提交使用 Husky 的 pre-commit 钩子执行相同的全量检查，不自动修改或暂存文件。首次安装依赖时会自动安装钩子，已有依赖的工作区可执行 `pnpm prepare` 启用。

打包产物位于 `release/`。安装包尚未配置代码签名，首次打包可能需要下载 Electron 和打包工具。

渲染进程采用 Composition API、`<script setup lang="ts">` 和 Hash 路由，Naive UI 按组件导入并统一配置中文与主题。主进程负责窗口和系统能力，preload 仅通过 `window.desktop` 暴露具体方法，不暴露通用 IPC、Node.js 或文件系统访问；已开启上下文隔离、渲染进程沙箱和 CSP。

## 开发文档

- [开发设计文档](docs/开发设计文档.md)：产品范围、页面交互、权限、离线维护、多人同步、数据模型和验收标准。
- [批量导入文件格式说明](docs/批量导入文件格式说明.md)：字段、图标与分类、重复导入规则和处理流程。
- [批量导入示例](docs/功能块批量导入示例.json)：防抖、节流、数组去重和文件大小格式化。
- [批量导入 JSON Schema](docs/功能块批量导入.schema.json)：机器可读的结构校验规则。

## UI 设计

设计图尺寸均为 1920×1080。当前图稿用于确认视觉与主体布局，完整在线 / 离线同步交互以开发文档为准。

- [首页](ui/01-首页.png)
- [功能库](ui/02-功能库.png)
- [功能详情](ui/03-功能详情.png)
- [UI 生成提示词](ui/UI生成提示词.md)

## 目录

```text
electron/
  main/       应用生命周期、窗口和 IPC 处理
  preload/    渲染进程可用的受限桌面接口
  shared/     桌面接口类型和通道定义
src/
  assets/     全局样式和本地资源
  views/      首页、功能库、设置的空路由入口
  router/     Hash 路由
  theme.ts    Naive UI 主题配置
docs/    开发文档、导入规范、示例及校验文件
ui/      UI 设计图及生成提示词
```

文件仅保留当前内容，历史由 Git 维护，不另存带版本号的文档副本。JSON 中的 schemaVersion 和同步 protocolVersion 属于机器兼容协议，继续保留，不承担文档历史管理功能。
