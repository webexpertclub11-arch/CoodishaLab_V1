import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const openings = [
  {
    title: 'Senior Full-Stack Architect',
    type: 'Full-time · Remote',
    location: 'Bhubaneswar / Remote',
    description: 'Lead architecture and development of scalable React & Node.js enterprise applications.',
  },
  {
    title: 'AI / LLM Systems Engineer',
    type: 'Full-time · Remote',
    location: 'Remote (India)',
    description: 'Design and deploy autonomous multi-agent pipelines, RAG frameworks, and fine-tuned models.',
  },
  {
    title: 'Cloud DevOps & Infrastructure Lead',
    type: 'Full-time · Hybrid',
    location: 'Bhubaneswar',
    description: 'Manage AWS/GCP Kubernetes clusters, CI/CD pipelines, and zero-trust security infrastructure.',
  },
  {
    title: 'Lead Product Designer (UI/UX)',
    type: 'Full-time · Remote',
    location: 'Remote',
    description: 'Craft world-class digital interfaces, design systems, and fluid micro-interactions.',
  },
];

const perks = [
  { emoji: '⚡', title: '6-4 Work Culture', desc: '6 hours/day, 4 days/week dedicated to high-leverage focus.' },
  { emoji: '🌐', title: '100% Remote-First', desc: 'Work from anywhere with asynchronous autonomy and flexibility.' },
  { emoji: '🚀', title: 'Hyper-Growth Equity', desc: 'Competitive compensation packages with company equity options.' },
  { emoji: '💻', title: 'Top-Tier Gear', desc: 'Fully funded M-series MacBooks and high-end home workspace setups.' },
];

const CareersPage = () => {
  return (
    <div>
      <section className="page-header">
        <div className="container">
          <span className="section-badge">Join The Squad</span>
          <h1>Build the Future With Us</h1>
          <p>
            We are looking for ambitious engineers and designers obsessed with craft, speed, and pushing the boundaries of technology.
          </p>
        </div>
      </section>

      {/* Perks */}
      <section style={{ padding: '0 0 6rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 className="section-title">Built For Engineers, By Engineers</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              We created the company we always dreamed of working for.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {perks.map((perk, idx) => (
              <motion.div
                key={idx}
                className="glass-card"
                style={{ padding: '2.2rem 1.8rem', textAlign: 'center' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{perk.emoji}</div>
                <h4 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '0.4rem', color: '#FFFFFF' }}>
                  {perk.title}
                </h4>
                <p style={{ color: '#94A3B8', fontSize: '0.92rem', lineHeight: '1.6' }}>{perk.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section style={{ padding: '0 0 6rem 0' }}>
        <div className="container" style={{ maxWidth: '850px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 className="section-title">Open Opportunities</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {openings.map((job, idx) => (
              <motion.div
                key={idx}
                className="glass-card"
                style={{
                  padding: '2rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1.5rem',
                  flexWrap: 'wrap',
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <div style={{ flex: '1 1 320px' }}>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '0.4rem', color: '#FFFFFF' }}>
                    {job.title}
                  </h3>
                  <p style={{ color: '#94A3B8', fontSize: '0.92rem', marginBottom: '0.8rem', lineHeight: '1.6' }}>
                    {job.description}
                  </p>
                  <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#CBD5E1', fontSize: '0.85rem' }}>
                      <Briefcase size={14} color="#A78BFA" /> {job.type}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#CBD5E1', fontSize: '0.85rem' }}>
                      <MapPin size={14} color="#A78BFA" /> {job.location}
                    </span>
                  </div>
                </div>
                <Link to="/contact" className="btn-pill-glow">
                  <span>Apply Now</span>
                  <ChevronRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CareersPage;
