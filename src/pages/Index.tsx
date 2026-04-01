import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Logo } from "@/components/Logo";
import { Textarea } from "@/components/ui/textarea";
import { ScanResult, type ScanResultData } from "@/components/ScanResult";
import { scanContent } from "@/lib/scan-api";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Shield, MessageSquare, Link2, Image, History, Zap, Lock, CheckCircle, ArrowRight, Loader2, Menu, X, Users, Globe, Award,
  AlertTriangle, Eye, Clock, Fingerprint, BarChart3, Headphones
} from "lucide-react";

const features = [
  { icon: MessageSquare, title: "Message Scanner", desc: "Paste any suspicious text message or email to instantly detect phishing and social engineering." },
  { icon: Link2, title: "Link Scanner", desc: "Check URLs before clicking. We analyze domain age, reputation, and redirect chains." },
  { icon: Image, title: "Screenshot Analyzer", desc: "Upload screenshots of suspicious messages and our AI will extract and analyze the content." },
  { icon: History, title: "Scan History", desc: "Keep track of all your past scans with detailed reports and risk assessments." },
  { icon: Zap, title: "Real-Time AI Detection", desc: "Get instant results powered by advanced AI models trained on millions of scam patterns." },
  { icon: Lock, title: "Privacy First", desc: "Your data is encrypted and never stored longer than necessary. We respect your privacy." },
];

const stats = [
  { value: 50000, suffix: "+", label: "Scans Completed", icon: Shield },
  { value: 12000, suffix: "+", label: "Users Protected", icon: Users },
  { value: 98, suffix: "%", label: "Detection Accuracy", icon: Award },
  { value: 150, suffix: "+", label: "Countries Served", icon: Globe },
];

