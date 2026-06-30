# 公司前端开发规范

> **Claude Code 专用**：本文件是 Claude Code 在此项目中的行为约束，优先级高于 Claude 默认行为。
> 每次修改代码前，先通读相关章节。

---

## 项目速览

| 项 | 值 |
|---|---|
| 框架 | React 18 + Vite + TypeScript |
| 样式 | Tailwind CSS（Design Tokens 见下方） |
| 路由 | React Router v6 |
| 包管理 | pnpm（兼容 npm） |
| 路径别名 | `@/` → `src/` |

---

## 文件组织（强制）

```
src/
├── assets/          # 静态资源（logo.svg 等）
├── components/      # 共用组件
│   ├── AppLayout.tsx  ← 含 Header + Sidebar，所有后台页面的外壳
│   └── Logo.tsx       ← Logo 唯一入口，禁止绕过
├── pages/           # 页面组件，每个路由一个文件
├── App.tsx          # 路由配置
└── main.tsx         # 应用入口
```

**规则：**
- 新页面 → `src/pages/PageName.tsx`，然后在 `App.tsx` 的 `<AppLayout>` Route 下注册
- 共用 UI 逻辑 → `src/components/`
- 禁止在 `src/` 根目录创建页面或组件文件

---

## 新增页面的标准流程

```tsx
// 1. 创建 src/pages/MyPage.tsx
export default function MyPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-neutral-900">页面标题</h2>
      {/* 内容 */}
    </div>
  )
}

// 2. 在 App.tsx 中注册（AppLayout Route 内部）
import MyPage from '@/pages/MyPage'
// ...
<Route path="/my-page" element={<MyPage />} />

// 3. 在 AppLayout.tsx 的 navItems 数组中添加导航项
{ to: '/my-page', icon: SomeIcon, label: '页面名称' }
```

---

## Design Tokens（只用这些，禁止其他颜色）

| Token | Hex | 用途 |
|---|---|---|
| `bg-primary` / `text-primary` | `#0066CC` | 主操作、链接、选中态 |
| `hover:bg-primary-hover` | `#0052A3` | 主色 hover |
| `text-danger` / `bg-danger` | `#E53935` | 错误、删除、告警 |
| `text-success` / `bg-success` | `#10B981` | 成功状态 |
| `text-warning` / `bg-warning` | `#F59E0B` | 警告、待处理 |
| `bg-neutral-50` | `#F9FAFB` | 页面背景 |
| `border-neutral-100` / `bg-neutral-100` | `#F3F4F6` | 边框、分割线、表头背景 |
| `text-neutral-500` | `#6B7280` | 辅助文字、placeholder |
| `text-neutral-900` | `#111827` | 主文字、标题 |

**颜色硬规则（Claude Code 必须检查）：**
- ❌ 禁止裸 hex：`#0066CC`、`#1890ff` 等
- ❌ 禁止内联 style 颜色：`style={{ color: '...' }}`
- ❌ 禁止 Tailwind 内置色系：`blue-500`、`gray-700` 等（除非与上表完全等价）
- ✅ 只用上表中的 Token class

---

## 组件使用规范

### Logo
```tsx
// ✅
import Logo from '@/components/Logo'
<Logo className="h-8 w-auto" />

// ❌ 以下两种均禁止
<img src="/logo.png" />
<img src="https://cdn.example.com/logo.png" />
```

### 按钮
```tsx
// ✅ 主要操作
<button className="bg-primary hover:bg-primary-hover text-white rounded-md px-4 py-2 text-sm font-medium transition-colors">
  提交
</button>

// ✅ 次要操作
<button className="border border-neutral-100 text-neutral-500 hover:bg-neutral-50 rounded-md px-4 py-2 text-sm transition-colors">
  取消
</button>

// ✅ 危险操作
<button className="bg-danger hover:opacity-90 text-white rounded-md px-4 py-2 text-sm font-medium transition-colors">
  删除
</button>
```

### 状态徽章
```tsx
// ✅
const statusClass = {
  success: 'bg-green-100 text-success',
  warning: 'bg-yellow-100 text-warning',
  danger:  'bg-red-100 text-danger',
}
<span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass[status]}`}>
  {label}
</span>
```

### 表单输入
```tsx
// ✅
<input className="w-full rounded-md border border-neutral-100 bg-neutral-50 px-3 py-2 text-sm text-neutral-900 placeholder-neutral-500 outline-none focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/20 transition" />
```

### 卡片
```tsx
// ✅
<div className="rounded-lg border border-neutral-100 bg-white p-5 shadow-sm">
  {/* 内容 */}
