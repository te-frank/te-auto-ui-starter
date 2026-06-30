# te-auto-ui-starter

> 公司内部前端起手模板，统一 UI 规范，同时作为 AI 编码工具的上下文基础。

## 项目目的

1. **统一前端风格** — 所有新项目从此模板 clone，开箱即用公司 Design Token、shadcn/ui 组件和布局
2. **AI 友好** — `AGENTS.md` / `.github/copilot-instructions.md` 让 Claude Code、GitHub Copilot 自动遵守公司规范，减少 code review 中的格式问题

## 快速启动

```bash
pnpm i && pnpm dev
```

访问 http://localhost:5173，默认跳转登录页，输入任意用户名/密码后进入仪表盘。

## 在新项目中使用

```bash
# 1. Clone 模板
git clone <this-repo-url> my-new-project
cd my-new-project

# 2. 删除原 git 历史，初始化新仓库
rm -rf .git && git init

# 3. 按需修改
# - package.json → "name" 字段
# - index.html → <title> 标签
# - src/assets/logo.svg → 替换成公司 Logo
# - tailwind.config.js → primary 主题色

# 4. 启动
pnpm i && pnpm dev
```

## 项目结构

```
te-auto-ui-starter/
├── src/
│   ├── assets/
│   │   └── logo.svg              # 占位 Logo，替换成公司 Logo
│   ├── components/
│   │   ├── ui/                   # shadcn/ui 组件（button, input, card, badge, table, label）
│   │   ├── AppLayout.tsx         # Header + Sidebar 整体布局
│   │   └── Logo.tsx              # Logo 组件（唯一引用 Logo 的入口）
│   ├── lib/
│   │   └── utils.ts              # cn() 工具函数
│   ├── pages/
│   │   ├── Login.tsx             # 登录页示例
│   │   └── Dashboard.tsx         # 仪表盘示例（卡片 + 表格）
│   ├── App.tsx                   # 路由配置
│   ├── main.tsx                  # 应用入口
│   └── index.css                 # Tailwind + CSS 变量
├── components.json               # shadcn/ui 配置
├── tailwind.config.js            # Design Tokens
├── AGENTS.md                     # AI 编码规范（Claude Code 读取）
└── .github/
    └── copilot-instructions.md   # AI 编码规范（GitHub Copilot 读取）
```

## Design Tokens

修改主题色只需编辑 `tailwind.config.js`：

```js
primary: { DEFAULT: '#E98300', hover: '#2E4957' },  // ← 改这里
```

## AI 工具说明

| 工具 | 读取的规范文件 |
|---|---|
| **Claude Code** | `AGENTS.md` |
| **GitHub Copilot** | `.github/copilot-instructions.md` |

## 技术栈

| 库 | 版本 | 用途 |
|---|---|---|
| React | 18 | UI 框架 |
| Vite | 5 | 构建工具 |
| TypeScript | 5 | 类型安全 |
| Tailwind CSS | 3 | 样式（含 Design Tokens） |
| shadcn/ui | — | 基础 UI 组件库 |
| React Router | 6 | 路由 |
| lucide-react | latest | 图标库 |
