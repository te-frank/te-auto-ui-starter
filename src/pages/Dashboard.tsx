import { TrendingUp, Users, ShoppingCart, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge, type BadgeProps } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

const statCards = [
  { title: '总用户数', value: '12,486', delta: '+8.2%', positive: true, icon: Users, bg: 'bg-primary/10', iconColor: 'text-primary' },
  { title: '本月订单', value: '3,294', delta: '+12.5%', positive: true, icon: ShoppingCart, bg: 'bg-success/10', iconColor: 'text-success' },
  { title: '营收（万元）', value: '¥ 84.7', delta: '+3.1%', positive: true, icon: TrendingUp, bg: 'bg-warning/10', iconColor: 'text-warning' },
  { title: '待处理告警', value: '17', delta: '+4', positive: false, icon: AlertCircle, bg: 'bg-danger/10', iconColor: 'text-danger' },
]

type OrderStatus = 'success' | 'pending' | 'danger'

const tableData: Array<{
  id: string
  user: string
  amount: string
  status: OrderStatus
  time: string
}> = [
  { id: 'ORD-001', user: '张三', amount: '¥ 1,200', status: 'success', time: '2026-06-30 09:12' },
  { id: 'ORD-002', user: '李四', amount: '¥ 860', status: 'pending', time: '2026-06-30 09:45' },
  { id: 'ORD-003', user: '王五', amount: '¥ 3,400', status: 'success', time: '2026-06-30 10:03' },
  { id: 'ORD-004', user: '赵六', amount: '¥ 220', status: 'danger', time: '2026-06-30 10:22' },
  { id: 'ORD-005', user: '陈七', amount: '¥ 5,600', status: 'success', time: '2026-06-30 10:58' },
]

const statusLabel: Record<OrderStatus, string> = {
  success: '已完成',
  pending: '处理中',
  danger: '已失败',
}

const statusToVariant: Record<OrderStatus, BadgeProps['variant']> = {
  success: 'success',
  pending: 'warning',
  danger: 'danger',
}

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-neutral-900">仪表盘</h2>
        <p className="mt-1 text-sm text-neutral-500">欢迎回来，以下是今日概览</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map(({ title, value, delta, positive, icon: Icon, bg, iconColor }) => (
          <Card key={title}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-neutral-500">{title}</p>
                  <p className="mt-1 text-2xl font-semibold text-neutral-900">{value}</p>
                  <p className={`mt-1 text-xs font-medium ${positive ? 'text-success' : 'text-danger'}`}>
                    {delta} 较上月
                  </p>
                </div>
                <div className={`rounded-lg p-2.5 ${bg}`}>
                  <Icon size={20} className={iconColor} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0 border-b border-neutral-100 px-6 py-4">
          <h3 className="text-sm font-semibold text-neutral-900">最近订单</h3>
          <Button variant="outline" size="sm">查看全部</Button>
        </CardHeader>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>订单编号</TableHead>
              <TableHead>用户</TableHead>
              <TableHead>金额</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>时间</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tableData.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="font-mono text-xs">{row.id}</TableCell>
                <TableCell>{row.user}</TableCell>
                <TableCell className="font-medium">{row.amount}</TableCell>
                <TableCell>
                  <Badge variant={statusToVariant[row.status]}>
                    {statusLabel[row.status]}
                  </Badge>
                </TableCell>
                <TableCell className="text-neutral-500">{row.time}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}
