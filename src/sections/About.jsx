import { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { profile } from '../data/profile';
import './About.css';

export function About() {
  const [aboutImgError, setAboutImgError] = useState(false);

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering"
          accent="full-stack & AI solutions"
          description="Focused on clean backend architecture, intuitive web interfaces, and data-driven software."
        />

        <div className={`about-grid ${aboutImgError ? 'no-media' : ''}`}>
          {!aboutImgError && (
            <motion.div
              className="glass-card about-photo-card"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={profile.photos.about}
                alt={profile.photos.aboutAlt}
                className="about-photo"
                loading="lazy"
                decoding="async"
                onError={() => setAboutImgError(true)}
              />
            </motion.div>
          )}

          <motion.div
            className="about-content"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="glass-card about-bio-card">
              <div className="about-paragraphs">
                {profile.about.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>

              <div className="about-highlights">
                {profile.about.highlights.map((item) => (
                  <div key={item.label} className="about-highlight-item">
                    <span className="highlight-label">{item.label}</span>
                    <span className="highlight-value">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
