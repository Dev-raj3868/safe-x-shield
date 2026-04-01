import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Settings, User, Crown, BarChart3, Shield, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { startOfDay, endOfDay } from "date-fns";

const DAILY_LIMIT_FREE = 5;

export default function SettingsPage() {
  const { user } = useAuth();
  const [fullName, setFullName] = useState("");
  const [todayScans, setTodayScans] = useState(0);
  const [totalScans, setTotalScans] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    setFullName(user.user_metadata?.full_name || "");

    (async () => {
      const now = new Date();
      const [{ count: todayCount }, { count: allCount }] = await Promise.all([
        supabase
          .from("scan_history")
          .select("*", { count: "exact", head: true })
          .eq("user_id", user.id)
          .gte("created_at", startOfDay(now).toISOString())
          .lte("created_at", endOfDay(now).toISOString()),
        supabase
          .from("scan_history")
          .select("*", { count: "exact", head: true })
          .eq("user_id", user.id),
      ]);
      setTodayScans(todayCount ?? 0);
      setTotalScans(allCount ?? 0);
      setLoading(false);
    })();
  }, [user]);

  const handleSave = async () => {
    setSaving(true);
    const { error } = await supabase.auth.updateUser({
      data: { full_name: fullName },
    });
    setSaving(false);
    if (error) {
      toast.error("Failed to update profile");
    } else {
      toast.success("Profile updated!");
    }
  };

  const usagePercent = Math.min((todayScans / DAILY_LIMIT_FREE) * 100, 100);

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Settings className="h-6 w-6 text-primary" /> Settings
        </h1>
        <p className="text-muted-foreground">Manage your account and preferences.</p>
      </div>

      {/* Profile */}
      <Card className="p-6 border space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Profile</h3>
            <p className="text-xs text-muted-foreground">{user?.email}</p>
          </div>
        </div>
        <div>
          <Label>Full Name</Label>
          <Input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your name" />
        </div>
        <div>
          <Label>Email</Label>
          <Input value={user?.email || ""} type="email" disabled className="opacity-60" />
        </div>
        <Button onClick={handleSave} disabled={saving}>
          {saving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : "Save Changes"}
        </Button>
      </Card>

      {/* Usage */}
      <Card className="p-6 border space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <BarChart3 className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Usage</h3>
            <p className="text-xs text-muted-foreground">Your scan activity</p>
          </div>
        </div>
        {loading ? (
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading...
          </div>
        ) : (
          <>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Today's scans</span>
                <span className="font-semibold text-foreground">{todayScans} / {DAILY_LIMIT_FREE}</span>
              </div>
              <Progress value={usagePercent} className="h-2" />
              {todayScans >= DAILY_LIMIT_FREE && (
                <p className="text-xs text-destructive mt-1">Daily limit reached. Upgrade to Pro for unlimited scans.</p>
              )}
            </div>
            <div className="flex items-center justify-between pt-2 border-t">
              <span className="text-sm text-muted-foreground">Total scans (all time)</span>
              <span className="font-bold text-foreground text-lg">{totalScans}</span>
            </div>
          </>
        )}
      </Card>

      {/* Plan */}
      <Card className="p-6 border space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Crown className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Plan</h3>
            <p className="text-xs text-muted-foreground">Current subscription</p>
          </div>
        </div>
        <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 border">
          <div>
            <p className="font-semibold text-foreground flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" /> Free Plan
            </p>
            <p className="text-xs text-muted-foreground mt-1">5 scans per day · 7-day history</p>
          </div>
          <Button variant="outline" size="sm">Upgrade to Pro</Button>
        </div>
        <div className="text-xs text-muted-foreground">
          Pro includes unlimited scans, full history, screenshot analysis, priority support, and API access for $9/month.
        </div>
      </Card>

      {/* Notifications */}
      <Card className="p-6 border space-y-4">
        <h3 className="font-semibold text-foreground">Notifications</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Email alerts</p>
            <p className="text-xs text-muted-foreground">Get notified about high-risk detections</p>
          </div>
          <Switch defaultChecked />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Weekly digest</p>
            <p className="text-xs text-muted-foreground">Summary of your scan activity</p>
          </div>
          <Switch />
        </div>
      </Card>
    </div>
  );
}
