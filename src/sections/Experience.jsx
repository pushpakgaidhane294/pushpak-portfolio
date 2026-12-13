import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, Globe } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { profile } from '../data/profile';
import './Experience.css';

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Experience"
          title="Work &"
          accent="internship"
          description="Hands-on experience applying data analysis, visualization, and reporting workflows."
        />

        <div className="experience-list">
          {profile.experience.map((item, index) => (
            <motion.article
              key={`${item.company}-${item.role}`}
              className="glass-card experience-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="experience-top">
                <div className="experience-role-wrap">
                  <span className="experience-icon-box" aria-hidden="true">
                    <Briefcase size={20} />
                  </span>
                  <div>
                    <h3 className="experience-role">{item.role}</h3>
                    <p className="experience-company">{item.company}</p>
                  </div>
                </div>

                <div className="experience-meta">
                  <span className="meta-badge">
                    <Calendar size={14} aria-hidden="true" />
                    <span>{item.period}</span>
                  </span>
                  <span className="meta-badge meta-badge-purple">
                    <Globe size={14} aria-hidden="true" />
                    <span>{item.mode}</span>
                  </span>
                </div>
              </div>

              <ul className="experience-points">
                {item.responsibilities.map((point) => (
                  <li key={point} className="experience-point">
                    <CheckCircle2 size={16} className="point-icon" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
