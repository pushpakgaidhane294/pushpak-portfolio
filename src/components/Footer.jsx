import { Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { profile } from '../data/profile';
import './Footer.css';

const QUICK_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="footer-title-row">
            <span className="brand-badge">{profile.initials}</span>
            <div>
              <p className="footer-name">{profile.name}</p>
              <p className="footer-role">{profile.headline}</p>
            </div>
          </div>
          <p className="footer-location">{profile.location}</p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          {QUICK_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="footer-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer-socials" aria-label="Social and contact links">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-icon-link"
            aria-label="GitHub profile"
          >
            <GitHubIcon size={18} />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-icon-link"
            aria-label="LinkedIn profile"
          >
            <LinkedInIcon size={18} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="footer-icon-link"
            aria-label={`Email ${profile.email}`}
          >
            <Mail size={18} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {year} {profile.name}. Built with React & Vite.</p>
      </div>
    </footer>
  );
}
