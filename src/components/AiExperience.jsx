import React from 'react';

export default function AiExperience(){
  return (
    <section className="py-20 bg-gradient-soft" aria-labelledby="ai-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <h2 id="ai-heading" className="text-3xl font-bold text-navy mb-4">Your wealth, ready for the age of AI.</h2>
          <p className="text-lg text-slate-700">A structured, secure digital layer engineered for both human clarity and machine readability.</p>
        </div>
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="space-y-4">
            <h3 className="font-semibold text-navy text-sm">Capabilities</h3>
            <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
              <li>Structured content and data for AI assistants and search.</li>
              <li>Secure, API-driven reporting for advisors and clients.</li>
              <li>Clean information architecture designed for machine readability.</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="font-semibold text-navy text-sm">Modernization steps</h3>
            <ol className="space-y-2 text-sm text-slate-600 list-decimal pl-5">
              <li>Audit & blueprint existing data architecture</li>
              <li>Implement modular API / reporting layer</li>
              <li>Normalize content taxonomy & tagging</li>
              <li>Governance & versioned change control</li>
              <li>Continuous enrichment & feed optimization</li>
            </ol>
          </div>
          <div className="space-y-4">
            <h3 className="font-semibold text-navy text-sm">Outcome</h3>
            <p className="text-sm leading-relaxed text-slate-600">Clients and advisors gain unified, query-ready intelligence. Future integrations—AI copilots, portals, advanced analytics—connect seamlessly without costly retrofits.</p>
            <p className="text-xs text-slate-500">Designed to integrate seamlessly with future AI tools, client portals, and reporting systems.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
