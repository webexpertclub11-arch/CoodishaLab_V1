import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: "Codisha Labs transformed our legacy backend into a lightning-fast distributed architecture. The team deployed our full platform in just 7 days with zero downtime.",
    author: "Jessica Lin",
    role: "VP of Engineering, Visionix",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    glow: "rgba(139, 92, 246, 0.4)"
  },
  {
    quote: "Finding elite engineering talent was our biggest bottleneck until we partnered with Codisha. Their architects deliver Silicon Valley quality code with unmatched dedication.",
    author: "David Vance",
    role: "Founder & CEO, PinSpace",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    glow: "rgba(251, 191, 36, 0.4)"
  }
];

const Testimonials = () => {
  return (
    <section style={{ padding: '6rem 0', position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="section-badge">Client Trust</span>
          <h2 className="section-title">Loved by High-Growth Teams</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Hear directly from the technology leaders who rely on Codisha Labs to engineer their mission-critical products.
          </p>
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '2rem',
          maxWidth: '1000px',
          margin: '0 auto'
        }}>
          {testimonials.map((item, idx) => (
            <motion.div 
              key={idx} 
              className="glass-card"
              style={{
                padding: '2.5rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              <div>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '1.2rem' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="#FBBF24" color="#FBBF24" />
                  ))}
                </div>
                <p style={{
                  fontSize: '1.05rem',
                  lineHeight: '1.7',
                  color: '#E2E8F0',
                  marginBottom: '2rem',
                  fontStyle: 'italic'
                }}>
                  "{item.quote}"
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: '2px solid rgba(255, 255, 255, 0.2)',
                  boxShadow: `0 0 15px ${item.glow}`
                }}>
                  <img src={item.avatar} alt={item.author} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: '700', color: '#FFFFFF' }}>{item.author}</h4>
                  <span style={{ color: '#94A3B8', fontSize: '0.82rem' }}>{item.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
