import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, Rocket, Twitter, Github, Linkedin, ExternalLink, CreditCard, Mail } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";


const agents = [
  { name: "Product Manager", icon: "📋", desc: "Defines scope, features, and user stories from your idea.", detail: "Analyzes your idea, breaks it into features, user stories, and acceptance criteria.", example: `{\n  "features": ["Auth", "Dashboard", "API"],\n  "priority": "MVP-first",\n  "stories": 12\n}` },
  { name: "UI Designer", icon: "🎨", desc: "Creates component hierarchy, layout, and design tokens.", detail: "Generates component hierarchy, color tokens, layout system, and responsive breakpoints.", example: `{\n  "components": ["Navbar", "Hero", "Card"],\n  "theme": "dark-neon",\n  "breakpoints": [375, 768, 1280]\n}` },
  { name: "Frontend Developer", icon: "🖥️", desc: "Writes React + Tailwind code with state management.", detail: "Writes React + TypeScript + Tailwind code for every component with proper state management.", example: `export const Dashboard = () => {\n  const [data] = useQuery(...)\n  return <Layout>...</Layout>\n}` },
  { name: "Backend Developer", icon: "⚙️", desc: "Creates API routes, validation, and business logic.", detail: "Creates API routes, business logic, validation, and third-party integrations.", example: `app.post("/api/submit", async (req) => {\n  const validated = schema.parse(req.body)\n  return db.insert(validated)\n})` },
  { name: "Database Architect", icon: "🗄️", desc: "Designs schemas, migrations, indexes, and relationships.", detail: "Designs schemas, migrations, indexes, and relationships for optimal performance.", example: `CREATE TABLE projects (\n  id UUID PRIMARY KEY,\n  user_id UUID REFERENCES users(id),\n  status TEXT DEFAULT 'draft'\n);` },
  { name: "Auth Specialist", icon: "🔐", desc: "Implements login, roles, RLS policies, and sessions.", detail: "Implements authentication flows, JWT tokens, role-based access, and session management.", example: `{\n  "provider": "email+OAuth",\n  "roles": ["user", "admin"],\n  "session": "httpOnly cookie"\n}` },
  { name: "Payment Specialist", icon: "💳", desc: "Integrates Stripe checkout, webhooks, and invoices.", detail: "Integrates Stripe checkout, webhooks, subscription management, and invoice generation.", example: `const session = await stripe.checkout.create({\n  mode: "payment",\n  line_items: [{ price: "price_xxx" }]\n})` },
  { name: "QA Tester", icon: "🧪", desc: "Runs tests, accessibility checks, and performance audits.", detail: "Runs unit tests, integration tests, accessibility checks, and performance audits.", example: `✓ 47 tests passed\n✓ Lighthouse: 96/100\n✓ a11y: 0 violations\n✓ Bundle: 142kb gzipped` },
  { name: "Deployment Agent", icon: "🚀", desc: "Pushes to GitHub, deploys to Vercel, sets up CI/CD.", detail: "Pushes to GitHub, deploys to Vercel, configures CI/CD, and sets up monitoring.", example: `{\n  "repo": "github.com/you/app",\n  "url": "app.vercel.app",\n  "ci": "GitHub Actions",\n  "status": "live ✓"\n}` },
];

const timelineNodes = [
  { icon: "📋", name: "PM", output: "Features, user stories, scope" },
  { icon: "🎨", name: "Design", output: "Components, layout, theme" },
  { icon: "🖥️", name: "Frontend", output: "React + Tailwind code" },
  { icon: "⚙️", name: "Backend", output: "API routes, logic" },
  { icon: "🗄️", name: "Database", output: "Schema, migrations" },
  { icon: "🔐", name: "Auth", output: "Login, roles, sessions" },
  { icon: "💳", name: "Payment", output: "Stripe, webhooks" },
  { icon: "🧪", name: "QA", output: "Tests, audits" },
  { icon: "🚀", name: "Deploy", output: "GitHub, Vercel, live URL" },
];

