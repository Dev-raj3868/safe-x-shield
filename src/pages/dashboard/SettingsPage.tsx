import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Settings } from "lucide-react";
import { toast } from "sonner";

export default function SettingsPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Settings className="h-6 w-6 text-primary" /> Settings
        </h1>
        <p className="text-muted-foreground">Manage your account and preferences.</p>
      </div>

      <Card className="p-6 border space-y-4">
        <h3 className="font-semibold text-foreground">Profile</h3>
        <div>
          <Label>Full Name</Label>
          <Input defaultValue="John Doe" />
        </div>
        <div>
          <Label>Email</Label>
          <Input defaultValue="john@example.com" type="email" />
        </div>
        <Button onClick={() => toast.success("Profile updated!")}>Save Changes</Button>
      </Card>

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

      <Card className="p-6 border space-y-4">
        <h3 className="font-semibold text-foreground">Plan</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Free Plan</p>
            <p className="text-xs text-muted-foreground">5 scans per day</p>
          </div>
          <Button variant="outline" size="sm">Upgrade to Pro</Button>
        </div>
      </Card>
    </div>
  );
}
