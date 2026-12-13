import { motion } from 'framer-motion';
import { ExternalLink, FolderGit2 } from 'lucide-react';
import { GitHubIcon } from './SocialIcons';
import './ProjectCard.css';

export function ProjectCard({ project, index }) {
  return (
    <motion.article
      className={`glass-card project-card accent-${project.accent}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5 }}
    >
      <div className="project-card-glow" aria-hidden="true" />

      <div className="project-card-top">
        <span className="project-number">{project.number}</span>
        <span className="project-icon-box" aria-hidden="true">
          <FolderGit2 size={18} />
        </span>
      </div>

      <div className="project-card-body">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-description">{project.description}</p>
      </div>

      <ul className="project-stack" aria-label={`${project.title} technology stack`}>
        {project.stack.map((tech) => (
          <li key={tech} className="project-tech-tag">
            {tech}
          </li>
        ))}
      </ul>

      <div className="project-actions">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary btn-sm"
          aria-label={`View ${project.title} source code on GitHub`}
        >
          <GitHubIcon size={15} />
          <span>GitHub</span>
        </a>
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary btn-sm"
          aria-label={`Open ${project.title} live demo`}
        >
          <ExternalLink size={15} aria-hidden="true" />
          <span>Live Demo</span>
        </a>
      </div>
    </motion.article>
  );
}
