import { motion } from 'framer-motion';
import './SectionHeader.css';

export function SectionHeader({ eyebrow, title, accent, description }) {
  return (
    <motion.header
      className="section-header"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-title">
        {title}{' '}
        {accent && <span className="gradient-text">{accent}</span>}
      </h2>
      {description && <p className="section-description">{description}</p>}
    </motion.header>
  );
}
