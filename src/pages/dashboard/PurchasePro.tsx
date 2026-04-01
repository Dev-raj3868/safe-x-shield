import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Check, Crown, Shield, Zap, Star, Loader2, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth";

const PRO_FEATURES = [
  "Unlimited scans per day",
  "Full scan history (no expiry)",
  "Screenshot analysis",
  "Priority AI processing",
  "API access",
  "Priority support",
];

export default function PurchasePro() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState(user?.email || "");
  const [name, setName] = useState(user?.user_metadata?.full_name || "");
  const [phone, setPhone] = useState("");

  const handlePayment = async () => {
    if (!name.trim() || !email.trim() || !phone.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      // Call Cashfree payment edge function
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/cashfree-payment`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({
            customer_name: name,
            customer_email: email,
            customer_phone: phone,
            user_id: user?.id,
          }),
        }
      );

      const data = await response.json();

      if (data.error) {
        toast.error(data.error);
        setLoading(false);
        return;
      }

      if (data.payment_link) {
        window.location.href = data.payment_link;
      } else {
        toast.error("Failed to create payment session");
      }
    } catch (e: any) {
      toast.error(e.message || "Payment initiation failed");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
          <Crown className="h-8 w-8 text-primary" /> Upgrade to Pro
        </h1>
        <p className="text-muted-foreground mt-2">
          You've reached your daily free scan limit. Upgrade for unlimited access.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Plan Details */}
        <Card className="p-6 border-2 border-primary space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" /> Pro Plan
              </h2>
              <p className="text-muted-foreground text-sm">Everything you need</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-foreground">₹499</p>
              <p className="text-xs text-muted-foreground">/month</p>
            </div>
          </div>

          <div className="space-y-3">
            {PRO_FEATURES.map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Check className="h-3 w-3 text-primary" />
                </div>
                <span className="text-sm text-foreground">{feature}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 p-3 rounded-lg bg-secondary/50 border">
            <Star className="h-4 w-4 text-primary" />
            <span className="text-xs text-muted-foreground">30-day money-back guarantee</span>
          </div>
        </Card>

        {/* Payment Form */}
        <Card className="p-6 border space-y-5">
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-foreground">Payment Details</h3>
          </div>

          <div className="space-y-4">
            <div>
              <Label>Full Name</Label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
              />
            </div>
            <div>
              <Label>Email</Label>
              <Input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                type="email"
              />
            </div>
            <div>
              <Label>Phone Number</Label>
              <Input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 9876543210"
                type="tel"
              />
            </div>
          </div>

          <Button
            onClick={handlePayment}
            disabled={loading}
            className="w-full h-12 text-base"
          >
            {loading ? (
              <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Processing...</>
            ) : (
              <>Pay ₹499 with Cashfree</>
            )}
          </Button>

          <div className="flex items-center justify-center gap-4 pt-2">
            <span className="text-xs text-muted-foreground">Secured by</span>
            <span className="text-xs font-semibold text-foreground">Cashfree Payments</span>
          </div>
        </Card>
      </div>
    </div>
  );
}
