import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { 
  SiReact, 
  SiNodedotjs, 
  SiPython, 
  SiMongodb, 
  SiTypescript, 
  SiNextdotjs, 
  SiDocker, 
  SiPostgresql, 
  SiGraphql, 
  SiRedis
} from 'react-icons/si';
import { FaJava, FaAws } from 'react-icons/fa';
import styles from './Hero.module.css';

// Tech stack data arranged across 3 concentric orbiting tracks
const innerOrbitTech = [
  {
    name: 'React.js',
    category: 'MERN Frontend',
    icon: <SiReact size={26} color="#61DAFB" />,
    glow: 'rgba(97, 218, 251, 0.7)',
    angle: 0, // 0 deg
  },
  {
    name: 'Node.js',
    category: 'MERN Backend',
    icon: <SiNodedotjs size={26} color="#68A063" />,
    glow: 'rgba(104, 160, 99, 0.7)',
    angle: 120, // 120 deg
  },
  {
    name: 'MongoDB',
    category: 'MERN Database',
    icon: <SiMongodb size={26} color="#47A248" />,
    glow: 'rgba(71, 162, 72, 0.7)',
    angle: 240, // 240 deg
  }
];

const middleOrbitTech = [
  {
    name: 'Python',
    category: 'AI & Backend',
    icon: <SiPython size={26} color="#FFD438" />,
    glow: 'rgba(255, 212, 56, 0.7)',
    angle: 45,
  },
  {
    name: 'Java',
    category: 'Enterprise Core',
    icon: <FaJava size={26} color="#E76F00" />,
    glow: 'rgba(231, 111, 0, 0.75)',
    angle: 135,
  },
  {
    name: 'TypeScript',
    category: 'Type-Safe Web',
    icon: <SiTypescript size={24} color="#3178C6" />,
    glow: 'rgba(49, 120, 198, 0.7)',
    angle: 225,
  },
  {
    name: 'Next.js',
    category: 'Full-Stack SSR',
    icon: <SiNextdotjs size={26} color="#FFFFFF" />,
    glow: 'rgba(255, 255, 255, 0.65)',
    angle: 315,
  }
];

const outerOrbitTech = [
  {
    name: 'Docker',
    category: 'Containerization',
    icon: <SiDocker size={26} color="#2496ED" />,
    glow: 'rgba(36, 150, 237, 0.7)',
    angle: 20,
  },
  {
    name: 'AWS Cloud',
    category: 'Cloud Infra',
    icon: <FaAws size={28} color="#FF9900" />,
    glow: 'rgba(255, 153, 0, 0.75)',
    angle: 95,
  },
  {
    name: 'PostgreSQL',
    category: 'Relational DB',
    icon: <SiPostgresql size={26} color="#4169E1" />,
    glow: 'rgba(65, 105, 225, 0.75)',
    angle: 170,
  },
  {
    name: 'GraphQL',
    category: 'API Layer',
    icon: <SiGraphql size={26} color="#E535AB" />,
    glow: 'rgba(229, 53, 171, 0.75)',
    angle: 245,
  },
  {
    name: 'Redis',
    category: 'In-Memory Cache',
    icon: <SiRedis size={26} color="#DC382D" />,
    glow: 'rgba(220, 56, 45, 0.75)',
    angle: 310,
  }
];

// Partner logos strip at bottom
const partnerLogos = [
  { name: 'Dreamure', icon: '❖' },
  { name: 'SWITCH.WIN', icon: '⇄' },
  { name: 'GlowSphere', icon: '●' },
  { name: 'PinSpace', icon: '📍' },
  { name: 'Visionix', icon: '✦' }
];

