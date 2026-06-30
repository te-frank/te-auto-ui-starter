import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import Logo from '@/components/Logo'
import { Button } from '@/components/ui/button'
import {
  LayoutDashboard,
  ChevronLeft,
  ChevronRight,
  Bell,
  LogOut,
} from 'lucide-react'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: '仪表盘' },
  // 在此添加新导航项：{ to: '/your-page', icon: SomeIcon, label: '页面名称' }
]

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="flex h-screen bg-neutral-50 font-sans">
      {/* Sidebar */}
      <aside
        className={`
          flex flex-col bg-neutral-900 text-white transition-all duration-200
          ${collapsed ? 'w-16' : 'w-56'}
        `}
      >
        {/* Logo area */}
        <div className="flex h-16 items-center justify-between px-4 border-b border-white/10">
          {!collapsed && <Logo className="h-7 w-auto" />}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(!collapsed)}
            aria-label={collapsed ? '展开侧栏' : '收起侧栏'}
            className="ml-auto h-7 w-7 text-neutral-400 hover:bg-white/10 hover:text-white"
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </Button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 space-y-1 px-2">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors
                ${isActive
                  ? 'bg-primary text-white'
                  : 'text-neutral-400 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon size={18} className="shrink-0" />
              {!collapsed && <span className="truncate">{label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Bottom logout */}
        <div className="border-t border-white/10 p-2">
          <Button
            variant="ghost"
            className="flex w-full items-center justify-start gap-3 px-3 py-2 text-sm text-neutral-400 hover:bg-white/10 hover:text-white h-auto"
          >
            <LogOut size={18} className="shrink-0" />
            {!collapsed && <span>退出登录</span>}
          </Button>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-neutral-100 bg-white px-6">
          <h1 className="text-sm font-medium text-neutral-500">管理后台</h1>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative text-neutral-500 hover:text-neutral-900">
              <Bell size={18} />
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-danger" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary text-white text-xs font-semibold flex items-center justify-center">
                A
              </div>
              <span className="text-sm font-medium text-neutral-900">Admin</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
