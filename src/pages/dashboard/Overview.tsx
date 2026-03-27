import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, MessageSquare, Link2, AlertTriangle, Image, TrendingUp } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, PieChart, Pie, Cell, AreaChart, Area, CartesianGrid } from "recharts";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { format, subDays } from "date-fns";

interface ScanStats {
  total: number;
  messages: number;
  links: number;
  screenshots: number;
  threats: number;
  byDay: { date: string; scans: number; threats: number }[];
  byType: { name: string; value: number; fill: string }[];
  byRisk: { name: string; value: number; fill: string }[];
}

const areaChartConfig: ChartConfig = {
  scans: { label: "Total Scans", color: "hsl(var(--primary))" },
  threats: { label: "Threats", color: "hsl(var(--danger))" },
};

const pieChartConfig: ChartConfig = {
  message: { label: "Messages", color: "hsl(var(--primary))" },
  link: { label: "Links", color: "hsl(217 91% 60%)" },
  screenshot: { label: "Screenshots", color: "hsl(262 83% 58%)" },
};

const riskChartConfig: ChartConfig = {
  safe: { label: "Safe", color: "hsl(var(--safe))" },
  warning: { label: "Warning", color: "hsl(var(--warning))" },
  danger: { label: "Danger", color: "hsl(var(--danger))" },
};

export default function Overview() {
  const { user } = useAuth();
  const [stats, setStats] = useState<ScanStats>({
    total: 0, messages: 0, links: 0, screenshots: 0, threats: 0,
    byDay: [], byType: [], byRisk: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data, error } = await supabase
        .from("scan_history")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: true });

      if (error || !data) { setLoading(false); return; }

      const messages = data.filter(d => d.scan_type === "message").length;
      const links = data.filter(d => d.scan_type === "link").length;
      const screenshots = data.filter(d => d.scan_type === "screenshot").length;
      const threats = data.filter(d => d.risk_level === "danger").length;

      // Last 14 days activity
      const dayMap = new Map<string, { scans: number; threats: number }>();
      for (let i = 13; i >= 0; i--) {
        const key = format(subDays(new Date(), i), "MMM dd");
        dayMap.set(key, { scans: 0, threats: 0 });
      }
      data.forEach(d => {
        const key = format(new Date(d.created_at), "MMM dd");
        if (dayMap.has(key)) {
          const entry = dayMap.get(key)!;
          entry.scans++;
          if (d.risk_level === "danger") entry.threats++;
        }
      });
      const byDay = Array.from(dayMap.entries()).map(([date, v]) => ({ date, ...v }));

      const byType = [
        { name: "Messages", value: messages, fill: "hsl(var(--primary))" },
        { name: "Links", value: links, fill: "hsl(217, 91%, 60%)" },
        { name: "Screenshots", value: screenshots, fill: "hsl(262, 83%, 58%)" },
      ].filter(t => t.value > 0);

      const safeCount = data.filter(d => d.risk_level === "safe").length;
      const warningCount = data.filter(d => d.risk_level === "warning").length;
      const byRisk = [
        { name: "Safe", value: safeCount, fill: "hsl(var(--safe))" },
        { name: "Warning", value: warningCount, fill: "hsl(var(--warning))" },
        { name: "Danger", value: threats, fill: "hsl(var(--danger))" },
      ].filter(r => r.value > 0);

      setStats({ total: data.length, messages, links, screenshots, threats, byDay, byType, byRisk });
      setLoading(false);
    })();
  }, [user]);

  const statCards = [
    { label: "Total Scans", value: stats.total, icon: Shield, color: "text-primary" },
    { label: "Messages Scanned", value: stats.messages, icon: MessageSquare, color: "text-primary" },
    { label: "Links Checked", value: stats.links, icon: Link2, color: "text-primary" },
    { label: "Screenshots Analyzed", value: stats.screenshots, icon: Image, color: "text-primary" },
    { label: "Threats Detected", value: stats.threats, icon: AlertTriangle, color: "text-destructive" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Your real-time security overview.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {statCards.map((s) => (
          <Card key={s.label} className="p-5 border hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">{s.label}</p>
                <p className="text-2xl font-bold text-foreground mt-1">
                  {loading ? "—" : <AnimatedCounter target={s.value} />}
                </p>
              </div>
              <s.icon className={`h-7 w-7 ${s.color} opacity-70`} />
            </div>
          </Card>
        ))}
      </div>

      {/* Charts */}
      {!loading && stats.total === 0 ? (
        <Card className="p-10 text-center border">
          <TrendingUp className="h-12 w-12 mx-auto text-muted-foreground/40 mb-3" />
          <p className="text-muted-foreground">No scan data yet. Run your first scan to see analytics here.</p>
        </Card>
      ) : (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Scan Activity (Area) */}
          <Card className="border">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold">Scan Activity (Last 14 Days)</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={areaChartConfig} className="h-[260px] w-full">
                <AreaChart data={stats.byDay} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} className="fill-muted-foreground" />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} className="fill-muted-foreground" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area type="monotone" dataKey="scans" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.15} strokeWidth={2} />
                  <Area type="monotone" dataKey="threats" stroke="hsl(var(--danger))" fill="hsl(var(--danger))" fillOpacity={0.1} strokeWidth={2} />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Scan Type Distribution (Pie) */}
          <Card className="border">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold">Scan Type Distribution</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-center">
              {stats.byType.length > 0 ? (
                <ChartContainer config={pieChartConfig} className="h-[260px] w-full max-w-[300px]">
                  <PieChart>
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Pie data={stats.byType} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} strokeWidth={2} stroke="hsl(var(--background))">
                      {stats.byType.map((entry, i) => (
                        <Cell key={i} fill={entry.fill} />
                      ))}
                    </Pie>
                  </PieChart>
                </ChartContainer>
              ) : (
                <p className="text-muted-foreground text-sm">No data yet</p>
              )}
            </CardContent>
          </Card>

          {/* Risk Distribution (Bar) */}
          <Card className="border lg:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold">Risk Level Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              {stats.byRisk.length > 0 ? (
                <ChartContainer config={riskChartConfig} className="h-[220px] w-full">
                  <BarChart data={stats.byRisk} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} className="fill-muted-foreground" />
                    <YAxis allowDecimals={false} tick={{ fontSize: 12 }} className="fill-muted-foreground" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="value" radius={[6, 6, 0, 0]} strokeWidth={0}>
                      {stats.byRisk.map((entry, i) => (
                        <Cell key={i} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ChartContainer>
              ) : (
                <p className="text-muted-foreground text-sm text-center py-8">No data yet</p>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
