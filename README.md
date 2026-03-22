# Shelf Starter

适合外包接单模式的全栈基础框架，目标是 **复用性、交付速度、长期维护成本** 三者平衡。

## 技术栈

- `apps/web`: Nuxt 3 官网前台示例页
- `apps/admin`: Vue 3 + Vite + Element Plus 管理后台示例，已接通页面权限/按钮权限
- `apps/api`: NestJS + Prisma + PostgreSQL + Redis API
- `packages/shared`: 通用类型、枚举、权限定义
- `packages/sdk`: 第三方接口封装示例

> 说明：本仓库先完成了你要的主力工作区结构、权限骨架、Docker 一键部署与 API 联调测试。后台界面风格参考 Vben Admin 的常见布局与接单场景；如果你后续要完全替换成官方 Vben Admin 5 全量脚手架，可以在 `apps/admin` 基础上继续迁移。

## 目录介绍

```text
.
├─ apps/
│  ├─ web/                # Nuxt 官网前台
│  ├─ admin/              # Vue3 管理后台
│  └─ api/                # NestJS API
├─ packages/
│  ├─ shared/             # 通用类型、权限码、枚举
│  └─ sdk/                # 常用第三方接口 SDK 封装
├─ docker-compose.yml     # 一键部署 postgres/redis/api/web/admin
├─ pnpm-workspace.yaml    # Monorepo workspace 配置
└─ tsconfig.base.json     # 全局 TS 基础配置
```

## 关键文件介绍

- `docker-compose.yml`：本地/演示环境统一启动 PostgreSQL、Redis、API、前台、后台。
- `apps/api/prisma/schema.prisma`：用户、角色、权限、关联表的数据模型。
- `apps/api/prisma/seed.ts`：初始化权限、超级管理员、演示账号。
- `apps/api/src/health/health.controller.ts`：验证 PostgreSQL + Redis 是否都联通。
- `apps/admin/src/router/index.ts`：页面权限路由守卫。
- `apps/admin/src/components/PermissionButton.vue`：按钮级别权限控制。
- `packages/shared/src/index.ts`：统一权限码与共享类型。
- `packages/sdk/src/index.ts`：第三方接口统一封装入口。

## 启动方式

### 1. 安装依赖

```bash
pnpm install
```

### 2. 启动基础设施

```bash
docker compose up -d postgres redis
```

### 3. 执行 Prisma 迁移 + 种子数据

```bash
pnpm --filter @shelf/api prisma migrate dev --name init
pnpm --filter @shelf/api seed
```

### 4. 本地开发

```bash
pnpm dev:web
pnpm dev:admin
pnpm dev:api
```

### 5. Docker 一键拉起整套服务

```bash
docker compose up --build
```

## 权限示例说明

- 页面权限：后台路由使用 `meta.permission` 控制页面访问。
- 按钮权限：`PermissionButton` 组件根据当前用户权限码控制按钮展示。
- 接口联调：角色列表和演示用户信息都来自 `apps/api`，不是写死在前端。

## 当前演示账号

- 邮箱：`demo@shelf.local`
- 角色：`super-admin`

