import React from 'react';

export default function Footer({ brand, tagline }){
  return (
    <footer className="bg-white border-t border-slate-200" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer</h2>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid gap-12 md:grid-cols-3">
        <div className="space-y-4">
          <h3 className="font-semibold text-navy text-sm">{brand}</h3>
          <p className="text-sm text-slate-600 leading-relaxed">{tagline}. Institutional-grade strategies, transparent governance, and AI-ready infrastructure—built for long-horizon capital.</p>
        </div>
        <div className="space-y-4">
          <h3 className="font-semibold text-navy text-sm">Navigate</h3>
          <ul className="space-y-2 text-sm text-slate-600">
            {['About','Strategies','Research','Insights','Contact'].map(i => <li key={i}><a href={`#${i.toLowerCase()}`} className="hover:text-navy">{i}</a></li>)}
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="font-semibold text-navy text-sm">Compliance & Legal</h3>
          <ul className="space-y-2 text-sm text-slate-600">
            {['Regulatory information','Privacy policy','Terms & conditions','Disclosures'].map(i => <li key={i}><a href="#" className="hover:text-navy">{i}</a></li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-xs text-slate-500 flex flex-col sm:flex-row gap-2 sm:justify-between">
          <p>© [Year] {brand}. All rights reserved.</p>
          <p>Investment involves risk. This is not an offer to buy or sell securities.</p>
        </div>
      </div>
    </footer>
  );
}
