import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Zap, ShieldCheck, Award } from 'lucide-react';
import styles from './About.module.css';

const highlights = [
  {
    icon: <Zap size={24} color="#FBBF24" />,
    title: 'Rapid 7-Day Deployments',
    description: 'We eliminate bloated agile overhead to ship production-grade architectures at blistering velocity.'
  },
  {
    icon: <Sparkles size={24} color="#C084FC" />,
    title: 'Silicon-Valley Grade Code',
    description: 'Every codebase is handcrafted with clean design patterns, modularity, and comprehensive test coverage.'
  },
  {
    icon: <ShieldCheck size={24} color="#60A5FA" />,
    title: 'Battle-Tested Infrastructure',
    description: 'Built for millions of requests with automated autoscaling, DDOS protection, and high-security compliance.'
  },
  {
    icon: <Award size={24} color="#F472B6" />,
    title: 'Dedicated Talent Squads',
    description: 'Direct access to senior full-stack architects and AI engineers dedicated exclusively to your roadmap.'
  }
];

const About = () => {
  return (
    <section id="about" className={styles.aboutSection}>
      <div className={`container ${styles.aboutContainer}`}>
        <div className={styles.header}>
          <span className="section-badge">Why Codisha Labs</span>
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Engineering Excellence Meets Unstoppable Speed
          </motion.h2>
          <motion.p 
            className="section-subtitle"
            style={{ margin: '0 auto' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            We empower founders and enterprises to bypass lengthy hiring cycles and instantly deploy pre-vetted senior software teams.
          </motion.p>
        </div>

        <div className={styles.grid}>
          {highlights.map((item, index) => (
            <motion.div 
              key={index}
              className="glass-card"
              style={{ padding: '2rem' }}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={styles.iconContainer}>
                {item.icon}
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDescription}>{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