const testimonials = [
  { name: "Sarah K.", role: "Small Business Owner", text: "SafeX saved my business from a sophisticated phishing attack. The AI detected what my email filter missed.", avatar: "SK" },
  { name: "James L.", role: "IT Manager", text: "We use SafeX to train our team on recognizing scams. The detailed analysis reports are invaluable.", avatar: "JL" },
  { name: "Priya M.", role: "Student", text: "I almost clicked a fake job offer link. SafeX flagged it as dangerous in seconds. Highly recommend!", avatar: "PM" },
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

const scamTypes = [
  { icon: AlertTriangle, title: "Phishing Emails", desc: "Fake emails mimicking banks, services, and employers to steal credentials." },
  { icon: Link2, title: "Malicious Links", desc: "URLs designed to download malware or redirect to fake login pages." },
  { icon: Eye, title: "Impersonation", desc: "Scammers pretending to be friends, family, or authority figures." },
  { icon: Fingerprint, title: "Identity Theft", desc: "Attempts to collect personal information for fraudulent purposes." },
];

const whyChoose = [
  { icon: Zap, title: "Lightning Fast", desc: "Results in under 2 seconds with our optimized AI pipeline." },
  { icon: BarChart3, title: "99.2% Accuracy", desc: "Industry-leading detection rate trained on millions of real scam samples." },
  { icon: Clock, title: "24/7 Protection", desc: "Always-on monitoring and detection that never sleeps." },
  { icon: Headphones, title: "Expert Support", desc: "Dedicated team ready to help you understand and respond to threats." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

export default function Index() {
  const [demoText, setDemoText] = useState("");
  const [demoResult, setDemoResult] = useState<ScanResultData | null>(null);
  const [loading, setLoading] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const runDemo = async () => {
    if (!demoText.trim()) return;
    setLoading(true);
    setDemoResult(null);
    try {
      const result = await scanContent(demoText, "message");
      setDemoResult(result);
    } catch {
      const { mockScan } = await import("@/lib/mock-scan");
      const result = await mockScan();
      setDemoResult(result);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b">
        <div className="container flex items-center justify-between h-16">
          <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
            <Logo className="h-10" />
          </motion.div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            {[
              { href: "#features", label: "Features" },
              { href: "#how-it-works", label: "How it Works" },
              { href: "#pricing", label: "Pricing" },
              { href: "#testimonials", label: "Reviews" },
            ].map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="relative hover:text-primary transition-colors after:absolute after:bottom-[-2px] after:left-0 after:w-full after:h-[2px] after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
                whileHover={{ y: -1 }}
              >
                {link.label}
              </motion.a>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Button variant="ghost" asChild className="hover:text-primary"><Link to="/login">Log in</Link></Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
              <Button asChild className="shadow-md hover:shadow-lg transition-shadow"><Link to="/signup">Get Started</Link></Button>
            </motion.div>
          </div>
          <button className="md:hidden p-2 text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t bg-background"
          >
            <div className="container py-4 space-y-3">
              <a href="#features" className="block text-sm text-muted-foreground hover:text-primary" onClick={() => setMobileMenuOpen(false)}>Features</a>
              <a href="#how-it-works" className="block text-sm text-muted-foreground hover:text-primary" onClick={() => setMobileMenuOpen(false)}>How it Works</a>
              <a href="#pricing" className="block text-sm text-muted-foreground hover:text-primary" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
              <a href="#testimonials" className="block text-sm text-muted-foreground hover:text-primary" onClick={() => setMobileMenuOpen(false)}>Reviews</a>
              <div className="flex gap-3 pt-2">
                <Button variant="outline" asChild className="flex-1"><Link to="/login">Log in</Link></Button>
                <Button asChild className="flex-1"><Link to="/signup">Get Started</Link></Button>
              </div>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero */}
      <section className="py-20 md:py-32">
        <div className="container text-center max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm text-muted-foreground mb-6 hover:border-primary/50 hover:shadow-sm transition-all cursor-default">
              <Shield className="h-4 w-4 text-primary animate-pulse" />
              AI-Powered Scam Detection
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground leading-tight">
              Check if it's a scam<br />
              <span className="text-primary">in seconds</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
              Protect yourself from phishing, fraud, and online scams. Paste a message, drop a link, or upload a screenshot — SafeX analyzes it instantly.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" asChild className="w-full sm:w-auto hover:scale-105 hover:shadow-md transition-all"><Link to="/signup">Start for Free <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
              <Button size="lg" variant="outline" asChild className="w-full sm:w-auto hover:scale-105 hover:shadow-sm transition-all"><a href="#demo">Try Demo</a></Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y bg-secondary/30">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div key={s.label} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center group">
                <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                  <s.icon className="h-7 w-7 text-primary" />
                </div>
                <p className="text-3xl md:text-4xl font-extrabold text-foreground">
                  <AnimatedCounter target={s.value} suffix={s.suffix} />
                </p>
                <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-10 border-b">
        <div className="container">
          <p className="text-center text-xs uppercase tracking-widest text-muted-foreground mb-6">Trusted Technology</p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {["AES-256 Encrypted", "SOC 2 Compliant", "GDPR Ready", "99.9% Uptime"].map((t) => (
              <div key={t} className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-default">
                <CheckCircle className="h-4 w-4 text-success" />
                {t}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scam Types We Detect */}
      <section className="py-24">
        <div className="container max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-center text-foreground mb-4">Scams we detect</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-lg mx-auto">Our AI is trained to identify the most common and dangerous types of online scams.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {scamTypes.map((s, i) => (
              <motion.div key={s.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <Card className="p-6 border text-center h-full hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                  <div className="h-12 w-12 rounded-xl bg-danger/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-danger/20 group-hover:scale-110 transition-all">
                    <s.icon className="h-6 w-6 text-danger" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground">{s.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo */}
      <section id="demo" className="py-16 bg-secondary/30">
        <div className="container max-w-2xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-2xl font-bold text-center text-foreground mb-2">Try it now</h2>
            <p className="text-center text-muted-foreground mb-8">No signup required. Paste a suspicious message below.</p>
            <Card className="p-6 shadow-md border hover:shadow-lg transition-shadow">
              <Textarea
                placeholder="Paste a suspicious message here... e.g. 'Your account has been compromised! Click here to verify your identity immediately.'"
                className="min-h-[120px] resize-none mb-4"
                value={demoText}
                onChange={(e) => setDemoText(e.target.value)}
              />
              <Button onClick={runDemo} disabled={loading || !demoText.trim()} className="w-full hover:scale-[1.02] transition-transform">
                {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing with AI...</> : "Analyze Message"}
              </Button>
            </Card>
            {demoResult && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
                <ScanResult data={demoResult} />
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-24">
        <div className="container max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-center text-foreground mb-4">How it works</h2>
            <p className="text-center text-muted-foreground mb-12">Three simple steps to stay safe online</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Paste or Upload", desc: "Copy a suspicious message, link, or screenshot into SafeX." },
              { step: "2", title: "AI Analyzes", desc: "Our AI engine checks against millions of known scam patterns in real time." },
              { step: "3", title: "Get Results", desc: "Receive a detailed risk assessment with confidence score and recommended actions." },
            ].map((s, i) => (
              <motion.div key={s.step} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center group">
                <div className="h-14 w-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-4 group-hover:scale-110 group-hover:shadow-lg transition-all">
                  {s.step}
                </div>
                <h3 className="font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose SafeX */}
      <section className="py-24 bg-secondary/20">
        <div className="container max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-center text-foreground mb-4">Why choose SafeX?</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-lg mx-auto">Built for speed, accuracy, and peace of mind.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChoose.map((w, i) => (
              <motion.div key={w.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <Card className="p-6 border h-full hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                    <w.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{w.title}</h3>
                  <p className="text-sm text-muted-foreground">{w.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-center text-foreground mb-4">Everything you need to stay safe</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-lg mx-auto">Powerful tools to detect and prevent online scams before they cause harm.</p>
          </motion.div>
          <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {features.map((f, i) => (
              <motion.div key={f.title} custom={i} variants={fadeUp}>
                <Card className="p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border h-full group">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                    <f.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-secondary/20">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-center text-foreground mb-4">What our users say</h2>
            <p className="text-center text-muted-foreground mb-12">Join thousands who trust SafeX to stay safe online</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <Card className="p-6 border hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full flex flex-col group">
                  <p className="text-sm text-muted-foreground flex-1 mb-4 italic">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary group-hover:bg-primary/20 transition-colors">
                      {t.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className="container max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">Frequently asked questions</h2>
          </motion.div>
          <div className="space-y-4">
            {[
              { q: "How does SafeX detect scams?", a: "SafeX uses advanced AI models trained on millions of real scam patterns to analyze text, URLs, and images for indicators of phishing, fraud, and social engineering." },
              { q: "Is my data safe?", a: "Absolutely. All data is encrypted with AES-256 and processed securely. We never share your data with third parties." },
              { q: "How many scans can I do for free?", a: "Free users get 5 scans per day. Upgrade to Pro for unlimited scans and full access to all features." },
              { q: "Can I scan screenshots?", a: "Yes! Our Screenshot Analyzer uses AI to extract text from images and analyze them for scam indicators." },
            ].map((faq, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <Card className="p-6 border hover:shadow-md transition-shadow">
                  <h3 className="font-semibold text-foreground mb-2">{faq.q}</h3>
                  <p className="text-sm text-muted-foreground">{faq.a}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-secondary/30">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-center text-foreground mb-4">Simple, transparent pricing</h2>
            <p className="text-center text-muted-foreground mb-12">Start free. Upgrade when you need more.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {pricing.map((p) => (
              <motion.div key={p.name} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
                <Card className={`p-8 border hover:shadow-xl transition-all ${p.popular ? "ring-2 ring-primary shadow-lg relative" : ""}`}>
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
                  <Button className="w-full mt-8 hover:scale-105 transition-transform" variant={p.popular ? "default" : "outline"} asChild>
                    <Link to="/signup">{p.cta}</Link>
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container text-center max-w-2xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Shield className="h-12 w-12 text-primary mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-foreground mb-4">Ready to protect yourself?</h2>
            <p className="text-muted-foreground mb-8">Join thousands of users who trust SafeX to keep them safe from online scams.</p>
            <Button size="lg" asChild className="hover:scale-105 hover:shadow-md transition-all">
              <Link to="/signup">Get Started for Free <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-secondary/10">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <Logo className="h-10 mb-4" />
              <p className="text-sm text-muted-foreground">AI-powered scam detection to keep you safe online.</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3 text-sm">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-primary transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-primary transition-colors">Pricing</a></li>
                <li><a href="#demo" className="hover:text-primary transition-colors">Demo</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3 text-sm">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3 text-sm">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">© 2026 SafeX. Detect. Protect. Trust.</p>
            <p className="text-sm text-muted-foreground">Made with ❤️ for a safer internet</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
