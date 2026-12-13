import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { profile } from '../data/profile';
import './Education.css';

export function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Education"
          title="Academic"
          accent="foundation"
        />

        <div className="education-list">
          {profile.education.map((edu, index) => (
            <motion.article
              key={edu.institution}
              className="glass-card education-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="education-main">
                <span className="education-icon-box" aria-hidden="true">
                  <GraduationCap size={22} />
                </span>
                <div>
                  <h3 className="education-degree">{edu.degree}</h3>
                  <p className="education-institution">{edu.institution}</p>
                </div>
              </div>

              <div className="education-badges">
                <span className="meta-badge">
                  <Calendar size={14} aria-hidden="true" />
                  <span>{edu.period}</span>
                </span>
                <span className="meta-badge edu-grade-badge">
                  <Award size={14} aria-hidden="true" />
                  <span>{edu.grade}</span>
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
