import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Database,
  Layers,
  Wrench,
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { skillCategories } from '../data/skills';
import './Skills.css';

const ICON_MAP = {
  Code2,
  Layers,
  Database,
  BrainCircuit,
  Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Languages, frameworks &"
          accent="tools"
          description="Core technologies I work with across Java full-stack engineering, web development, databases, and AI/ML."
        />

        <div className="skills-grid">
          {skillCategories.map((category, index) => {
            const Icon = ICON_MAP[category.icon] || Code2;
            return (
              <motion.article
                key={category.id}
                className="glass-card skill-category-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.42,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="skill-card-header">
                  <span className="skill-icon-badge" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <h3 className="skill-category-title">{category.title}</h3>
                </div>

                <ul className="skill-pill-list" aria-label={category.title}>
                  {category.skills.map((skill) => (
                    <li key={skill} className="skill-pill">
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
