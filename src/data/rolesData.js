export const AVAILABLE_ROLES = [
  'Software Engineer',
  'QA Engineer',
  'Full Stack Developer',
  'Frontend Developer',
  'Backend Developer',
  'DevOps Engineer',
  'Data Analyst',
  'UI/UX Designer',
  'Custom Role'
];

export const ROLE_METADATA = {
  'Software Engineer': {
    title: 'Software Engineer',
    requiredSkills: ['Data Structures', 'Algorithms', 'JavaScript', 'Python', 'Java', 'Git', 'Problem Solving'],
    secondarySkills: ['SQL', 'Docker', 'Linux', 'Unit Testing', 'REST APIs', 'System Design'],
    keywords: ['software development', 'algorithms', 'data structures', 'problem solving', 'debugging', 'clean code', 'object-oriented programming', 'git', 'collaboration', 'system design', 'agile'],
    relevanceKeywords: ['software', 'developer', 'engineer', 'algorithm', 'data structures', 'coding', 'programming', 'code', 'git', 'oop', 'sdlc'],
    missingSkillsPool: ['Data Structures', 'Algorithms', 'System Design', 'Git', 'Docker', 'REST APIs', 'Unit Testing']
  },
  'QA Engineer': {
    title: 'QA Engineer',
    requiredSkills: ['Manual Testing', 'Automation Testing', 'Selenium', 'JavaScript', 'Python', 'Test Cases', 'Bug Tracking'],
    secondarySkills: ['Cypress', 'Playwright', 'Postman', 'API Testing', 'SQL', 'JIRA', 'CI/CD'],
    keywords: ['quality assurance', 'test automation', 'regression testing', 'functional testing', 'manual testing', 'bug reporting', 'defect tracking', 'selenium', 'cypress', 'api testing', 'test cases', 'integration testing'],
    relevanceKeywords: ['qa', 'testing', 'test', 'automation', 'selenium', 'cypress', 'playwright', 'regression', 'bug', 'defect', 'postman', 'jest', 'cucumber', 'quality assurance'],
    missingSkillsPool: ['Selenium', 'Cypress', 'Postman', 'API Testing', 'JIRA', 'Regression Testing', 'Bug Lifecycle', 'TestNG']
  },
  'Full Stack Developer': {
    title: 'Full Stack Developer',
    requiredSkills: ['React', 'Node.js', 'JavaScript', 'Express', 'Databases (MongoDB/SQL)', 'REST APIs', 'HTML/CSS'],
    secondarySkills: ['TypeScript', 'Docker', 'Redux', 'Git', 'AWS', 'Next.js', 'TailwindCSS'],
    keywords: ['full stack', 'frontend', 'backend', 'client-server', 'restful api', 'state management', 'database integration', 'web applications', 'git', 'deployment', 'mvc architecture'],
    relevanceKeywords: ['fullstack', 'full stack', 'react', 'node', 'express', 'mongodb', 'sql', 'frontend', 'backend', 'api', 'web app', 'typescript', 'javascript'],
    missingSkillsPool: ['React', 'Node.js', 'Express', 'MongoDB', 'TypeScript', 'REST APIs', 'Docker', 'Next.js']
  },
  'Frontend Developer': {
    title: 'Frontend Developer',
    requiredSkills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Responsive Design', 'Git', 'State Management'],
    secondarySkills: ['TypeScript', 'Next.js', 'TailwindCSS', 'Redux', 'Webpack/Vite', 'UI/UX Principles', 'REST APIs'],
    keywords: ['user interface', 'frontend development', 'responsive layout', 'cross-browser compatibility', 'dom manipulation', 'state management', 'css animations', 'single page application', 'accessibility'],
    relevanceKeywords: ['frontend', 'front-end', 'react', 'javascript', 'html', 'css', 'ui', 'ux', 'responsive', 'sass', 'tailwind', 'redux', 'web design'],
    missingSkillsPool: ['React', 'TypeScript', 'TailwindCSS', 'Redux', 'Responsive Design', 'Next.js', 'Vite']
  },
  'Backend Developer': {
    title: 'Backend Developer',
    requiredSkills: ['Node.js', 'Express', 'SQL', 'NoSQL (MongoDB)', 'REST APIs', 'Database Design', 'Git'],
    secondarySkills: ['Python', 'Java', 'Docker', 'AWS', 'Redis', 'Microservices', 'Authentication (JWT)'],
    keywords: ['backend development', 'server-side', 'database optimization', 'restful services', 'api design', 'authentication', 'authorization', 'scalability', 'microservices', 'caching'],
    relevanceKeywords: ['backend', 'back-end', 'node', 'express', 'sql', 'mongodb', 'postgres', 'database', 'api', 'server', 'docker', 'python', 'java', 'graphql'],
    missingSkillsPool: ['Node.js', 'Express', 'SQL', 'MongoDB', 'Redis', 'Docker', 'Microservices', 'JWT Authentication']
  },
  'DevOps Engineer': {
    title: 'DevOps Engineer',
    requiredSkills: ['Linux', 'Docker', 'Kubernetes', 'CI/CD', 'Git', 'Cloud Computing (AWS/GCP)', 'Shell Scripting'],
    secondarySkills: ['Terraform', 'Ansible', 'Jenkins', 'GitHub Actions', 'Monitoring (Prometheus/Grafana)', 'Python'],
    keywords: ['infrastructure as code', 'ci/cd pipelines', 'containerization', 'orchestration', 'automation', 'cloud infrastructure', 'deployment automation', 'configuration management', 'system administration'],
    relevanceKeywords: ['devops', 'ci/cd', 'docker', 'kubernetes', 'jenkins', 'aws', 'cloud', 'terraform', 'ansible', 'linux', 'scripting', 'pipelines', 'monitoring'],
    missingSkillsPool: ['Docker', 'Kubernetes', 'CI/CD', 'Terraform', 'AWS', 'Jenkins', 'Linux Shell Scripting', 'GitHub Actions']
  },
  'Data Analyst': {
    title: 'Data Analyst',
    requiredSkills: ['Python', 'SQL', 'Excel', 'Data Visualization', 'Statistics', 'Data Cleaning', 'Power BI/Tableau'],
    secondarySkills: ['Pandas/NumPy', 'R', 'A/B Testing', 'Reporting', 'Database Querying', 'Git'],
    keywords: ['data analysis', 'data visualization', 'statistical analysis', 'reporting', 'data cleaning', 'business intelligence', 'dashboards', 'sql queries', 'pandas', 'spreadsheets'],
    relevanceKeywords: ['data', 'analyst', 'analytics', 'sql', 'python', 'excel', 'tableau', 'powerbi', 'power bi', 'pandas', 'numpy', 'statistics', 'visualization', 'dashboards'],
    missingSkillsPool: ['SQL', 'Python', 'Pandas', 'Power BI', 'Tableau', 'Data Visualization', 'Statistics', 'A/B Testing']
  },
  'UI/UX Designer': {
    title: 'UI/UX Designer',
    requiredSkills: ['Figma', 'User Research', 'Wireframing', 'Prototyping', 'UI Design', 'UX Design', 'Information Architecture'],
    secondarySkills: ['Adobe XD', 'Illustrator', 'Design Systems', 'Responsive Design', 'HTML/CSS', 'Interaction Design'],
    keywords: ['user experience', 'user interface', 'wireframes', 'high-fidelity prototypes', 'user research', 'usability testing', 'design system', 'visual design', 'typography', 'user journeys'],
    relevanceKeywords: ['ui', 'ux', 'designer', 'design', 'figma', 'wireframe', 'prototype', 'usability', 'user research', 'user experience', 'user interface', 'adobe xd'],
    missingSkillsPool: ['Figma', 'User Research', 'Wireframing', 'Prototyping', 'Design Systems', 'Usability Testing', 'Interaction Design']
  },
  'Custom Role': {
    title: 'Custom Role',
    requiredSkills: [],
    secondarySkills: [],
    keywords: [],
    relevanceKeywords: [],
    missingSkillsPool: []
  }
};
