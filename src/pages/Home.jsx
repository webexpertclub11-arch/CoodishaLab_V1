import React from 'react';
import Hero from '../components/Hero';
import StatsGrid from '../components/StatsGrid';
import About from '../components/About';
import Services from '../components/Services';
import CaseStudies from '../components/CaseStudies';
import Process from '../components/Process';
import Testimonials from '../components/Testimonials';
import CtaBanner from '../components/CtaBanner';

const Home = () => {
  return (
    <div className="home-page">
      <Hero />
      <StatsGrid />
      <About />
      <Services />
      <CaseStudies />
      <Process />
      <Testimonials />
      <CtaBanner />
    </div>
  );
};

export default Home;
