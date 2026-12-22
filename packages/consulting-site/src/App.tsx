import {
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  FileCode2,
  Calendar,
  ExternalLink,
  Award,
} from "lucide-react";
import {
  PROFILE,
  PAIN_POINTS,
  AUDIT_WEEKS,
  DELIVERABLES,
  CREDENTIALS,
} from "./data/consultingContent";

export function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Top Navigation */}
      <nav className="bg-slate-950 text-white border-b border-slate-800 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
            <div>
              <span className="font-bold text-sm tracking-tight block">{PROFILE.name}</span>
              <span className="text-[11px] text-slate-400 block">
                Enterprise AI Governance & Cloud Architecture
              </span>
            </div>
          </div>

          <a
            href={PROFILE.bookingUrl}
            target="_blank"
            rel="noreferrer" 
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg transition flex items-center gap-1.5"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book 15-Min Review</span>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="bg-slate-900 text-white py-20 px-6 border-b border-slate-800">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-emerald-400 text-xs font-medium">
            <span>Principal Cloud & AI Systems Advisory • {PROFILE.location}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Turn Non-Deterministic GenAI Prototypes into{" "}
            <span className="text-emerald-400">Auditable Enterprise Production</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            I help engineering, security, and compliance leaders harden AWS & Bedrock AI
            systems against prompt injection, data exfiltration, hallucinations, and model
            drift—unblocking production sign-off in two weeks.
          </p>

          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <a
              href={PROFILE.bookingUrl}
              target="_blank"
              rel="noreferrer" 
              className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-sm flex items-center gap-2 shadow-sm transition"
            >
              <span>Schedule a 15-Min Architecture Review</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold rounded-xl text-sm border border-slate-700 flex items-center gap-2 transition"
            >
              <FileCode2 className="w-4 h-4 text-blue-400" />
              <span>Inspect Reference Architecture</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </a>
          </div>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-6 py-16 space-y-20">
        {/* Why Enterprise AI Stalls */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900">
              Why Enterprise AI Initiatives Stall Before Launch
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Models are ready for production—most surrounding cloud, access, and evaluation
              architectures are not.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PAIN_POINTS.map((item) => (
              <div
                key={item.title}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-start gap-4"
              >
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-sm text-slate-900">{item.title}</h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Signature 2-Week Audit */}
        <section className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xs space-y-8">
          <div className="border-b border-slate-100 pb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Signature Fixed-Scope Engagement
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              The 2-Week AI Governance & Production Audit
            </h2>
            <p className="text-sm text-slate-600 mt-2 max-w-3xl">
              A hands-on architectural diagnostic and hardening sprint designed to satisfy CISO,
              Legal, and Regulatory compliance requirements without slowing down product velocity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {AUDIT_WEEKS.map((wk) => (
              <div key={wk.phase} className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 bg-slate-100 px-3.5 py-2 rounded-lg">
                  {wk.phase}
                </h3>
                <ul className="space-y-3">
                  {wk.items.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Executive Deliverables */}
          <div className="pt-4 border-t border-slate-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
              Executive & Engineering Deliverables Included
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {DELIVERABLES.map((del) => (
                <div
                  key={del.title}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
                >
                  <span className="text-[10px] font-mono font-bold uppercase text-blue-700">
                    {del.badge}
                  </span>
                  <h4 className="text-xs font-bold text-slate-900">{del.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{del.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Principal Track Record */}
        <section className="space-y-6">
          <div className="flex items-center gap-2.5">
            <Award className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-bold text-slate-900">
              Regulated Enterprise Engineering Track Record
            </h2>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            {CREDENTIALS.map((cred) => (
              <div key={cred} className="flex items-start gap-3 text-xs text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>{cred}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-slate-900 text-white p-10 rounded-3xl text-center space-y-4">
          <h2 className="text-2xl font-bold">Ready to Harden Your AI Architecture?</h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Available for fixed-scope 2-Week AI Governance Audits, Fractional Principal AI
            Architect retainers, and Staff/Principal leadership roles.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <a
              href={PROFILE.bookingUrl}
              target="_blank"
              rel="noreferrer" 
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded-xl transition"
            >
              Contact {PROFILE.name} ({PROFILE.email})
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold rounded-xl border border-slate-700 transition"
            >
              Connect on LinkedIn
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {PROFILE.name} • Enterprise AI Systems & Cloud Architecture
      </footer>
    </div>
  );
}

export default App;
