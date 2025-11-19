import React from 'react';
import BitcoinChart from './BitcoinChart';

export default function Hero({ brand }) {
  return (
    <section className="relative pt-20 pb-24" aria-labelledby="hero-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-2 items-start">
        <div>
          <p className="text-xs uppercase tracking-wide font-semibold text-accent mb-4">AI-Ready Wealth & Asset Management</p>
          <h1 id="hero-heading" className="text-5xl sm:text-6xl lg:text-7xl font-bold text-navy leading-tight mb-6">{brand} – A new standard in digital finance.</h1>
          <p className="text-lg leading-relaxed text-slate-700 max-w-xl mb-8">We build institutional-grade portfolios and modern, AI-ready digital infrastructure designed for clarity, governance, and long-term resilience in evolving markets.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#call" className="inline-flex items-center justify-center rounded-md bg-navy text-white font-semibold px-6 py-3 text-sm shadow-sm hover:bg-charcoal transition-colors">Schedule a strategy call</a>
            <a href="#approach" className="inline-flex items-center justify-center rounded-md border border-slate-300 text-sm font-medium px-6 py-3 hover:border-navy hover:text-navy transition-colors">View investment approach</a>
          </div>
        </div>
        <div>
          <div className="rounded-2xl border border-slate-200 p-6 shadow-sm bg-white">
            <h2 className="text-sm font-semibold text-slate-600 tracking-wide uppercase mb-4">Bitcoin Live Price (30 Days)</h2>
            <div className="rounded-xl mb-6 overflow-hidden bg-gradient-card">
              <BitcoinChart />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              {[['AUM','$[Value]B'],['Client retention','[Value]%'],['Years track record','[Value]+'],['Strategies','[Value]']].map(([label,val]) => (
                <div key={label} className="flex flex-col gap-1">
                  <span className="text-xs uppercase tracking-wide text-slate-500">{label}</span>
                  <span className="font-semibold text-navy">{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
