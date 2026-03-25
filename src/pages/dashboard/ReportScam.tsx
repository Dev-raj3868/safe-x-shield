import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Flag } from "lucide-react";
import { toast } from "sonner";

export default function ReportScam() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Report submitted! Thank you for helping keep everyone safe.");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl text-center py-16">
        <Flag className="h-12 w-12 text-success mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-foreground">Thank You!</h2>
        <p className="text-muted-foreground mt-2">Your report has been submitted. Our team will review it shortly.</p>
        <Button className="mt-6" onClick={() => setSubmitted(false)}>Submit Another Report</Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Flag className="h-6 w-6 text-primary" /> Report a Scam
        </h1>
        <p className="text-muted-foreground">Help us improve by reporting scams you've encountered.</p>
      </div>
      <Card className="p-6 border">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Scam Type</Label>
            <Input placeholder="e.g. Phishing, Fake Prize, Investment Fraud" required />
          </div>
          <div>
            <Label>Source</Label>
            <Input placeholder="e.g. SMS, Email, WhatsApp, Website URL" required />
          </div>
          <div>
            <Label>Description</Label>
            <Textarea placeholder="Describe the scam in detail. Include any links, phone numbers, or content..." className="min-h-[120px]" required />
          </div>
          <div>
            <Label>Your Email (optional)</Label>
            <Input type="email" placeholder="you@example.com" />
          </div>
          <Button type="submit" className="w-full">Submit Report</Button>
        </form>
      </Card>
    </div>
  );
}
