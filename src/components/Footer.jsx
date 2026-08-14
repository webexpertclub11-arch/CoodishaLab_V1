import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';
import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        
        <div className={styles.topSection}>
          <motion.div 
            className={styles.brandInfo}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Logo />
            <p className={styles.tagline}>
              Rooted in Odisha, built for the world. We deploy top engineering talent to build scalable web ecosystems, AI products, and bespoke enterprise architectures.
            </p>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialIcon} aria-label="Twitter">
                <FaTwitter size={16} />
              </a>
              <a href="#" className={styles.socialIcon} aria-label="LinkedIn">
                <FaLinkedin size={16} />
              </a>
              <a href="#" className={styles.socialIcon} aria-label="GitHub">
                <FaGithub size={16} />
              </a>
            </div>
          </motion.div>

          <div className={styles.linksGrid}>
            <div className={styles.linkColumn}>
              <h4 className={styles.columnTitle}>Navigation</h4>
              <ul className={styles.linkList}>
                <li><Link to="/services">Solutions</Link></li>
                <li><Link to="/portfolio">Portfolio</Link></li>
                <li><Link to="/industries">Industries</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/careers">Careers</Link></li>
              </ul>
            </div>

            <div className={styles.linkColumn}>
              <h4 className={styles.columnTitle}>Contact</h4>
              <ul className={styles.contactList}>
                <li>
                  <MapPin size={16} className={styles.icon} />
                  <span>Bhubaneswar, Odisha, India</span>
                </li>
                <li>
                  <Mail size={16} className={styles.icon} />
                  <span>hello@codishalabs.com</span>
                </li>
                <li>
                  <Phone size={16} className={styles.icon} />
                  <span>+91 98765 43210</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.bottomSection}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Codisha Labs. All rights reserved.
          </p>
          <div className={styles.legalLinks}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Security</a>
          </div>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;
