import React from 'react';

const insights = [
  {tag:'Macro',title:'Early-cycle indicators and liquidity regimes',summary:'How structural liquidity shifts frame dispersion and factor rotation in transitioning market environments.'},
  {tag:'Risk',title:'Stress-testing multi-asset resilience',summary:'Scenario matrices and adaptive hedging frameworks for forward volatility regimes.'},
  {tag:'Innovation',title:'Data structuring for AI-ready reporting',summary:'Architectures enabling low-friction integration with analytical, advisory, and client engagement layers.'},
];
export default function Insights(){
  return (
    <section id="insights" className="py-20" aria-labelledby="insights-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-6">
          <div>
            <h2 id="insights-heading" className="text-3xl font-bold text-navy mb-4">Latest insights from our research team</h2>
            <p className="text-lg text-slate-700 max-w-2xl">Brief intelligence snapshots—structured for clarity and long-horizon perspective.</p>
          </div>
          <a href="#research" className="text-sm font-medium text-navy hover:underline">View all research →</a>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {insights.map(a => (
            <article key={a.title} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow" aria-labelledby={a.title}>
              <span className="text-xs uppercase tracking-wide text-accent font-semibold">{a.tag}</span>
              <h3 className="mt-3 font-semibold text-navy text-sm group-hover:underline">{a.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{a.summary}</p>
              <a href="#read" className="mt-3 inline-flex text-xs font-medium text-navy hover:underline">Read insight →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