const demoText = "Build me a SaaS landing page with auth, payments, and dashboard";
const agentLabels = ["📋 PM", "🎨 Design", "🖥️ Frontend", "⚙️ Backend", "🗄️ DB", "🔐 Auth", "💳 Pay", "🧪 QA", "🚀 Deploy"];

const HeroDemo = () => {
  const [typed, setTyped] = useState("");
  const [phase, setPhase] = useState<"typing" | "agents" | "preview">("typing");
  const [activeAgent, setActiveAgent] = useState(-1);

  useEffect(() => {
    let i = 0;
    const typeInterval = setInterval(() => {
      if (i < demoText.length) {
        setTyped(demoText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => setPhase("agents"), 600);
      }
    }, 45);
    return () => clearInterval(typeInterval);
  }, []);

  useEffect(() => {
    if (phase !== "agents") return;
    let a = 0;
    const agentInterval = setInterval(() => {
      if (a < 9) {
        setActiveAgent(a);
        a++;
      } else {
        clearInterval(agentInterval);
        setTimeout(() => setPhase("preview"), 800);
      }
    }, 500);
    return () => clearInterval(agentInterval);
  }, [phase]);

  // Auto-restart loop
  useEffect(() => {
    if (phase !== "preview") return;
    const t = setTimeout(() => {
      setTyped("");
      setActiveAgent(-1);
      setPhase("typing");
    }, 5000);
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <div id="hero-demo" className="max-w-3xl mx-auto">
      <div className="rounded-2xl border border-border/20 overflow-hidden" style={{ background: "rgba(255,255,255,0.02)" }}>
        {/* Fake window bar */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border/10">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <div className="w-3 h-3 rounded-full bg-green-500/60" />
          </div>
          <span className="text-[10px] font-mono text-muted-foreground ml-2">AgentSpark — Live Demo</span>
        </div>

        {/* Textarea simulation */}
        <div className="p-5">
          <div className="rounded-xl border border-border/20 p-4 min-h-[60px] text-left" style={{ background: "rgba(0,0,0,0.3)" }}>
            <span className="text-sm text-foreground/90 font-mono">{typed}</span>
            {phase === "typing" && <span className="inline-block w-0.5 h-4 ml-0.5 animate-pulse" style={{ background: "#00f5ff" }} />}
          </div>
        </div>

        {/* Agent sequence */}
        <div className="px-5 pb-4">
          <div className="flex flex-wrap gap-2">
            {agentLabels.map((label, i) => (
              <div
                key={i}
                className="px-3 py-1.5 rounded-full text-xs font-mono border transition-all duration-300"
                style={{
                  background: i <= activeAgent ? "rgba(0,245,255,0.1)" : "rgba(255,255,255,0.02)",
                  borderColor: i <= activeAgent ? "rgba(0,245,255,0.4)" : "rgba(255,255,255,0.05)",
                  color: i <= activeAgent ? "#00f5ff" : "rgba(255,255,255,0.3)",
                  boxShadow: i === activeAgent ? "0 0 12px rgba(0,245,255,0.3)" : "none",
                }}
              >
                {label} {i < activeAgent ? "✓" : i === activeAgent && phase === "agents" ? "..." : ""}
              </div>
            ))}
          </div>
        </div>

        {/* Preview phase */}
        {phase === "preview" && (
          <div className="px-5 pb-5 animate-fade-in">
            <div className="rounded-xl border border-[#00f5ff]/20 p-4" style={{ background: "rgba(0,245,255,0.03)" }}>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-mono font-bold" style={{ color: "#00f5ff" }}>✓ App Generated</span>
                <span className="text-[10px] font-mono text-muted-foreground">— 9/9 agents complete</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-[10px] font-mono text-muted-foreground">
                <div className="rounded-lg p-2 border border-border/10" style={{ background: "rgba(0,0,0,0.3)" }}>
                  <div className="h-1.5 w-12 rounded mb-1" style={{ background: "#00f5ff" }} />
                  <div className="h-1 w-16 rounded bg-white/10 mb-0.5" />
                  <div className="h-1 w-10 rounded bg-white/10" />
                  <p className="mt-1 text-[8px]">Landing</p>
                </div>
                <div className="rounded-lg p-2 border border-border/10" style={{ background: "rgba(0,0,0,0.3)" }}>
                  <div className="h-1.5 w-8 rounded mb-1 bg-purple-400/40" />
                  <div className="h-1 w-14 rounded bg-white/10 mb-0.5" />
                  <div className="h-1 w-12 rounded bg-white/10" />
                  <p className="mt-1 text-[8px]">Dashboard</p>
                </div>
                <div className="rounded-lg p-2 border border-border/10" style={{ background: "rgba(0,0,0,0.3)" }}>
                  <div className="h-1.5 w-10 rounded mb-1 bg-green-400/40" />
                  <div className="h-1 w-12 rounded bg-white/10 mb-0.5" />
                  <div className="h-1 w-8 rounded bg-white/10" />
                  <p className="mt-1 text-[8px]">Auth</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Index = () => {
  const navigate = useNavigate();
  const [selectedAgent, setSelectedAgent] = useState<(typeof agents)[0] | null>(null);

  return (
    <div className="min-h-screen text-foreground" style={{ background: "#030014" }}>
      {/* Nav */}
      <nav className="border-b border-border/30 sticky top-0 z-50" style={{ background: "rgba(3,0,20,0.9)" }}>
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="h-7 w-7" style={{ color: "#00f5ff" }} />
            <span className="font-display text-xl font-bold text-foreground">AgentSpark</span>
          </div>
          <Button
            variant="outline"
            className="border-[#00f5ff]/30 font-semibold min-h-[44px] px-6"
            style={{ color: "#00f5ff" }}
            onClick={() => navigate("/auth")}
          >
            Start Building
          </Button>
        </div>
      </nav>

      {/* Floating gradient orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full opacity-20 blur-[120px] animate-[float1_12s_ease-in-out_infinite]" style={{ background: "#00f5ff" }} />
        <div className="absolute bottom-1/3 -right-32 w-80 h-80 rounded-full opacity-15 blur-[100px] animate-[float2_15s_ease-in-out_infinite]" style={{ background: "#a855f7" }} />
        <div className="absolute top-2/3 left-1/3 w-64 h-64 rounded-full opacity-10 blur-[80px] animate-[float3_10s_ease-in-out_infinite]" style={{ background: "#00f5ff" }} />
      </div>

      {/* HERO */}
      <section className="pt-20 md:pt-28 pb-20 relative z-10">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00f5ff]/20 px-5 py-2 mb-8" style={{ background: "rgba(0,245,255,0.05)" }}>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping" style={{ background: "#00f5ff" }} />
              <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: "#00f5ff" }} />
            </span>
            <span className="text-xs font-mono font-medium tracking-wider" style={{ color: "#00f5ff" }}>
              9 AGENTS WORKING IN PARALLEL
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6 max-w-5xl mx-auto">
            <span className="text-foreground">9 AI Agents Build Your</span>
            <br />
            <span className="text-foreground">Full-Stack App </span>
            <span style={{ color: "#00f5ff" }}>in Minutes</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto font-body leading-relaxed mb-10">
            No coding. No monthly fees. One-time $49.
            <br className="hidden sm:block" />
            From idea to GitHub push in 30 seconds.
          </p>

          {/* Live Demo Simulation */}
          <HeroDemo />

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10">
            <Button
              className="font-bold text-base px-10 py-6 rounded-xl min-h-[52px]"
              style={{ background: "#00f5ff", color: "#030014" }}
              onClick={() => navigate("/auth")}
            >
              <Rocket className="h-5 w-5 mr-2" />
              Start Building — Free
            </Button>
          </div>

          {/* Social proof */}
          <div className="mt-10 flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex -space-x-2">
              {["R", "A", "P", "S", "M"].map((l, i) => (
                <div key={i} className="h-8 w-8 rounded-full border-2 flex items-center justify-center text-xs font-bold" style={{ borderColor: "#030014", background: `hsl(${180 + i * 20}, 70%, ${30 + i * 5}%)`, color: "#fff" }}>
                  {l}
                </div>
              ))}
            </div>
            <span className="font-mono text-xs">Trusted by <span style={{ color: "#00f5ff" }}>500+</span> founders</span>
          </div>
        </div>
      </section>

      {/* AGENTS GRID */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
              Meet Your <span style={{ color: "#00f5ff" }}>AI Team</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto text-lg">
              Each agent specializes in one part of the build process, working together seamlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {agents.map((agent) => (
              <div
                key={agent.name}
                onClick={() => setSelectedAgent(agent)}
                className="cursor-pointer flex flex-col items-center text-center p-6 rounded-2xl border border-white/10"
                style={{ background: "rgba(255,255,255,0.03)" }}
              >
                <div className="text-[48px] leading-none mb-3">{agent.icon}</div>
                <h3 className="font-display font-semibold text-foreground mb-2 text-base">{agent.name}</h3>
                <p className="text-sm text-muted-foreground max-w-[200px] mx-auto">{agent.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Agent detail modal */}
      <Dialog open={!!selectedAgent} onOpenChange={(o) => !o && setSelectedAgent(null)}>
        <DialogContent className="bg-card border-border max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-xl font-display">
              <span className="text-4xl">{selectedAgent?.icon}</span>
              {selectedAgent?.name}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground text-base pt-2">
              {selectedAgent?.detail}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-2">
            <p className="text-xs font-mono mb-2 uppercase tracking-wider" style={{ color: "#00f5ff" }}>Example Output</p>
            <pre className="border border-border rounded-lg p-4 text-sm font-mono text-muted-foreground overflow-x-auto whitespace-pre-wrap" style={{ background: "rgba(3,0,20,0.6)" }}>
              {selectedAgent?.example}
            </pre>
          </div>
        </DialogContent>
      </Dialog>

      {/* WORKFLOW TIMELINE */}
      <section className="py-24 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
              How 9 Agents <span style={{ color: "#00f5ff" }}>Work Together</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto text-lg">
              A seamless pipeline from idea to production.
            </p>
          </div>

          {/* Desktop horizontal */}
          <div className="hidden md:block">
            <div className="relative max-w-5xl mx-auto">
              <div className="absolute top-10 left-[5%] right-[5%] h-[2px]" style={{ background: "rgba(0,245,255,0.2)" }} />
              <div className="flex justify-between relative">
                {timelineNodes.map((node) => (
                  <div key={node.name} className="group flex flex-col items-center relative">
                    <div
                      className="w-20 h-20 rounded-full border border-border flex items-center justify-center text-3xl"
                      style={{ background: "rgba(255,255,255,0.02)" }}
                    >
                      {node.icon}
                    </div>
                    <span className="mt-3 text-xs font-mono text-muted-foreground">{node.name}</span>
                    <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none">
                      <div className="border border-border rounded-lg px-3 py-1.5 text-xs font-mono" style={{ background: "rgba(3,0,20,0.9)", color: "#00f5ff" }}>
                        {node.output}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile vertical */}
          <div className="md:hidden max-w-sm mx-auto">
            <div className="relative pl-12">
              <div className="absolute left-[19px] top-0 bottom-0 w-[2px]" style={{ background: "rgba(0,245,255,0.2)" }} />
              {timelineNodes.map((node) => (
                <div key={node.name} className="flex items-center gap-4 mb-6 relative">
                  <div
                    className="absolute left-[-12px] w-10 h-10 rounded-full border border-border flex items-center justify-center text-lg shrink-0"
                    style={{ background: "#030014" }}
                  >
                    {node.icon}
                  </div>
                  <div className="ml-4">
                    <span className="font-display font-semibold text-foreground text-sm">{node.name}</span>
                    <p className="text-xs text-muted-foreground">{node.output}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto rounded-3xl border border-[#00f5ff]/20 p-10 text-center" style={{ background: "rgba(255,255,255,0.02)" }}>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#00f5ff]/20 px-4 py-1.5 mb-6" style={{ background: "rgba(0,245,255,0.05)" }}>
              <span className="text-xs font-mono font-medium tracking-wider" style={{ color: "#00f5ff" }}>LIFETIME ACCESS</span>
            </div>
            <div className="mb-3">
              <span className="font-display text-7xl font-bold text-foreground">$49</span>
            </div>
            <p className="text-muted-foreground text-sm mb-8">One-time payment. No subscriptions. Ever.</p>
            <ul className="text-sm text-muted-foreground space-y-3 mb-10 text-left">
              {["All 9 AI agents", "Unlimited projects", "Export source code", "GitHub + Vercel deploy", "Priority support", "Future updates included"].map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <span className="text-sm" style={{ color: "#00f5ff" }}>✦</span>
                  <span className="text-foreground/80">{f}</span>
                </li>
              ))}
            </ul>
            <Button
              className="w-full font-bold text-base py-6 rounded-xl min-h-[52px]"
              style={{ background: "#00f5ff", color: "#030014" }}
              onClick={() => navigate("/pricing")}
            >
              View Pricing →
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-3">Loved by Founders</h2>
          <p className="text-center text-sm mb-4" style={{ color: "#00f5ff" }}>★ Used by founders in 10+ countries</p>
          <p className="text-center text-muted-foreground text-sm mb-12">Real people, real results.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { name: "Riya", role: "Founder", text: "I built my MVP in 20 minutes. Taskade took me 2 hours to figure out.", avatar: "R" },
              { name: "Ankit", role: "Freelancer", text: "$49 lifetime is a steal. I was paying $16/mo for Taskade.", avatar: "A" },
              { name: "Priya", role: "Indie Hacker", text: "The 9 agents just work. No complex setup.", avatar: "P" },
            ].map((t) => (
              <div key={t.name} className="rounded-2xl border border-border/20 p-6 flex flex-col" style={{ background: "rgba(255,255,255,0.02)" }}>
                <div className="flex items-center gap-1 mb-4" style={{ color: "#fbbf24" }}>
                  {Array.from({ length: 5 }).map((_, i) => <span key={i}>★</span>)}
                </div>
                <p className="text-sm text-foreground/90 leading-relaxed mb-6 flex-1">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full flex items-center justify-center font-bold text-sm" style={{ background: "rgba(0,245,255,0.15)", color: "#00f5ff" }}>
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-display font-semibold text-foreground text-sm">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-3">How We Compare</h2>
          <p className="text-center text-sm mb-2 text-muted-foreground">See why founders choose AgentSpark</p>
          <p className="text-center text-xs mb-12 font-mono" style={{ color: "#00f5ff" }}>💡 AgentSpark is 90% cheaper than Taskade for individuals</p>
          <div className="max-w-4xl mx-auto overflow-x-auto rounded-2xl border border-border/20" style={{ background: "rgba(255,255,255,0.02)" }}>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/20">
                  <th className="text-left p-4 text-muted-foreground font-mono text-xs">Feature</th>
                  <th className="p-4 text-center font-display font-bold text-foreground" style={{ borderLeft: "1px solid rgba(0,245,255,0.2)", borderRight: "1px solid rgba(0,245,255,0.2)", background: "rgba(0,245,255,0.05)" }}>
                    <span style={{ color: "#00f5ff" }}>AgentSpark</span>
                  </th>
                  <th className="p-4 text-center text-muted-foreground font-display">Taskade Genesis</th>
                  <th className="p-4 text-center text-muted-foreground font-display">Lovable</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Pricing", "$49 lifetime", "$16/mo", "$20/mo"],
                  ["AI agents", "9 specialized", "Multiple", "1"],
                  ["Full-stack output", "✅", "✅", "❌"],
                  ["GitHub push", "✅", "✅", "❌"],
                  ["One-click deploy", "✅", "✅", "❌"],
                  ["Code ownership", "✅ ZIP download", "❌ platform lock", "❌ export only"],
                  ["Real-time collaboration", "✅ Yes", "✅", "❌"],
                  ["Project management (Kanban)", "✅ Yes", "✅", "❌"],
                  ["Mobile apps", "✅ Yes (PWA)", "❌", "❌"],
                  ["API access", "✅ Yes", "❌", "❌"],
                  ["Automation workflows", "✅ Yes", "❌", "❌"],
                  ["Best for", "Solo founders", "Teams", "Designers"],
                ].map((row, i) => (
                  <tr key={i} className="border-b border-border/10 last:border-0">
                    <td className="p-4 text-foreground/80 font-medium">{row[0]}</td>
                    <td className="p-4 text-center font-semibold" style={{ color: "#00f5ff", borderLeft: "1px solid rgba(0,245,255,0.2)", borderRight: "1px solid rgba(0,245,255,0.2)", background: "rgba(0,245,255,0.03)" }}>
                      {row[1]}
                    </td>
                    <td className="p-4 text-center text-muted-foreground">{row[2]}</td>
                    <td className="p-4 text-center text-muted-foreground">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-4">FAQ</h2>
          <p className="text-center text-muted-foreground text-sm mb-12">Common questions about AgentSpark</p>
          <div className="space-y-4">
            {[
              { q: "How is AgentSpark different from Taskade Genesis?", a: "AgentSpark is $49 lifetime, Taskade is $192/year. We give you full code ownership (ZIP download). Taskade locks you in their platform." },
              { q: "Can I use AgentSpark for team projects?", a: "Coming soon! Currently best for solo founders and freelancers. Team features launching next month." },
              { q: "Do I need coding knowledge?", a: "No. Our 9 AI agents do everything." },
              { q: "Is it really lifetime access?", a: "Yes. One payment. Forever." },
              { q: "Can I migrate from Taskade?", a: "Yes. Export your Taskade projects and paste the idea into AgentSpark." },
            ].map((faq, i) => (
              <details key={i} className="group rounded-2xl border border-border/20 p-5" style={{ background: "rgba(255,255,255,0.02)" }}>
                <summary className="cursor-pointer font-display font-semibold text-foreground text-sm list-none flex items-center justify-between">
                  {faq.q}
                  <span className="text-muted-foreground group-open:rotate-45 transition-transform text-lg ml-4">+</span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/30 pt-16 pb-8" style={{ background: "rgba(3,0,20,0.95)" }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-14">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <Bot className="h-6 w-6" style={{ color: "#00f5ff" }} />
                <span className="font-display text-lg font-bold text-foreground">AgentSpark</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">9 AI agents build your full-stack app in minutes.</p>
            </div>

            {/* Product */}
            <div>
              <h4 className="font-display font-semibold text-foreground text-sm mb-4">Product</h4>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                {["Features", "Pricing", "Changelog", "Roadmap"].map((item) => (
                  <li key={item}>
                    <a href={item === "Pricing" ? "/pricing" : "#"} className="hover:text-foreground transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-display font-semibold text-foreground text-sm mb-4">Resources</h4>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                {["Blog", "Docs", "Support", "API"].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-foreground transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Compare */}
            <div>
              <h4 className="font-display font-semibold text-foreground text-sm mb-4">Compare</h4>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                {["vs Taskade", "vs Lovable", "vs Bolt.new"].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-foreground transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div className="col-span-2 md:col-span-1">
              <h4 className="font-display font-semibold text-foreground text-sm mb-4">Get launch updates</h4>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="you@email.com"
                  className="bg-white/5 border-border/30 text-sm h-9 placeholder:text-muted-foreground/50"
                />
                <Button size="sm" className="h-9 px-3 font-semibold shrink-0" style={{ background: "#00f5ff", color: "#030014" }}>
                  <Mail className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Social + Payment */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-t border-border/20 pt-8">
            {/* Social */}
            <div className="flex items-center gap-4">
              {[
                { icon: Twitter, href: "#", label: "Twitter" },
                { icon: Github, href: "#", label: "GitHub" },
                { icon: ExternalLink, href: "#", label: "Product Hunt" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors" aria-label={s.label}>
                  <s.icon className="h-4.5 w-4.5" />
                </a>
              ))}
            </div>

            {/* Payment badges */}
            <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono">
              <span className="flex items-center gap-1"><CreditCard className="h-3.5 w-3.5" /> Stripe</span>
              <span>•</span>
              <span>Gumroad</span>
              <span>•</span>
              <span>Visa</span>
              <span>•</span>
              <span>Mastercard</span>
            </div>

            {/* Copyright */}
            <p className="text-xs text-muted-foreground font-mono">© 2026 AgentSpark. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
