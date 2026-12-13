import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  FileText,
  Mail,
  MapPin,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { profile } from '../data/profile';
import './Hero.css';

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-grid">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-location-pill">
            <MapPin size={14} aria-hidden="true" />
            <span>{profile.location}</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m{' '}
            <span className="gradient-text">{profile.name}</span>
          </h1>

          <p className="hero-headline">{profile.headline}</p>

          <p className="hero-summary">{profile.heroSummary}</p>

          <div className="hero-primary-actions">
            <a href="#projects" className="btn btn-primary">
              <span>Explore Projects</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href={profile.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <FileText size={16} aria-hidden="true" />
              <span>Resume</span>
            </a>
            <a href="#contact" className="btn btn-ghost">
              <Mail size={16} aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="hero-social-row" aria-label="Developer profiles">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
            >
              <GitHubIcon size={16} />
              <span>GitHub</span>
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
            >
              <LinkedInIcon size={16} />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="hero-social-link"
            >
              <Mail size={16} aria-hidden="true" />
              <span>{profile.email}</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-media"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-photo-frame">
            <div className="hero-photo-ring" aria-hidden="true" />
            {!imgError ? (
              <img
                src={profile.photos.hero}
                alt={profile.photos.heroAlt}
                className="hero-photo"
                loading="eager"
                decoding="async"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="hero-photo-fallback" aria-label={profile.name}>
                <span>{profile.initials}</span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
