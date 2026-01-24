# Project Development Guide

> 本项目是一个 **基于 React + Vite +
> TypeScript 的生产级前端项目模板**，内置完整的工程规范、提交规范和代码质量保障机制。
> **请在开始开发前完整阅读本文档。**

---

## 📦 技术栈

- React 19
- TypeScript
- Vite
- pnpm
- ESLint + Prettier
- Husky + lint-staged + commitlint

---

## 🚀 环境要求

### Node & 包管理器

> **必须满足以下版本要求，否则可能无法正常开发**

- Node.js >= 18
- pnpm >= 8

推荐使用 nvm 管理 Node 版本：

```bash
nvm use
```

---

## 📥 安装依赖

```bash
pnpm install
```

---

## 🧑‍💻 本地开发

```bash
pnpm dev
```

---

## 🧱 项目目录结构

```txt
src/
├─ api/          # 接口请求层
├─ components/   # 通用组件（无业务逻辑）
├─ hooks/        # 自定义 hooks
├─ layouts/      # 页面布局
├─ pages/        # 页面级组件
├─ router/       # 路由配置
├─ store/        # 全局状态
├─ styles/       # 全局样式
├─ types/        # TypeScript 类型定义
├─ utils/        # 工具函数
├─ App.tsx
└─ main.tsx
```

### 目录使用约定

- ❌ 禁止在 `components` 中写业务逻辑
- ❌ 禁止页面直接请求 API
- ✅ 页面逻辑必须通过 `hooks` + `api`
- ✅ 通用逻辑优先抽成 hooks

---

## ✍️ Git 提交规范（强制）

本项目使用 **Husky + commitlint** 强制校验提交信息。  
**不符合规范的提交将被拒绝。**

### 提交格式

```txt
<type>(<scope>): <subject>
```

### 示例

```bash
feat: add login page
fix(auth): fix token refresh issue
refactor(router): simplify route guard logic
```

### type 类型说明

| type     | 说明               |
| -------- | ------------------ |
| feat     | 新功能             |
| fix      | 修复 bug           |
| docs     | 文档               |
| style    | 代码格式           |
| refactor | 重构               |
| perf     | 性能优化           |
| test     | 测试               |
| chore    | 构建 / 配置 / 工具 |

❌ 禁止使用：update / modify / change

### subject 规范

- 使用英文
- 祈使句
- 首字母小写
- 不加句号
- 不超过 72 个字符

---

## 🪝 Git Hooks 说明

### pre-commit

- ESLint
- Prettier
- 仅检查暂存区文件

### commit-msg

- 校验提交信息格式

### pre-push

- 执行 `pnpm lint`

---

## 🧹 代码规范

```bash
pnpm lint
pnpm format
```

- 禁止提交 ESLint 报错代码
- Prettier 仅负责格式，不负责逻辑

---

## 🧠 TypeScript 约定

- 启用 strict 模式
- 禁止滥用 any
- 公共类型放在 `src/types`
- 业务类型显式 import

---

## 🔀 分支管理策略

```txt
main
feature/*
fix/*
chore/*
```

---

## 📌 开发约定

- ❌ 页面中禁止直接写复杂业务逻辑
- ❌ 组件中禁止直接操作 localStorage / token
- ✅ 业务逻辑统一放入 hooks
- ✅ API 请求统一由 api 层管理

---

## 🧾 总结

> **规范不是限制开发，而是为了让项目在多人协作和长期维护中保持可控。欢迎提建议**

---
