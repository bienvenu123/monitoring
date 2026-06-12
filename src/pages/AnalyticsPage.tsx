import { useEffect, useState } from 'react';
import {
  LineChart,
  Line,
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
  ComposedChart,
  Area,
} from 'recharts';
import { ViewBar } from '../components/layout/ViewBar';
import { StatCard } from '../components/ui/StatCard';
import { api } from '../api/client';
import toast from 'react-hot-toast';
import { Zap, TrendingDown, Activity, DollarSign } from 'lucide-react';

const COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];

export function AnalyticsPage() {
  const [loading, setLoading] = useState(true);
  const [energyTrend, setEnergyTrend] = useState<{ month: string; kwh: number; cost: number }[]>([]);
  const [deviceTypes, setDeviceTypes] = useState<{ type: string; count: number }[]>([]);
  const [alertTypes, setAlertTypes] = useState<{ type: string; count: number }[]>([]);
  const [occupancyTrend, setOccupancyTrend] = useState<{ date: string; avg: number; max: number }[]>([]);
  const [controlActions, setControlActions] = useState<{ action: string; count: number }[]>([]);
  const [summary, setSummary] = useState({ totalKwh: 0, totalCost: 0, avgOccupancy: 0, savings: 0 });

  useEffect(() => {
    async function load() {
      try {
        const [energyLogs, devices, alerts, occupancyLogs, controlLogs, reports] =
          await Promise.all([
            api.getAll<Record<string, unknown>>('/api/energy-logs'),
            api.getAll<Record<string, unknown>>('/api/devices'),
            api.getAll<Record<string, unknown>>('/api/alerts'),
            api.getAll<Record<string, unknown>>('/api/occupancy-logs'),
            api.getAll<Record<string, unknown>>('/api/device-control-logs'),
            api.getAll<Record<string, unknown>>('/api/reports'),
          ]);

        const energyByMonth: Record<string, { kwh: number; cost: number }> = {};
        let totalKwh = 0;
        let totalCost = 0;
        energyLogs.forEach((log) => {
          const kwh = Number(log.kwh_consumed) || 0;
          const cost = Number(log.cost_amount) || 0;
          totalKwh += kwh;
          totalCost += cost;
          const month = log.recorded_at
            ? new Date(String(log.recorded_at)).toLocaleDateString('en', { month: 'short', year: '2-digit' })
            : 'Unknown';
          if (!energyByMonth[month]) energyByMonth[month] = { kwh: 0, cost: 0 };
          energyByMonth[month].kwh += kwh;
          energyByMonth[month].cost += cost;
        });
        setEnergyTrend(Object.entries(energyByMonth).map(([month, d]) => ({ month, ...d })));

        const typeCounts: Record<string, number> = {};
        devices.forEach((d) => {
          const t = String(d.type || 'unknown');
          typeCounts[t] = (typeCounts[t] || 0) + 1;
        });
        setDeviceTypes(Object.entries(typeCounts).map(([type, count]) => ({ type, count })));

        const alertCounts: Record<string, number> = {};
        alerts.forEach((a) => {
          const t = String(a.type || 'unknown');
          alertCounts[t] = (alertCounts[t] || 0) + 1;
        });
        setAlertTypes(Object.entries(alertCounts).map(([type, count]) => ({ type, count })));

        const occByDate: Record<string, { total: number; count: number; max: number }> = {};
        occupancyLogs.forEach((log) => {
          const date = log.recorded_at
            ? new Date(String(log.recorded_at)).toLocaleDateString('en', { month: 'short', day: 'numeric' })
            : 'Unknown';
          const count = Number(log.student_count) || 0;
          if (!occByDate[date]) occByDate[date] = { total: 0, count: 0, max: 0 };
          occByDate[date].total += count;
          occByDate[date].count += 1;
          occByDate[date].max = Math.max(occByDate[date].max, count);
        });
        const occTrend = Object.entries(occByDate).map(([date, d]) => ({
          date,
          avg: Math.round(d.total / d.count),
          max: d.max,
        }));
        setOccupancyTrend(occTrend.slice(-14));

        const actionCounts: Record<string, number> = {};
        controlLogs.forEach((log) => {
          const a = String(log.action || 'unknown');
          actionCounts[a] = (actionCounts[a] || 0) + 1;
        });
        setControlActions(Object.entries(actionCounts).map(([action, count]) => ({ action, count })));

        const savings = reports.reduce(
          (sum, r) => sum + (Number(r.total_cost_saved) || 0),
          0
        );
        const avgOcc =
          occupancyLogs.length > 0
            ? occupancyLogs.reduce((s, l) => s + (Number(l.student_count) || 0), 0) /
              occupancyLogs.length
            : 0;

        setSummary({
          totalKwh: Math.round(totalKwh * 100) / 100,
          totalCost: Math.round(totalCost * 100) / 100,
          avgOccupancy: Math.round(avgOcc),
          savings: Math.round(savings * 100) / 100,
        });
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Failed to load analytics');
      } finally {
        setLoading(false);
      }
    }
    load();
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
        title="Analytics"
        subtitle="Deep insights into energy, occupancy, devices, and system performance"
        breadcrumbs={[{ label: 'Analytics' }]}
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Energy" value={`${summary.totalKwh} kWh`} icon={Zap} iconColor="bg-yellow-500" />
        <StatCard title="Total Cost" value={`$${summary.totalCost}`} icon={DollarSign} iconColor="bg-emerald-500" />
        <StatCard title="Avg Occupancy" value={summary.avgOccupancy} icon={Activity} iconColor="bg-indigo-500" />
        <StatCard
          title="Cost Saved"
          value={`$${summary.savings}`}
          change="From reports"
          changeType="positive"
          icon={TrendingDown}
          iconColor="bg-violet-500"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Energy & Cost Trend">
          {energyTrend.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={energyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis yAxisId="left" tick={{ fill: '#94a3b8' }} />
                <YAxis yAxisId="right" orientation="right" tick={{ fill: '#94a3b8' }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', background: '#1e293b', color: '#fff' }} />
                <Legend />
                <Area yAxisId="left" type="monotone" dataKey="kwh" fill="#6366f133" stroke="#6366f1" name="kWh" />
                <Bar yAxisId="right" dataKey="cost" fill="#10b981" name="Cost ($)" radius={[4, 4, 0, 0]} />
              </ComposedChart>
            </ResponsiveContainer>
          ) : (
            <EmptyState />
          )}
        </ChartCard>

        <ChartCard title="Occupancy Analysis">
          {occupancyTrend.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={occupancyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <YAxis tick={{ fill: '#94a3b8' }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', background: '#1e293b', color: '#fff' }} />
                <Legend />
                <Line type="monotone" dataKey="avg" stroke="#8b5cf6" strokeWidth={2} name="Average" dot={false} />
                <Line type="monotone" dataKey="max" stroke="#f59e0b" strokeWidth={2} name="Peak" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <EmptyState />
          )}
        </ChartCard>

        <ChartCard title="Device Types Distribution">
          {deviceTypes.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={deviceTypes}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="count"
                  nameKey="type"
                  label={({ type, percent }) => `${type} ${((percent ?? 0) * 100).toFixed(0)}%`}
                >
                  {deviceTypes.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <EmptyState />
          )}
        </ChartCard>

        <ChartCard title="Alert Types">
          {alertTypes.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={alertTypes}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                <XAxis dataKey="type" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <YAxis tick={{ fill: '#94a3b8' }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', background: '#1e293b', color: '#fff' }} />
                <Bar dataKey="count" fill="#ef4444" radius={[6, 6, 0, 0]} name="Alerts" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <EmptyState />
          )}
        </ChartCard>

        <ChartCard title="Device Control Actions" className="lg:col-span-2">
          {controlActions.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={controlActions} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                <XAxis type="number" tick={{ fill: '#94a3b8' }} />
                <YAxis type="category" dataKey="action" tick={{ fill: '#94a3b8' }} width={80} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', background: '#1e293b', color: '#fff' }} />
                <Bar dataKey="count" fill="#06b6d4" radius={[0, 6, 6, 0]} name="Actions" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <EmptyState />
          )}
        </ChartCard>
      </div>
    </div>
  );
}

function ChartCard({
  title,
  children,
  className = '',
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800/50 ${className}`}
    >
      <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
      {children}
    </div>
  );
}

function EmptyState() {
  return <p className="py-16 text-center text-slate-500">No data available yet</p>;
}
