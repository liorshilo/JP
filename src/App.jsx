import React from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import TrustStrip from './components/TrustStrip.jsx';
import ValuePillars from './components/ValuePillars.jsx';
import Strategies from './components/Strategies.jsx';
import AiExperience from './components/AiExperience.jsx';
import Insights from './components/Insights.jsx';
import Testimonial from './components/Testimonial.jsx';
import PrimaryCta from './components/PrimaryCta.jsx';
import Footer from './components/Footer.jsx';

const BRAND = '[Brand Name]';
const TAGLINE = '[Tagline]';

export default function App() {
  return (
    <>
      <Navbar brand={BRAND} />
      <main>
        <Hero brand={BRAND} />
        <TrustStrip />
        <ValuePillars brand={BRAND} />
        <Strategies />
        <AiExperience />
        <Insights />
        <Testimonial />
        <PrimaryCta />
      </main>
      <Footer brand={BRAND} tagline={TAGLINE} />
    </>
  );
}
