import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Discovery & Blueprint',
    desc: 'We map system architectures, define tech stacks, and align on KPIs in a 48-hour discovery sprint.',
    accent: '#8B5CF6'
  },
  {
    num: '02',
    title: 'Rapid Engineering',
    desc: 'Senior squads build full-stack interfaces, APIs, and scalable DB schemas with daily progress commits.',
    accent: '#EC4899'
  },
  {
    num: '03',
    title: 'Testing & Hardening',
    desc: 'Rigorous end-to-end security audits, automated stress testing, and performance optimization.',
    accent: '#F59E0B'
  },
  {
    num: '04',
    title: '7-Day Production Go-Live',
    desc: 'Instant cloud deployment with CI/CD automation, monitoring telemetry, and guaranteed SLAs.',
    accent: '#3B82F6'
  },
];

const Process = () => {
  return (
    <section style={{ padding: '6rem 0', position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="section-badge">How It Works</span>
          <h2 className="section-title">From Concept to Production in 7 Days</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A precision-engineered delivery pipeline that eliminates bottlenecks and maximizes software quality.
          </p>
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.5rem',
        }}>
          {steps.map((step, idx) => (
            <motion.div 
              key={idx} 
              className="glass-card"
              style={{
                padding: '2.2rem 1.8rem',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
              }}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
            >
              <div style={{
                fontSize: '2rem',
                fontWeight: '800',
                fontFamily: 'var(--font-display)',
                color: step.accent,
                opacity: 0.8,
                marginBottom: '1rem'
              }}>
                {step.num}
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#FFFFFF', marginBottom: '0.6rem' }}>
                {step.title}
              </h3>
              <p style={{ color: '#94A3B8', fontSize: '0.94rem', lineHeight: '1.65' }}>
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
