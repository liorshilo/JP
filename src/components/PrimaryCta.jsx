import React from 'react';

export default function PrimaryCta(){
  return (
    <section className="py-16 bg-navy text-white" aria-labelledby="primary-cta-heading">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 id="primary-cta-heading" className="text-2xl font-bold mb-6">Ready to modernize your wealth strategy and digital presence?</h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#book" className="inline-flex items-center justify-center rounded-md bg-white text-navy font-semibold px-8 py-3 text-sm shadow-sm hover:bg-slate-200 transition-colors">Book an introductory call</a>
          <a href="#download" className="inline-flex items-center justify-center rounded-md border border-white/40 text-white font-medium px-8 py-3 text-sm hover:bg-white/10 transition-colors">Download our firm overview (PDF)</a>
        </div>
      </div>
    </section>
  );
}
