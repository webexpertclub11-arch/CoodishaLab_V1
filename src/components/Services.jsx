import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Cloud, Cpu, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './Services.module.css';

const servicesList = [
  {
    icon: <Layout size={26} color="#A78BFA" />,
    title: 'Full-Stack Web Ecosystems',
    description: 'Ultra-fast, scalable frontend & backend architectures built with React, Next.js, and Node.js for high-growth ventures.',
    tags: ['React.js', 'Next.js', 'TypeScript', 'Tailwind']
  },
  {
    icon: <Cpu size={26} color="#F472B6" />,
    title: 'AI & Machine Learning Solutions',
    description: 'Integrate custom LLMs, autonomous agents, and predictive data pipelines seamlessly into your core applications.',
    tags: ['OpenAI', 'LangChain', 'Python', 'Vector DBs']
  },
  {
    icon: <Server size={26} color="#60A5FA" />,
    title: 'Custom CRM / ERP Dashboards',
    description: 'High-performance operational portals, real-time analytics dashboards, and automation suites deployed in 7 days.',
    tags: ['Microservices', 'PostgreSQL', 'Redis', 'GraphQL']
  },
  {
    icon: <Cloud size={26} color="#34D399" />,
    title: 'Cloud Infrastructure & DevOps',
    description: 'Robust serverless and containerized deployment architectures ensuring 99.99% uptime and zero latency bottlenecks.',
    tags: ['AWS', 'Docker', 'Kubernetes', 'CI/CD']
  }
];

const Services = () => {
  return (
    <section id="services" className={styles.servicesSection}>
      <div className={`container ${styles.servicesContainer}`}>
        <div className={styles.header}>
          <span className="section-badge">Our Solutions</span>
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Engineered For Explosive Growth
          </motion.h2>
          <motion.p 
            className="section-subtitle"
            style={{ margin: '0 auto' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            We deploy dedicated product squads with deep technical mastery to build, scale, and maintain your mission-critical software.
          </motion.p>
        </div>

        <div className={styles.grid}>
          {servicesList.map((service, index) => (
            <motion.div 
              key={index}
              className="glass-card"
              style={{ padding: '2rem' }}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={styles.cardHeader}>
                <div className={styles.iconContainer}>
                  {service.icon}
                </div>
                <h3 className={styles.cardTitle}>{service.title}</h3>
              </div>
              <p className={styles.cardDescription}>{service.description}</p>
              
              <div className={styles.tags}>
                {service.tags.map((tag, i) => (
                  <span key={i} className={styles.tag}>{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <Link to="/services" className="btn-pill-dark">
            <span>Explore All Solutions</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;
