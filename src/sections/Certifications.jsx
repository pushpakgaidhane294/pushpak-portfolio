import { motion } from 'framer-motion';
import { Award, BadgeCheck, Building2, Calendar, ExternalLink } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import {
  additionalNptelCredentials,
  certifications,
} from '../data/certifications';
import './Certifications.css';

export function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Certifications"
          title="Verified courses &"
          accent="credentials"
          description="Industry certifications and academic coursework across Generative AI, Google Cloud, Data Analytics, DBMS, and C++."
        />

        <div className="cert-grid">
          {certifications.map((cert, index) => (
            <motion.article
              key={cert.id}
              className="glass-card cert-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: Math.min(index * 0.05, 0.25),
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
            >
              <div className="cert-top">
                <div className="cert-issuer-wrap">
                  <span className="cert-icon-box" aria-hidden="true">
                    <BadgeCheck size={18} />
                  </span>
                  <span className="cert-issuer-pill">{cert.issuer}</span>
                </div>

                {cert.date && (
                  <span className="cert-date-pill">
                    <Calendar size={12} aria-hidden="true" />
                    <span>{cert.date}</span>
                  </span>
                )}
              </div>

              <h3 className="cert-title">{cert.title}</h3>

              <ul className="cert-skill-list" aria-label={`${cert.title} skills`}>
                {cert.skills.map((skill) => (
                  <li key={skill} className="cert-skill-tag">
                    {skill}
                  </li>
                ))}
              </ul>

              {cert.credentialUrl && (
                <div className="cert-actions">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <ExternalLink size={14} aria-hidden="true" />
                    <span>View Certificate</span>
                  </a>
                </div>
              )}
            </motion.article>
          ))}
        </div>

        {additionalNptelCredentials.length > 0 && (
          <motion.aside
            className="glass-card nptel-records-bar"
            aria-label="Additional NPTEL institutional credentials"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="nptel-records-header">
              <span className="nptel-records-icon" aria-hidden="true">
                <Award size={18} />
              </span>
              <div>
                <h3 className="nptel-records-title">Additional NPTEL Credentials</h3>
                <p className="nptel-records-subtitle">
                  Verified institute &amp; exam session records
                </p>
              </div>
            </div>

            <div className="nptel-records-list">
              {additionalNptelCredentials.map((record) => (
                <div key={record.id} className="nptel-record-chip">
                  <span className="nptel-record-institute">
                    <Building2 size={14} aria-hidden="true" />
                    <span>
                      {record.issuer} · {record.institute}
                    </span>
                  </span>
                  <span className="nptel-record-date">{record.date}</span>
                  {record.credentialUrl && (
                    <a
                      href={record.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <ExternalLink size={13} aria-hidden="true" />
                      <span>View Certificate</span>
                    </a>
                  )}
                </div>
              ))}
            </div>
          </motion.aside>
        )}
      </div>
    </section>
  );
}
