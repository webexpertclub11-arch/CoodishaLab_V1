import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Specialists Network', value: '20k+', sub: 'Pre-vetted engineers' },
  { label: 'Fast Deployment', value: '7 Days', sub: 'From idea to production' },
  { label: 'Client Satisfaction', value: '99.4%', sub: 'Over 120+ enterprises' },
  { label: 'Scalable Ecosystems', value: '150+', sub: 'Apps delivered globally' },
];

const StatsGrid = () => {
  return (
    <section style={{ padding: '4rem 1rem', position: 'relative' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.5rem',
        }}>
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              className="glass-card"
              style={{
                padding: '2rem 1.5rem',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div style={{
                position: 'absolute',
                top: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: '80px',
                height: '2px',
                background: 'linear-gradient(90deg, transparent, #8B5CF6, transparent)'
              }} />
              
              <div style={{
                fontSize: 'clamp(2.4rem, 3.5vw, 3.2rem)',
                fontWeight: '800',
                color: '#FFFFFF',
                fontFamily: 'var(--font-display)',
                letterSpacing: '-0.03em',
                lineHeight: '1.1'
              }}>
                {stat.value}
              </div>

              <div style={{
                fontSize: '1rem',
                fontWeight: '600',
                color: '#E2E8F0',
                marginTop: '0.5rem',
              }}>
                {stat.label}
              </div>

              <div style={{
                fontSize: '0.82rem',
                color: '#94A3B8',
                marginTop: '0.25rem',
              }}>
                {stat.sub}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsGrid;
