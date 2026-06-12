import { useEffect, useState } from 'react';
import {
  School,
  Cpu,
  AlertTriangle,
  Zap,
  Users,
  Building2,
  DoorOpen,
  Bell,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { api } from '../api/client';
import { ViewBar } from '../components/layout/ViewBar';
import { StatCard } from '../components/ui/StatCard';
import { Badge, statusBadge } from '../components/ui/Badge';
import toast from 'react-hot-toast';

const CHART_COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

export function DashboardPage() {
  const [stats, setStats] = useState({
    schools: 0,
    buildings: 0,
    classrooms: 0,
    devices: 0,
    alerts: 0,
    users: 0,
    energyKwh: 0,
    notifications: 0,
  });
  const [energyData, setEnergyData] = useState<{ date: string; kwh: number; cost: number }[]>([]);
  const [deviceStatus, setDeviceStatus] = useState<{ name: string; value: number }[]>([]);
  const [alertSeverity, setAlertSeverity] = useState<{ name: string; value: number }[]>([]);
  const [occupancyData, setOccupancyData] = useState<{ time: string; count: number }[]>([]);
  const [recentAlerts, setRecentAlerts] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [
          schools,
          buildings,
          classrooms,
          devices,
          alerts,
          users,
          energyLogs,
          occupancyLogs,
          notifications,
        ] = await Promise.all([
          api.getAll('/api/schools'),
          api.getAll('/api/buildings'),
          api.getAll('/api/classrooms'),
          api.getAll<Record<string, unknown>>('/api/devices'),
          api.getAll<Record<string, unknown>>('/api/alerts'),
          api.getAll('/api/users'),
          api.getAll<Record<string, unknown>>('/api/energy-logs'),
          api.getAll<Record<string, unknown>>('/api/occupancy-logs'),
          api.getAll('/api/notifications'),
        ]);

        const totalKwh = energyLogs.reduce(
          (sum, log) => sum + (Number(log.kwh_consumed) || 0),
          0
        );

        setStats({
          schools: schools.length,
          buildings: buildings.length,
          classrooms: classrooms.length,
          devices: devices.length,
          alerts: alerts.filter((a) => !a.resolved).length,
          users: users.length,
          energyKwh: Math.round(totalKwh * 100) / 100,
          notifications: (notifications as Record<string, unknown>[]).filter((n) => !n.is_read).length,
        });

        const statusCounts: Record<string, number> = {};
        devices.forEach((d) => {
          const s = String(d.status || 'unknown');
          statusCounts[s] = (statusCounts[s] || 0) + 1;
        });
        setDeviceStatus(
          Object.entries(statusCounts).map(([name, value]) => ({
            name: name.charAt(0).toUpperCase() + name.slice(1),
            value,
          }))
        );

        const severityCounts: Record<string, number> = {};
        alerts.forEach((a) => {
          const s = String(a.severity || 'unknown');
          severityCounts[s] = (severityCounts[s] || 0) + 1;
        });
        setAlertSeverity(
          Object.entries(severityCounts).map(([name, value]) => ({
            name: name.charAt(0).toUpperCase() + name.slice(1),
            value,
          }))
        );

        const energyByDate: Record<string, { kwh: number; cost: number }> = {};
        energyLogs.forEach((log) => {
          const date = log.recorded_at
            ? new Date(String(log.recorded_at)).toLocaleDateString('en', { month: 'short', day: 'numeric' })
            : 'Unknown';
          if (!energyByDate[date]) energyByDate[date] = { kwh: 0, cost: 0 };
          energyByDate[date].kwh += Number(log.kwh_consumed) || 0;
          energyByDate[date].cost += Number(log.cost_amount) || 0;
        });
        setEnergyData(
          Object.entries(energyByDate)
            .slice(-7)
            .map(([date, data]) => ({ date, ...data }))
        );

        const occByTime: Record<string, number> = {};
        occupancyLogs.slice(-20).forEach((log) => {
          const time = log.recorded_at
            ? new Date(String(log.recorded_at)).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })
            : 'N/A';
          occByTime[time] = Number(log.student_count) || 0;
        });
        setOccupancyData(
          Object.entries(occByTime).map(([time, count]) => ({ time, count }))
        );

        setRecentAlerts(
          [...alerts]
            .sort((a, b) => new Date(String(b.created_at)).getTime() - new Date(String(a.created_at)).getTime())
            .slice(0, 5)
        );
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    }
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div>
      <ViewBar
        title="Dashboard"
        subtitle="Real-time overview of your smart classroom monitoring system"
        breadcrumbs={[{ label: 'Dashboard' }]}
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Schools" value={stats.schools} icon={School} iconColor="bg-indigo-500" />
        <StatCard title="Buildings" value={stats.buildings} icon={Building2} iconColor="bg-violet-500" />
        <StatCard title="Classrooms" value={stats.classrooms} icon={DoorOpen} iconColor="bg-cyan-500" />
        <StatCard title="Devices" value={stats.devices} icon={Cpu} iconColor="bg-emerald-500" />
        <StatCard
          title="Active Alerts"
          value={stats.alerts}
          change={stats.alerts > 0 ? 'Needs attention' : 'All clear'}
          changeType={stats.alerts > 0 ? 'negative' : 'positive'}
          icon={AlertTriangle}
          iconColor="bg-amber-500"
        />
        <StatCard title="Total Energy (kWh)" value={stats.energyKwh} icon={Zap} iconColor="bg-yellow-500" />
        <StatCard title="Users" value={stats.users} icon={Users} iconColor="bg-blue-500" />
        <StatCard
          title="Unread Notifications"
          value={stats.notifications}
          icon={Bell}
          iconColor="bg-rose-500"
        />
      </div>

      <div className="mb-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800/50">
          <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">Energy Consumption</h3>
          {energyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={energyData}>
                <defs>
                  <linearGradient id="kwhGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
                <XAxis dataKey="date" className="text-xs" tick={{ fill: '#94a3b8' }} />
                <YAxis className="text-xs" tick={{ fill: '#94a3b8' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--tooltip-bg, #1e293b)',
                    border: 'none',
                    borderRadius: '12px',
                    color: '#fff',
                  }}
                />
                <Area type="monotone" dataKey="kwh" stroke="#6366f1" fill="url(#kwhGrad)" strokeWidth={2} name="kWh" />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <p className="py-12 text-center text-slate-500">No energy data available</p>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800/50">
          <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">Occupancy Trends</h3>
          {occupancyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={occupancyData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
                <XAxis dataKey="time" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <YAxis tick={{ fill: '#94a3b8' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: 'none',
                    borderRadius: '12px',
                    color: '#fff',
                  }}
                />
                <Bar dataKey="count" fill="#8b5cf6" radius={[6, 6, 0, 0]} name="Students" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="py-12 text-center text-slate-500">No occupancy data available</p>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800/50">
          <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">Device Status</h3>
          {deviceStatus.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={deviceStatus}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={4}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                >
                  {deviceStatus.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="py-12 text-center text-slate-500">No devices registered</p>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800/50">
          <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">Alerts by Severity</h3>
          {alertSeverity.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={alertSeverity} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
                <XAxis type="number" tick={{ fill: '#94a3b8' }} />
                <YAxis type="category" dataKey="name" tick={{ fill: '#94a3b8' }} width={80} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: 'none',
                    borderRadius: '12px',
                    color: '#fff',
                  }}
                />
                <Bar dataKey="value" fill="#f59e0b" radius={[0, 6, 6, 0]} name="Alerts" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="py-12 text-center text-slate-500">No alerts recorded</p>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800/50">
        <div className="border-b border-slate-200 px-6 py-4 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recent Alerts</h3>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-700">
          {recentAlerts.length === 0 ? (
            <p className="px-6 py-8 text-center text-slate-500">No alerts to display</p>
          ) : (
            recentAlerts.map((alert) => {
              const { variant, label } = statusBadge(alert.severity);
              return (
                <div key={String(alert.id)} className="flex items-center justify-between px-6 py-4">
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">{String(alert.message)}</p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {String(alert.type)} · {alert.created_at ? new Date(String(alert.created_at)).toLocaleString() : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={variant}>{label}</Badge>
                    {alert.resolved ? (
                      <Badge variant="success">Resolved</Badge>
                    ) : (
                      <Badge variant="danger">Open</Badge>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
