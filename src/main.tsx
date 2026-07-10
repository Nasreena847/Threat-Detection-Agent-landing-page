import React from "react";
import ReactDOM from "react-dom/client";
import { motion } from "framer-motion";
import {
  Activity,
  BadgeCheck,
  Boxes,
  BrainCircuit,
  Chrome,
  Code2,
  DatabaseZap,
  Eye,
  Fingerprint,
  Github,
  LayoutDashboard,
  Network,
  Play,
  Radar,
  Route,
  ScanSearch,
  ServerCog,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import "./styles.css";

const links = {
  github: "https://github.com/",
  demo: "#screenshots",
  croo: "https://croo.network/",
  dorahacks: "https://dorahacks.io/",
  license: "https://opensource.org/license/mit",
};

const features = [
  { title: "Real-time Website Analysis", icon: Radar, text: "Reads active-tab URL, page metadata, redirects, and certificate context when a user requests a TrustTab scan." },
  { title: "Explainable Threat Detection", icon: BrainCircuit, text: "Combines deterministic security checks — HTTPS, domain signals, script and form behavior — into a transparent, evidence-backed verdict." },
  { title: "Explainable Security Reports", icon: Eye, text: "Shows the evidence behind each verdict so users can understand why a site was marked safe, suspicious, or risky." },
  { title: "Website Risk Scoring", icon: ShieldAlert, text: "Normalizes security indicators into a clear risk score with severity labels and recommended next actions." },
  { title: "Chrome Extension (TrustTab)", icon: Chrome, text: "Uses a Manifest V3 extension popup to submit scans and display results without leaving the browser." },
  { title: "CROO Agent Integration", icon: Network, text: "Publishes threat analysis as a CROO-compatible agent capability for discovery and invocation." },
  { title: "Reusable Service", icon: Boxes, text: "Lets other agents request web-risk analysis instead of rebuilding the same security pipeline." },
  { title: "FastAPI Backend", icon: ServerCog, text: "Handles scan requests, signal extraction, scoring, report generation, and provider responses through a Python API." },
];

const workflow = [
  "A user visits a website and opens TrustTab from the Chrome toolbar.",
  "The extension collects the active URL, title, domain metadata, visible-page context, and browser-side security hints.",
  "Threat Detection Agent evaluates the signal bundle through the FastAPI backend and threat analysis pipeline.",
  "The extension receives a risk score, evidence summary, and recommendations; the same capability is available to other agents through CROO.",
];

const architecture = [
  { label: "Chrome Extension", detail: "TrustTab", icon: Chrome },
  { label: "React Frontend", detail: "User-facing report UI", icon: Code2 },
  { label: "FastAPI Backend", detail: "Threat analysis API", icon: ServerCog },
  { label: "Threat Analysis Pipeline", detail: "Signals, scoring, explanations", icon: ScanSearch },
  { label: "CROO Provider", detail: "Agent service wrapper", icon: DatabaseZap },
  { label: "CROO Network", detail: "Discovery and invocation layer", icon: Network },
  { label: "Other Agents", detail: "Reusable security intelligence", icon: Sparkles },
];

const crooItems = ["CROO SDK", "AgentClient", "EventStream", "Agent Discovery", "Service Invocation"];
const stack = ["React", "TypeScript", "Tailwind CSS", "FastAPI", "Python", "Chrome Extension Manifest V3", "CROO SDK"];
const screenshots = [
  {
    title: "Chrome Extension Popup",
    icon: Chrome,
    text: "TrustTab scan entry point with current-domain context, scan status, and a compact risk summary.",
    meta: "Manifest V3 UI",
  },
  {
    title: "Threat Analysis Results",
    icon: ShieldCheck,
    text: "Evidence-based report with score, severity, detected indicators, and practical user recommendations.",
    meta: "Explainable report",
  },
  {
    title: "CROO Dashboard",
    icon: LayoutDashboard,
    text: "Registered agent profile showing the reusable threat-analysis capability available to the network.",
    meta: "Agent service",
  },
  {
    title: "Architecture Diagram",
    icon: Route,
    text: "End-to-end path from extension metadata capture to FastAPI scoring and CROO invocation.",
    meta: "System design",
  },
];
const roadmap = [
  "Train a lightweight classifier on phishing URL and page-content indicators.",
  "Add WHOIS, DNS, and certificate intelligence for stronger domain reputation checks.",
  "Integrate VirusTotal enrichment for known malicious URLs and suspicious domains.",
  "Analyze page screenshots to catch visual impersonation and brand spoofing.",
  "Support multi-agent collaboration where other CROO agents can request security verdicts.",
  "Build an enterprise dashboard for scan history, team policies, and high-risk alerts.",
];

const heroSignals = [
  { label: "URL reputation", value: "Checked" },
  { label: "Phishing language", value: "Analyzed" },
  { label: "CROO invocation", value: "Ready" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0 },
};

function SectionHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <motion.div
      className="mx-auto mb-10 max-w-3xl text-center"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55 }}
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-croo">{eyebrow}</p>
      <h2 className="text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
      {children ? <p className="mt-4 text-base leading-7 text-zinc-300">{children}</p> : null}
    </motion.div>
  );
}

function GlassCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`glass-card ${className}`}>{children}</div>;
}

function Hero() {
  return (
    <header className="relative overflow-hidden px-5 pb-20 pt-6 sm:px-8 lg:px-12">
      <div className="absolute inset-0 security-radial" />
      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/25 px-4 py-3 backdrop-blur-xl">
        <a href="#top" className="flex items-center gap-3 text-sm font-semibold text-white">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-croo/50 bg-croo/10 shadow-glow-sm">
            <ShieldCheck className="h-5 w-5 text-croo" />
          </span>
          Threat Detection Agent
        </a>
        <div className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
          <a href="#features">Features</a>
          <a href="#architecture">Architecture</a>
          <a href="#croo">CROO</a>
          <a href="#roadmap">Roadmap</a>
        </div>
      </nav>

      <section id="top" className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 pt-20 lg:grid-cols-[1.02fr_0.98fr] lg:pt-28">
        <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ duration: 0.65 }}>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-croo/30 bg-croo/10 px-4 py-2 text-sm font-medium text-croo shadow-glow-sm">
            <Activity className="h-4 w-4" />
            Rule-Based Security + CROO Network
          </div>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.04] text-white sm:text-6xl lg:text-7xl">
            Threat Detection Agent
          </h1>
          <p className="mt-5 text-xl font-medium text-croo sm:text-2xl">
            Rule-Based Browser Security Agent built with CROO
          </p>
          <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
            Threat Detection Agent analyzes websites in real time to detect phishing attempts and suspicious online activity. It provides explainable security reports through a Chrome extension (TrustTab) and exposes its capabilities as a reusable service on the CROO Network.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a className="button-primary" href={links.github}>
              <Github className="h-5 w-5" />
              View on GitHub
            </a>
            <a className="button-secondary" href={links.demo}>
              <Play className="h-5 w-5" />
              View Screens
            </a>
            <a className="button-secondary" href={links.croo}>
              <Network className="h-5 w-5" />
              CROO Agent
            </a>
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-xl"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12 }}
        >
          <div className="hero-console">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-300" />
                <span className="h-3 w-3 rounded-full bg-croo" />
              </div>
              <span className="text-xs uppercase tracking-[0.24em] text-zinc-400">TrustTab Analysis</span>
            </div>
            <div className="space-y-5 p-5 sm:p-7">
              <div className="rounded-lg border border-croo/25 bg-croo/10 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-zinc-400">Output</p>
                    <p className="mt-1 text-3xl font-semibold text-croo sm:text-4xl">Explainable Risk Report</p>
                  </div>
                  <ShieldCheck className="h-16 w-16 text-croo drop-shadow-[0_0_18px_rgba(108,255,91,0.55)]" />
                </div>
              </div>
              {heroSignals.map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.045] px-4 py-3 text-sm text-zinc-200">
                  <span className="flex items-center gap-3">
                    <BadgeCheck className="h-5 w-5 shrink-0 text-croo" />
                    {item.label}
                  </span>
                  <span className="font-semibold text-croo">{item.value}</span>
                </div>
              ))}
              <div className="rounded-lg border border-white/10 bg-black/30 p-4 text-sm leading-6 text-zinc-300">
                The agent returns a verdict, confidence context, detected evidence, and recommended action instead of a black-box yes/no result.
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </header>
  );
}

