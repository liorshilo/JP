import React from 'react';

const pillars = [
  {title:'Institutional-grade portfolio construction',desc:'Rigorous diversification, disciplined risk budgeting, and adaptive allocation aligned to long-term objectives.'},
  {title:'AI-enhanced risk & research engine',desc:'Structured analytics surface early signals, scenario stressors, and granular factor insights for better decisions.'},
  {title:'Transparent, client-first governance',desc:'Clear reporting, documented processes, and alignment frameworks supporting oversight and accountability.'},
  {title:'Secure, future-proof digital infrastructure',desc:'API-driven architecture, modular data layers, and resilient integrations enabling continuous modernization.'},
];
export default function ValuePillars({ brand }){
  return (
    <section id="about" className="py-20" aria-labelledby="pillars-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <h2 id="pillars-heading" className="text-3xl font-bold text-navy mb-4">What sets {brand} apart</h2>
          <p className="text-lg text-slate-700">We unite disciplined portfolio construction with forward-looking technology and governance designed for clarity and resilience.</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(p => (
            <div key={p.title} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-10 h-10 mb-4 rounded-lg bg-gradient-soft flex items-center justify-center text-navy font-semibold text-sm">Icon</div>
              <h3 className="font-semibold text-navy mb-2 text-sm">{p.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
