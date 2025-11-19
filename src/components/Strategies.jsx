import React from 'react';

const strategies = [
  {name:'Core Equity Allocation', risk:'Moderate risk', bullets:['For long-horizon capital growth','Tax-aware optimization','Factor & sector balance']},
  {name:'Income & Stability', risk:'Low–Moderate risk', bullets:['For distribution-focused portfolios','Multi-source yield layering','Capital preservation bias']},
  {name:'Alternatives & Private Markets', risk:'Higher risk', bullets:['For diversification and non-linearity','Access to private strategies','Inflation & regime hedging']},
];
export default function Strategies(){
  return (
    <section id="strategies" className="py-20 border-t border-slate-100" aria-labelledby="strategies-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-16 lg:grid-cols-2">
        <div>
          <h2 id="strategies-heading" className="text-3xl font-bold text-navy mb-6">Strategies built for tomorrow’s markets</h2>
          <p className="text-lg text-slate-700 mb-6">A disciplined range of allocations designed for compounding, resilience, and optionality across cycles.</p>
          <ul className="space-y-3 text-sm text-slate-600 list-disc pl-5">
            {['Core Equity','Income & Stability','Alternatives & Private Markets','Global Multi-Asset','Thematic & Innovation'].map(i=> <li key={i}>{i}</li>)}
          </ul>
        </div>
        <div className="space-y-6">
          {strategies.map(s => (
            <article key={s.name} className="rounded-2xl border border-slate-200 p-6 bg-white shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-navy text-sm">{s.name}</h3>
                <span className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600">{s.risk}</span>
              </div>
              <ul className="text-sm text-slate-600 space-y-1 list-disc pl-5">
                {s.bullets.map(b => <li key={b}>{b}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
