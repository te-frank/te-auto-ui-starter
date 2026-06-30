# 公司前端开发规范

> 本文件由 GitHub Copilot 自动读取，请勿删除。

## 技术栈（不要替换）
- React 18 + Vite + TypeScript + Tailwind CSS
- React Router v6
- 包管理：pnpm（兼容 npm）

## 必须遵守

### 颜色
- ✅ 只能用 Tailwind 配置好的语义色：`primary` / `primary-hover` / `danger` / `success` / `warning` / `neutral-50` / `neutral-100` / `neutral-500` / `neutral-900`
- ❌ 禁止裸 hex 颜色，禁止 `style={{ color: '#xxx' }}`

### Logo
- ✅ 始终使用 `<Logo />` 组件（`src/components/Logo.tsx`）
- ❌ 禁止直接引入图片或网络图片

### 文件组织
- ✅ 新页面放 `src/pages/`，组件放 `src/components/`
- ✅ 整体框架用 `<AppLayout>` 包裹

### 间距和圆角
- ✅ 圆角：`rounded-md`（6px）/ `rounded-lg`（8px）
- ✅ 间距：4 倍数（`p-2 p-4 p-6 p-8`）
- ❌ 禁止任意值（`p-[13px]`）

## 代码示例

```tsx
// ✅ 正确
<button className="bg-primary hover:bg-primary-hover text-white rounded-md px-4 py-2">提交</button>
// ❌ 错误
<button style={{ background: '#1890ff' }}>提交</button>

// ✅ 正确
import Logo from '@/components/Logo'
<Logo className="h-8 w-auto" />
```