function Features() {
  return (
    <section id="features" className="section-shell">
      <SectionHeading eyebrow="Capabilities" title="Built for real browser security">
        Threat Detection Agent combines browser context, rule-based analysis, explainable reports, and CROO-based service reuse.
      </SectionHeading>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
            >
              <GlassCard className="h-full p-5">
                <Icon className="mb-5 h-8 w-8 text-croo" />
                <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-300">{feature.text}</p>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="section-shell">
      <SectionHeading eyebrow="Workflow" title="How it works" />
      <div className="grid gap-4 lg:grid-cols-4">
        {workflow.map((step, index) => (
          <motion.div
            key={step}
            className="relative"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
          >
            <GlassCard className="h-full p-6">
              <span className="mb-6 grid h-12 w-12 place-items-center rounded-full bg-croo text-lg font-bold text-black shadow-glow">
                {index + 1}
              </span>
              <p className="text-base leading-7 text-zinc-100">{step}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Architecture() {
  return (
    <section id="architecture" className="section-shell">
      <SectionHeading eyebrow="System Design" title="Animated agent architecture">
        The browser extension, frontend, backend, analysis pipeline, and CROO provider form a reusable threat intelligence service.
      </SectionHeading>
      <div className="mx-auto max-w-4xl">
        <div className="architecture-line" />
        <div className="space-y-4">
          {architecture.map((node, index) => {
            const Icon = node.icon;
            return (
              <motion.div
                key={node.label}
                className="architecture-node"
                initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
              >
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-croo/35 bg-croo/10">
                    <Icon className="h-6 w-6 text-croo" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">{node.label}</h3>
                    <p className="text-sm text-zinc-400">{node.detail}</p>
                  </div>
                </div>
                {index < architecture.length - 1 ? <div className="flow-arrow">↓</div> : null}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CrooIntegration() {
  return (
    <section id="croo" className="section-shell">
      <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading eyebrow="CROO Integration" title="Registered as a CROO Agent">
          Threat Detection Agent uses CROO primitives to make phishing and suspicious activity detection discoverable, invokable, and useful to other agents.
        </SectionHeading>
        <GlassCard className="p-6">
          <div className="grid gap-3 sm:grid-cols-2">
            {crooItems.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-4 py-4 text-sm font-medium text-white">
                <Fingerprint className="h-5 w-5 text-croo" />
                {item}
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  );
}

function TechnologyStack() {
  return (
    <section className="section-shell">
      <SectionHeading eyebrow="Technology Stack" title="Modern, practical, hackathon-ready" />
      <div className="flex flex-wrap justify-center gap-3">
        {stack.map((tech, index) => (
          <motion.span
            key={tech}
            className="tech-badge"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.04 }}
          >
            <Zap className="h-4 w-4 text-croo" />
            {tech}
          </motion.span>
        ))}
      </div>
    </section>
  );
}

function Screenshots() {
  return (
    <section id="screenshots" className="section-shell">
      <SectionHeading eyebrow="Product Surfaces" title="What the project exposes">
        These panels map to the actual surfaces of the system: the Chrome extension, the analysis report, the CROO agent profile, and the architecture.
      </SectionHeading>
      <div className="grid gap-5 md:grid-cols-2">
        {screenshots.map((shot, index) => {
          const Icon = shot.icon;
          return (
            <motion.div
              key={shot.title}
              className="screenshot-card"
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <div className="screenshot-grid">
                <span className="rounded-full border border-croo/30 bg-croo/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-croo">
                  {shot.meta}
                </span>
                <Icon className="mt-6 h-12 w-12 text-croo" />
                <p className="mt-4 text-lg font-semibold text-white">{shot.title}</p>
                <p className="mt-3 max-w-sm text-center text-sm leading-6 text-zinc-300">{shot.text}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

function Roadmap() {
  return (
    <section id="roadmap" className="section-shell">
      <SectionHeading eyebrow="Roadmap" title="Next security intelligence upgrades">
        The current build focuses on browser-triggered analysis and CROO service exposure; these are the next concrete improvements for stronger detection quality.
      </SectionHeading>
      <div className="relative mx-auto max-w-4xl">
        <div className="absolute left-4 top-0 hidden h-full w-px bg-croo/30 sm:block" />
        <div className="space-y-4">
          {roadmap.map((item, index) => (
            <motion.div
              key={item}
              className="timeline-card"
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <span className="timeline-dot" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-croo">Planned Upgrade {index + 1}</p>
                <h3 className="mt-1 text-lg font-semibold text-white">{item}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 text-sm text-zinc-400 md:flex-row md:items-center md:justify-between">
        <p>Threat Detection Agent. Explainable browser security built with CROO.</p>
        <div className="flex flex-wrap gap-4">
          <a href={links.github}>GitHub</a>
          <a href={links.dorahacks}>DoraHacks</a>
          <a href="https://croo.network/">CROO Network</a>
          <a href={links.license}>MIT License</a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-graphite text-white">
      <Hero />
      <Features />
      <HowItWorks />
      <Architecture />
      <CrooIntegration />
      <TechnologyStack />
      <Screenshots />
      <Roadmap />
      <Footer />
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);