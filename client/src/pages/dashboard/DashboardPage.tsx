import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { activity, kpiData } from "../../data/mockData";

const attendance = [
  { day: "Mon", present: 124, absent: 8 },
  { day: "Tue", present: 126, absent: 6 },
  { day: "Wed", present: 123, absent: 10 },
  { day: "Thu", present: 128, absent: 4 },
  { day: "Fri", present: 127, absent: 5 }
];

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Dashboard</h2>
      <div className="grid gap-4 md:grid-cols-4">
        {kpiData.map((kpi) => (
          <div key={kpi.label} className="rounded-xl border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground">{kpi.label}</p>
            <p className="text-2xl font-bold">{kpi.value}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-4">
          <h3 className="mb-2 font-semibold">Attendance Chart</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendance}>
                <XAxis dataKey="day" />
                <YAxis />
                <Bar dataKey="present" fill="#e94560" />
                <Bar dataKey="absent" fill="#64748b" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <h3 className="mb-2 font-semibold">Recent Activity</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {activity.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}
