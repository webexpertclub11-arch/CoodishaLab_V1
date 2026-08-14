import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Sparkles } from 'lucide-react';

const CtaBanner = () => {
  return (
    <section style={{ padding: '6rem 0', position: 'relative' }}>
      <div className="container">
        <motion.div 
          className="glass-card"
          style={{
            padding: '4.5rem 2rem',
            textAlign: 'center',
            background: 'linear-gradient(135deg, rgba(26, 20, 60, 0.9) 0%, rgba(13, 13, 30, 0.95) 100%)',
            border: '1px solid rgba(139, 92, 246, 0.3)',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(139, 92, 246, 0.2)',
            position: 'relative',
            overflow: 'hidden'
          }}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Ambient Glows Inside Banner */}
          <div style={{
            position: 'absolute',
            top: '-50%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '400px',
            height: '250px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.35) 0%, transparent 70%)',
            filter: 'blur(40px)',
            pointerEvents: 'none'
          }} />

          <div style={{ position: 'relative', zIndex: 5, maxWidth: '680px', margin: '0 auto' }}>
            <div className="section-badge" style={{ marginBottom: '1.2rem' }}>
              <Sparkles size={14} />
              <span>Ready When You Are</span>
            </div>

            <h2 style={{
              fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
              fontWeight: '800',
              fontFamily: 'var(--font-display)',
              color: '#FFFFFF',
              letterSpacing: '-0.03em',
              lineHeight: '1.15',
              marginBottom: '1.2rem'
            }}>
              Ready to Unlock Top Engineering Talent?
            </h2>

            <p style={{
              fontSize: '1.1rem',
              color: '#CBD5E1',
              lineHeight: '1.7',
              marginBottom: '2.5rem'
            }}>
              Deploy your custom web platform, AI software, or operational portal in just 7 days.
            </p>

            <Link to="/contact" className="btn-pill-glow" style={{ padding: '0.85rem 2.2rem', fontSize: '1rem' }}>
              <span>Start Your Project</span>
              <ChevronRight size={18} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaBanner;