</div>
```

---

## 间距 & 圆角

| 用途 | Class |
|---|---|
| 页面内边距 | `p-6` |
| 区块间距 | `space-y-6` 或 `gap-6` |
| 卡片内边距 | `p-5` |
| 输入框 | `px-3 py-2` |
| 按钮 | `px-4 py-2` 或 `px-4 py-2.5` |
| 组件圆角 | `rounded-md`（6px） |
| 卡片/面板圆角 | `rounded-lg`（8px） |

- ❌ 禁止任意值间距：`p-[13px]`、`mt-[7px]`
- ❌ 禁止 `rounded-full` 用于非圆形元素（头像、图标按钮除外）

---

## 字体

- 全局已配置 `font-sans` = Inter（英文）+ PingFang SC（中文）
- 禁止在组件内单独 `@import` 字体
- 禁止硬编码 `font-family` style

---

## Claude Code 工作习惯约定

1. **改动范围最小化** — 只改任务要求的文件，不顺手重构周边代码
2. **不造重复轮子** — 先检查 `src/components/` 是否已有可复用组件
3. **路由变更** — 改路由时同步更新 `AppLayout.tsx` 的 `navItems`
4. **类型安全** — 所有 props 必须有 TypeScript 类型，禁止 `any`（`unknown` + 类型收窄替代）
5. **不加多余注释** — 代码本身清晰时不写注释；仅在非显而易见的逻辑处写一行说明
6. **运行验证** — 修改后若涉及路由或新组件，提示用 `pnpm dev` 验证页面可访问

---

## 禁止清单（快速检查）

| 禁止 | 替代 |
|---|---|
| 裸 hex 颜色 | Design Token class |
| `style={{ color/background }}` | Tailwind class |
| `blue-500` / `gray-700` 等内置色 | Token class |
| `<img src="logo...">` | `<Logo />` 组件 |
| `any` 类型 | 明确类型或 `unknown` |
| `p-[任意值]` | `p-2 / p-4 / p-6 / p-8` |
| 在 `src/` 根目录建页面 | `src/pages/` |
| 不注册路由直接创建页面文件 | 同步更新 `App.tsx` + `navItems` |
| 手写原始 `<button>` / `<input>` | 使用 `src/components/ui/` 中的组件 |
| `hsl(var(--primary))` 等 shadcn 默认变量色 | 公司 Token class（`bg-primary` 等） |
| 直接修改 `src/components/ui/` 内部样式 | 通过 `className` prop 覆盖 |

---

## shadcn/ui 组件库

本项目已手动集成 shadcn/ui，组件位于 `src/components/ui/`。

### 已安装的组件

| 组件 | 文件 | 主要用途 |
|---|---|---|
| `<Button>` | `ui/button.tsx` | 所有可交互按钮 |
| `<Input>` | `ui/input.tsx` | 表单文本输入框 |
| `<Label>` | `ui/label.tsx` | 表单字段标签，配合 `htmlFor` 使用 |
| `<Card>` / `<CardHeader>` / `<CardContent>` / `<CardFooter>` / `<CardTitle>` / `<CardDescription>` | `ui/card.tsx` | 内容卡片容器 |
| `<Badge>` | `ui/badge.tsx` | 状态标签 |
| `<Table>` / `<TableHeader>` / `<TableBody>` / `<TableRow>` / `<TableHead>` / `<TableCell>` | `ui/table.tsx` | 数据表格 |

### Button variant 速查

| variant | size | 用途 |
|---|---|---|
| `default`（不写时） | `default` / `sm` / `lg` | 主操作，蓝底白字 |
| `outline` | — | 次要操作，白底边框 |
| `ghost` | `icon` | 图标按钮、侧边栏操作 |
| `destructive` | — | 删除 / 危险操作，红底 |
| `link` | — | 文字链接样式 |

### Badge variant 速查

`default` / `success` / `warning` / `danger` / `outline`

### cn() 工具函数

```ts
import { cn } from '@/lib/utils'

// 合并 className，自动处理 Tailwind 冲突
<div className={cn('base-class', conditional && 'extra-class', className)} />
```

**规则：在组件内合并 className 时必须使用 `cn()`，禁止手动字符串拼接。**

### 如何新增 shadcn 组件

1. 运行：`npx shadcn@latest add <component-name>`
2. 检查生成文件 —— 若出现 `hsl(var(--primary))` 等 shadcn 默认颜色，**替换为公司 Token class**（`bg-primary`、`text-danger` 等）
3. 确认无裸 hex、无 `any` 类型
4. 将新组件添加到上方"已安装的组件"表格
