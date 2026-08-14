import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  {
    title: 'FinVault Core',
    category: 'FinTech Platform',
    description: 'High-throughput payment orchestration engine processing 1.2M daily transactions with sub-50ms latency.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
    gradient: 'linear-gradient(135deg, rgba(139, 92, 246, 0.25) 0%, rgba(59, 130, 246, 0.2) 100%)',
    metrics: '99.99% Uptime'
  },
  {
    title: 'NeuroScribe AI',
    category: 'GenAI SaaS',
    description: 'Autonomous multi-agent document analysis and synthesis engine for enterprise compliance.',
    tags: ['Next.js', 'Python', 'FastAPI', 'LangChain'],
    gradient: 'linear-gradient(135deg, rgba(236, 72, 153, 0.25) 0%, rgba(139, 92, 246, 0.2) 100%)',
    metrics: '10x Faster Workflows'
  },
  {
    title: 'OmniTrack Cloud',
    category: 'Logistics ERP',
    description: 'Real-time fleet telemetry and smart routing platform coordinating 5,000+ commercial vehicles.',
    tags: ['TypeScript', 'Go', 'AWS', 'Docker'],
    gradient: 'linear-gradient(135deg, rgba(251, 191, 36, 0.2) 0%, rgba(244, 114, 182, 0.2) 100%)',
    metrics: '34% Fuel Savings'
  },
];

const CaseStudies = () => {
  return (
    <section style={{ padding: '6rem 0', position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="section-badge">Case Studies</span>
          <h2 className="section-title">Proven Engineering DNA</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Take a look under the hood at high-impact digital products engineered and scaled by our squads.
          </p>
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem'
        }}>
          {projects.map((project, idx) => (
            <motion.div 
              key={idx} 
              className="glass-card"
              style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
            >
              {/* Preview Graphic Area */}
              <div style={{ 
                height: '190px', 
                background: project.gradient,
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{
                    fontSize: '0.78rem',
                    fontWeight: '700',
                    color: '#FFFFFF',
                    background: 'rgba(0, 0, 0, 0.4)',
                    padding: '0.3rem 0.8rem',
                    borderRadius: 'var(--radius-full)',
                    border: '1px solid rgba(255, 255, 255, 0.15)'
                  }}>
                    {project.category}
                  </span>
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'rgba(0, 0, 0, 0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(255, 255, 255, 0.15)'
                  }}>
                    <ExternalLink size={16} color="#FFFFFF" />
                  </div>
                </div>

                <div style={{
                  fontSize: '0.88rem',
                  fontWeight: '700',
                  color: '#C4B5FD',
                  letterSpacing: '0.02em'
                }}>
                  Impact: {project.metrics}
                </div>
              </div>

              {/* Card Body */}
              <div style={{ padding: '1.8rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#FFFFFF', marginBottom: '0.6rem' }}>
                  {project.title}
                </h3>
                <p style={{ color: '#94A3B8', fontSize: '0.94rem', lineHeight: '1.65', marginBottom: '1.5rem', flexGrow: 1 }}>
                  {project.description}
                </p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {project.tags.map((tag, i) => (
                    <span key={i} style={{ 
                      fontSize: '0.78rem', 
                      padding: '0.25rem 0.7rem', 
                      background: 'rgba(255, 255, 255, 0.05)', 
                      color: '#CBD5E1', 
                      borderRadius: 'var(--radius-full)',
                      border: '1px solid rgba(255, 255, 255, 0.08)'
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link to="/portfolio" className="btn-pill-dark">
            <span>View Complete Portfolio</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
