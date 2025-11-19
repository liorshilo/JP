import React from 'react';

export default function Testimonial(){
  return (
    <section className="py-20 border-t border-slate-100" aria-labelledby="testimonial-heading">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 id="testimonial-heading" className="sr-only">Credibility statement</h2>
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 w-12 h-1 mx-auto rounded-full bg-gradient-card opacity-70"></div>
          <blockquote className="text-xl sm:text-2xl font-medium text-navy leading-relaxed">“[Placeholder testimonial] The discipline of institutional portfolio construction must now converge with data architecture excellence. We focus on both—so capital and information compound together.”</blockquote>
          <p className="mt-6 text-sm font-semibold text-slate-600">[Name], Chief Investment Officer</p>
        </div>
      </div>
    </section>
  );
}
