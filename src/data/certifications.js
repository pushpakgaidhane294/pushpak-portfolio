// Single source of truth for verified certifications.
// Add a real `credentialUrl` (external verification link or local path like
// `/certificates/filename.pdf`) to display the "View Certificate" button.
// Do not add unverified URLs or placeholder IDs.

export const certifications = [
  {
    id: 'microsoft-gen-ai-prompts',
    title: 'Create Effective Prompts for Generative AI Training Tools',
    issuer: 'Microsoft',
    date: 'Sep 2026',
    skills: ['Generative AI', 'Prompt Engineering'],
    credentialUrl: null,
  },
  {
    id: 'ibm-getting-started-gen-ai',
    title: 'Getting Started with Generative AI',
    issuer: 'IBM',
    date: 'Jul 2026',
    skills: ['Generative AI', 'AI Fundamentals'],
    credentialUrl: null,
  },
  {
    id: 'google-cloud-data-analytics',
    title: 'Introduction to Data Analytics in Google Cloud',
    issuer: 'Google',
    date: 'Jan 2026',
    skills: ['Google Cloud', 'Data Analytics'],
    credentialUrl: null,
  },
  {
    id: 'forage-bcg-data-science',
    title: 'BCG Data Science Job Simulation',
    issuer: 'Forage',
    date: 'Dec 2025',
    skills: ['Data Science', 'Data Analysis'],
    credentialUrl: null,
  },
  {
    id: 'forage-deloitte-data-analytics',
    title: 'Deloitte Australia Data Analytics Job Simulation',
    issuer: 'Forage',
    date: 'Jun 2025',
    skills: ['Data Analytics', 'Data Insights'],
    credentialUrl: null,
  },
  {
    id: 'nptel-dbms',
    title: 'Database Management System',
    issuer: 'NPTEL',
    date: null,
    skills: ['DBMS', 'SQL', 'Relational Databases'],
    credentialUrl: null,
  },
  {
    id: 'nptel-oop-cpp',
    title: 'Fundamentals of Object-Oriented Programming in C++',
    issuer: 'NPTEL',
    date: null,
    skills: ['C++', 'Object-Oriented Programming'],
    credentialUrl: null,
  },
];

// Additional NPTEL institute/session records kept separate from the titled
// NPTEL entries above to avoid duplicating matching certificates or assuming
// which course title belongs to each institute and session.
export const additionalNptelCredentials = [
  {
    id: 'nptel-iitkgp-jan-2026',
    issuer: 'NPTEL',
    institute: 'IIT Kharagpur',
    date: 'Jan 2026',
    credentialUrl: null,
  },
  {
    id: 'nptel-iitr-jan-2025',
    issuer: 'NPTEL',
    institute: 'IIT Roorkee',
    date: 'Jan 2025',
    credentialUrl: null,
  },
  {
    id: 'nptel-iitkgp-jan-2025',
    issuer: 'NPTEL',
    institute: 'IIT Kharagpur',
    date: 'Jan 2025',
    credentialUrl: null,
  },
];
