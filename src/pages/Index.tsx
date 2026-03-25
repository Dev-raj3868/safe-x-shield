import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Logo } from "@/components/Logo";
import { Textarea } from "@/components/ui/textarea";
import { ScanResult, type ScanResultData } from "@/components/ScanResult";
import { mockScan } from "@/lib/mock-scan";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Shield, MessageSquare, Link2, Image, History, Zap, Lock, CheckCircle, ArrowRight, Loader2
} from "lucide-react";

const features = [
  { icon: MessageSquare, title: "Message Scanner", desc: "Paste any suspicious text message or email to instantly detect phishing and social engineering." },
  { icon: Link2, title: "Link Scanner", desc: "Check URLs before clicking. We analyze domain age, reputation, and redirect chains." },
  { icon: Image, title: "Screenshot Analyzer", desc: "Upload screenshots of suspicious messages and our AI will extract and analyze the content." },
  { icon: History, title: "Scan History", desc: "Keep track of all your past scans with detailed reports and risk assessments." },
  { icon: Zap, title: "Real-Time Detection", desc: "Get instant results powered by advanced AI models trained on millions of scam patterns." },
  { icon: Lock, title: "Privacy First", desc: "Your data is encrypted and never stored longer than necessary. We respect your privacy." },
];

const pricing = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    features: ["5 scans per day", "Message & link scanning", "Basic risk assessment", "7-day history"],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    price: "$9",
    period: "per month",
    features: ["Unlimited scans", "Screenshot analysis", "Advanced AI detection", "Unlimited history", "Priority support", "API access"],
    cta: "Start Free Trial",
    popular: true,
  },
];

export default function Index() {
  const [demoText, setDemoText] = useState("");
  const [demoResult, setDemoResult] = useState<ScanResultData | null>(null);
  const [loading, setLoading] = useState(false);

  const runDemo = async () => {
    if (!demoText.trim()) return;
    setLoading(true);
    setDemoResult(null);
    const result = await mockScan();
    setDemoResult(result);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b">
        <div className="container flex items-center justify-between h-16">
          <Logo className="h-8" />
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild><Link to="/login">Log in</Link></Button>
            <Button asChild><Link to="/signup">Get Started</Link></Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-24 md:py-32">
        <div className="container text-center max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm text-muted-foreground mb-6">
              <Shield className="h-4 w-4 text-primary" />
              AI-Powered Scam Detection
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground leading-tight">
              Check if it's a scam<br />
              <span className="text-gradient">in seconds</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
              Protect yourself from phishing, fraud, and online scams. Paste a message, drop a link, or upload a screenshot — SafeX analyzes it instantly.
            </p>
            <div className="mt-8 flex items-center justify-center gap-4">
              <Button size="lg" asChild><Link to="/signup">Start for Free <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
              <Button size="lg" variant="outline" asChild><a href="#demo">Try Demo</a></Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Demo */}
      <section id="demo" className="py-16 bg-secondary/30">
        <div className="container max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-foreground mb-8">Try it now</h2>
          <Card className="p-6 shadow-md border">
            <Textarea
              placeholder="Paste a suspicious message here... e.g. 'Your account has been compromised! Click here to verify your identity immediately.'"
              className="min-h-[120px] resize-none mb-4"
              value={demoText}
              onChange={(e) => setDemoText(e.target.value)}
            />
            <Button onClick={runDemo} disabled={loading || !demoText.trim()} className="w-full">
              {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</> : "Analyze Message"}
            </Button>
          </Card>
          {demoResult && (
            <div className="mt-6">
              <ScanResult data={demoResult} />
            </div>
          )}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24">
        <div className="container">
          <h2 className="text-3xl font-bold text-center text-foreground mb-4">Everything you need to stay safe</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-lg mx-auto">Powerful tools to detect and prevent online scams before they cause harm.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <Card key={f.title} className="p-6 hover:shadow-md transition-shadow border">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <f.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-secondary/30">
        <div className="container">
          <h2 className="text-3xl font-bold text-center text-foreground mb-4">Simple, transparent pricing</h2>
          <p className="text-center text-muted-foreground mb-12">Start free. Upgrade when you need more.</p>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {pricing.map((p) => (
              <Card key={p.name} className={`p-8 border ${p.popular ? "ring-2 ring-primary shadow-lg relative" : ""}`}>
                {p.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-primary-foreground">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-foreground">{p.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-foreground">{p.price}</span>
                  <span className="text-muted-foreground">/{p.period}</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="h-4 w-4 text-success shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-8" variant={p.popular ? "default" : "outline"} asChild>
                  <Link to="/signup">{p.cta}</Link>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <Logo className="h-6" />
          <p className="text-sm text-muted-foreground">© 2026 SafeX. Detect. Protect. Trust.</p>
        </div>
      </footer>
    </div>
  );
}