const Hero = () => {
  return (
    <section className={styles.heroSection}>
      {/* Ambient background glows */}
      <div className={styles.ambientAuraTopLeft} aria-hidden="true" />
      <div className={styles.ambientAuraCenter} aria-hidden="true" />

      <div className={`container ${styles.heroContainer}`}>
        {/* Left Column: Headline & CTA */}
        <div className={styles.leftColumn}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className={styles.mainTitle}>
              Unlock Top <br />
              Engineering Talent <br />
              You Thought Was <br />
              Out of Reach – <br />
              <span className={styles.titleSub}>Now Just One Click Away!</span>
            </h1>

            <div className={styles.actionRow}>
              <Link to="/contact" className="btn-pill-dark">
                <span>Start Project</span>
                <ChevronRight size={18} />
              </Link>
            </div>

            {/* Collaborative Cursor Badge (Matching reference "David" badge) */}
            <motion.div 
              className={styles.cursorWrapper}
              initial={{ opacity: 0, scale: 0.8, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <svg className={styles.cursorSvg} width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M4 3L20 11L12 13L9 21L4 3Z" fill="#8B5CF6" stroke="#FFFFFF" strokeWidth="1.5"/>
              </svg>
              <div className={styles.cursorTag}>
                <span>David</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Right Column: Concentric Rotating Orbital Tech Radar */}
        <div className={styles.rightColumn}>
          <div className={styles.orbitStage}>
            {/* Background static radar guide rings */}
            <div className={`${styles.staticRing} ${styles.guideRing1}`} />
            <div className={`${styles.staticRing} ${styles.guideRing2}`} />
            <div className={`${styles.staticRing} ${styles.guideRing3}`} />

            {/* Central Metric */}
            <motion.div 
              className={styles.centralMetric}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.3 }}
            >
              <div className={styles.metricNumber}>MERN+</div>
              <div className={styles.metricLabel}>Full-Stack & Cloud</div>
            </motion.div>

            {/* Orbit Track 1: Inner Orbit (Clockwise 36s) */}
            <div className={`${styles.orbitTrack} ${styles.innerTrack}`}>
              {innerOrbitTech.map((tech, idx) => {
                const radian = (tech.angle * Math.PI) / 180;
                const x = Math.cos(radian) * 105;
                const y = Math.sin(radian) * 105;
                return (
                  <div
                    key={idx}
                    className={styles.nodePositioner}
                    style={{
                      transform: `translate(${x}px, ${y}px)`
                    }}
                  >
                    <div 
                      className={`${styles.techNode} ${styles.counterInner}`}
                      style={{
                        boxShadow: `0 0 25px ${tech.glow}, inset 0 1px 1px rgba(255,255,255,0.25)`
                      }}
                    >
                      {tech.icon}
                      <div className={styles.techTooltip}>
                        <div className={styles.tooltipName}>{tech.name}</div>
                        <div className={styles.tooltipRole}>{tech.category}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Orbit Track 2: Middle Orbit (Counter-Clockwise 48s) */}
            <div className={`${styles.orbitTrack} ${styles.middleTrack}`}>
              {middleOrbitTech.map((tech, idx) => {
                const radian = (tech.angle * Math.PI) / 180;
                const x = Math.cos(radian) * 175;
                const y = Math.sin(radian) * 175;
                return (
                  <div
                    key={idx}
                    className={styles.nodePositioner}
                    style={{
                      transform: `translate(${x}px, ${y}px)`
                    }}
                  >
                    <div 
                      className={`${styles.techNode} ${styles.counterMiddle}`}
                      style={{
                        boxShadow: `0 0 25px ${tech.glow}, inset 0 1px 1px rgba(255,255,255,0.25)`
                      }}
                    >
                      {tech.icon}
                      <div className={styles.techTooltip}>
                        <div className={styles.tooltipName}>{tech.name}</div>
                        <div className={styles.tooltipRole}>{tech.category}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Orbit Track 3: Outer Orbit (Clockwise 64s) */}
            <div className={`${styles.orbitTrack} ${styles.outerTrack}`}>
              {outerOrbitTech.map((tech, idx) => {
                const radian = (tech.angle * Math.PI) / 180;
                const x = Math.cos(radian) * 250;
                const y = Math.sin(radian) * 250;
                return (
                  <div
                    key={idx}
                    className={styles.nodePositioner}
                    style={{
                      transform: `translate(${x}px, ${y}px)`
                    }}
                  >
                    <div 
                      className={`${styles.techNode} ${styles.counterOuter}`}
                      style={{
                        boxShadow: `0 0 25px ${tech.glow}, inset 0 1px 1px rgba(255,255,255,0.25)`
                      }}
                    >
                      {tech.icon}
                      <div className={styles.techTooltip}>
                        <div className={styles.tooltipName}>{tech.name}</div>
                        <div className={styles.tooltipRole}>{tech.category}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Partner Logos Ticker */}
      <div className={styles.partnerTicker}>
        <div className={`container ${styles.tickerContainer}`}>
          {partnerLogos.map((partner, index) => (
            <div key={index} className={styles.partnerItem}>
              <span className={styles.partnerIcon}>{partner.icon}</span>
              <span className={styles.partnerName}>{partner.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
