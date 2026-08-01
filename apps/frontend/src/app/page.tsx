'use client';

import { Activity, ShieldCheck, Link2, Cpu, Server, Database } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0b0f19] p-6 text-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_radial,_rgba(99,102,241,0.15),_transparent_50%)] pointer-events-none" />

      <main className="relative z-10 max-w-4xl space-y-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-400">
          <ShieldCheck className="h-4 w-4 text-indigo-400" />
          Phase 0 Architecture Foundation Complete
        </div>

        <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl font-['Bai_Jamjuree']">
          Alpa<span className="text-indigo-500">URL</span> Architecture Base
        </h1>

        <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
          High-performance distributed SaaS microservices platform. Monorepo architecture with Next.js 15, Node.js Express, Prisma ORM, PostgreSQL, Redis & BullMQ.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 text-left">
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 backdrop-blur-sm">
            <Server className="h-6 w-6 text-indigo-400 mb-3" />
            <h3 className="text-base font-semibold text-white">API Gateway</h3>
            <p className="text-xs text-slate-400 mt-1">NGINX + Express Proxy routing to backend microservices.</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 backdrop-blur-sm">
            <Database className="h-6 w-6 text-cyan-400 mb-3" />
            <h3 className="text-base font-semibold text-white">Prisma & Postgres</h3>
            <p className="text-xs text-slate-400 mt-1">Layered Controller-Service-Repository pattern per microservice.</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 backdrop-blur-sm">
            <Cpu className="h-6 w-6 text-purple-400 mb-3" />
            <h3 className="text-base font-semibold text-white">Redis & BullMQ</h3>
            <p className="text-xs text-slate-400 mt-1">Asynchronous worker node processing for analytics ingestion.</p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-6 pt-4 text-xs text-slate-500">
          <span className="flex items-center gap-1.5"><Activity className="h-3.5 w-3.5 text-emerald-500" /> Gateway: Active</span>
          <span className="flex items-center gap-1.5"><Link2 className="h-3.5 w-3.5 text-indigo-400" /> Monorepo Packages Loaded</span>
        </div>
      </main>
    </div>
  );
}
