import React, { useState } from 'react';

export default function Navbar({ brand }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-100" aria-label="Global navigation">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2 font-semibold text-lg text-navy" aria-label={`${brand} logo`}>[Brand Logo]</div>
          <nav className="hidden lg:flex" aria-label="Primary">
            <ul className="flex items-center gap-8 text-sm font-medium">
              {['About','Strategies','Research','Insights','Contact'].map(item => (
                <li key={item}><a href={`#${item.toLowerCase()}`} className="hover:text-navy transition-colors">{item}</a></li>
              ))}
            </ul>
          </nav>
          <div className="hidden lg:flex items-center gap-3">
            <a href="#talk" className="inline-flex items-center rounded-md bg-navy text-white text-sm font-semibold px-4 py-2 shadow-sm hover:bg-charcoal transition-colors">Talk to our team</a>
            <a href="#login" className="inline-flex items-center rounded-md border border-slate-300 text-sm font-medium px-4 py-2 hover:border-navy hover:text-navy transition-colors">Investor Login</a>
          </div>
          <button aria-controls="mobileMenu" aria-expanded={open} onClick={()=>setOpen(o=>!o)} className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-slate-600 hover:text-navy hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-navy" type="button">
            <span className="sr-only">Open main menu</span>
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
        </div>
      </div>
      <div id="mobileMenu" className={`${open?'':'hidden'} lg:hidden border-t border-slate-100`} aria-label="Mobile navigation">
        <div className="px-4 pt-4 pb-6 space-y-4">
          <nav>
            <ul className="flex flex-col gap-4 text-sm font-medium">
              {['About','Strategies','Research','Insights','Contact'].map(item => (
                <li key={item}><a href={`#${item.toLowerCase()}`} className="block hover:text-navy">{item}</a></li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col gap-3 pt-4">
            <a href="#talk" className="inline-flex justify-center rounded-md bg-navy text-white text-sm font-semibold px-4 py-2 shadow-sm hover:bg-charcoal transition-colors">Talk to our team</a>
            <a href="#login" className="inline-flex justify-center rounded-md border border-slate-300 text-sm font-medium px-4 py-2 hover:border-navy hover:text-navy transition-colors">Investor Login</a>
          </div>
        </div>
      </div>
    </header>
  );
}
