import React from 'react';

export default function TrustStrip(){
  return (
    <section className="py-12 bg-slate-50 border-y border-slate-100" aria-label="Trust badges">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-slate-600 mb-6">Trusted by family offices, high-net-worth individuals, and institutional investors.</p>
        <div className="flex flex-wrap justify-center gap-8 text-xs uppercase tracking-wide text-slate-400">
          {['Family Offices','Wealth Managers','Foundations','Advisors','Institutions','Endowments'].map(item => <span key={item} className="opacity-70">{item}</span>)}
        </div>
      </div>
    </section>
  );
}
