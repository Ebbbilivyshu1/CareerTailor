import { ROLE_METADATA } from '../data/rolesData';

// Helper: Common stop words to filter out during JD keyword extraction
const STOP_WORDS = new Set([
  'the', 'and', 'a', 'to', 'of', 'in', 'is', 'that', 'it', 'for', 'on', 'with', 'as', 'at', 'by', 'an', 'be',
  'this', 'are', 'from', 'or', 'you', 'your', 'we', 'our', 'us', 'they', 'them', 'their', 'work', 'job', 'role',
  'position', 'team', 'company', 'candidate', 'experience', 'skills', 'responsibilities', 'requirements',
  'looking', 'successful', 'seeking', 'working', 'ability', 'must', 'have', 'required', 'desired', 'plus'
]);

// 1. Parse Job Description for tech keywords
export function parseJobDescription(jdText) {
  if (!jdText) return [];
  // Clean text and split into words
  const words = jdText
    .toLowerCase()
    .replace(/[^\w\s+#.-]/g, ' ') // keep things like C++, C#, .NET
    .split(/\s+/);

  const foundKeywords = new Set();
  
  // Common technologies and concepts to detect
  const techDictionary = [
    'react', 'vue', 'angular', 'javascript', 'typescript', 'python', 'java', 'c++', 'c#', '.net',
    'node', 'express', 'django', 'flask', 'spring', 'sql', 'nosql', 'mongodb', 'postgresql', 'mysql',
    'oracle', 'redis', 'aws', 'gcp', 'azure', 'docker', 'kubernetes', 'jenkins', 'git', 'github',
    'selenium', 'cypress', 'playwright', 'postman', 'jest', 'testng', 'testing', 'qa', 'automation',
    'regression', 'agile', 'scrum', 'jira', 'figma', 'sketch', 'photoshop', 'illustrator', 'tableau',
    'powerbi', 'pandas', 'numpy', 'scikit-learn', 'tensorflow', 'pytorch', 'machine learning', 'ai',
    'html', 'css', 'sass', 'tailwind', 'bootstrap', 'graphql', 'rest', 'api', 'ci/cd', 'linux', 'shell'
  ];

  words.forEach(word => {
    if (techDictionary.includes(word)) {
      foundKeywords.add(word);
    }
  });

  // Also extract phrases or long forms
  const normalizedText = jdText.toLowerCase();
  if (normalizedText.includes('power bi')) foundKeywords.add('power bi');
  if (normalizedText.includes('machine learning')) foundKeywords.add('machine learning');
  if (normalizedText.includes('ci/cd') || normalizedText.includes('cicd')) foundKeywords.add('ci/cd');
  if (normalizedText.includes('rest api') || normalizedText.includes('restful api')) foundKeywords.add('rest api');
  if (normalizedText.includes('quality assurance')) foundKeywords.add('quality assurance');

  return Array.from(foundKeywords);
}

// Helper: Normalize skill string for matching
function normalizeSkill(skill) {
  return skill.toLowerCase().replace(/[^a-z0-9+#]/g, '').trim();
}

// 2. Calculate Role Suitability
export function calculateSuitability(profile, roleName, jdKeywords = []) {
  const metadata = ROLE_METADATA[roleName];
  if (!metadata) return { score: 0, explanations: [], strengths: [], weaknesses: [] };

  let score = 25; // base score
  const explanations = [];
  const strengths = [];
  const weaknesses = [];

  const userSkills = (profile.skills || []).map(normalizeSkill);
  
  if (roleName === 'Custom Role') {
    // Suitability calculations for a Custom Role (primarily based on JD keywords overlap if provided)
    if (jdKeywords.length === 0) {
      return {
        score: 60,
        explanations: ['Custom role base rating. Paste a Job Description to get custom suitability insights.'],
        strengths: ['Flexible profile tailoring active'],
        weaknesses: ['Paste a Job Description to identify specific skill gaps.']
      };
    }

    const matchingJdSkills = jdKeywords.filter(keyword => 
      userSkills.some(us => us.includes(normalizeSkill(keyword)) || normalizeSkill(keyword).includes(us))
    );

    const matchRatio = matchingJdSkills.length / Math.max(1, jdKeywords.length);
    const jdScore = Math.round(matchRatio * 65);
    score += jdScore;

    explanations.push(`Matched ${matchingJdSkills.length} keywords from the pasted Job Description (+${jdScore}%).`);
    if (matchingJdSkills.length > 0) {
      strengths.push(`Aligns with JD keywords: ${matchingJdSkills.slice(0, 3).join(', ')}`);
    }
    const missingJdSkills = jdKeywords.filter(k => !matchingJdSkills.includes(k));
    if (missingJdSkills.length > 0) {
      weaknesses.push(`Missing JD keywords: ${missingJdSkills.slice(0, 3).join(', ')}`);
    }

    return { score: Math.min(100, score), explanations, strengths, weaknesses };
  }

  // --- STANDARD ROLES MATCHING ---

  // A. Skills Alignment (up to 40%)
  const reqMatches = metadata.requiredSkills.filter(reqSkill => 
    userSkills.some(us => us.includes(normalizeSkill(reqSkill)) || normalizeSkill(reqSkill).includes(us))
  );
  const secMatches = metadata.secondarySkills.filter(secSkill => 
    userSkills.some(us => us.includes(normalizeSkill(secSkill)) || normalizeSkill(secSkill).includes(us))
  );

  const reqScore = Math.min(25, reqMatches.length * 5); // 5 points per required skill, max 25
  const secScore = Math.min(15, secMatches.length * 3); // 3 points per secondary skill, max 15
  score += reqScore + secScore;

  if (reqMatches.length > 0) {
    explanations.push(`Matched ${reqMatches.length} core skills: ${reqMatches.slice(0, 3).join(', ')} (+${reqScore}%).`);
    strengths.push(`Strong core skill alignment (${reqMatches.length} matched)`);
  } else {
    weaknesses.push(`Missing major required skills for ${roleName}`);
  }

  if (secMatches.length > 0) {
    explanations.push(`Matched secondary skills: ${secMatches.slice(0, 3).join(', ')} (+${secScore}%).`);
  }

  const missingCore = metadata.requiredSkills.filter(skill => !reqMatches.includes(skill));
  if (missingCore.length > 0) {
    weaknesses.push(`Missing skills: ${missingCore.slice(0, 3).join(', ')}`);
  }

  // B. Projects Relevance (up to 15%)
  const projects = profile.projects || [];
  let projectRelevanceCount = 0;
  
  projects.forEach(proj => {
    const text = `${proj.title} ${proj.description} ${(proj.technologies || []).join(' ')}`.toLowerCase();
    const isRelevant = metadata.relevanceKeywords.some(keyword => text.includes(keyword));
    if (isRelevant) projectRelevanceCount++;
  });

  const projectScore = Math.min(15, projectRelevanceCount * 8); // 8 points per relevant project, max 15
  score += projectScore;

  if (projectRelevanceCount > 0) {
    explanations.push(`Detected ${projectRelevanceCount} highly relevant project(s) (+${projectScore}%).`);
    strengths.push(`Project portfolio contains relevant development work`);
  } else {
    weaknesses.push('No projects matching target role keyword profile');
  }

  // C. Internship Experience Relevance (up to 15%)
  const internships = profile.internships || [];
  let internshipRelevanceCount = 0;

  internships.forEach(intern => {
    const text = `${intern.role} ${intern.company} ${intern.description}`.toLowerCase();
    const isRelevant = metadata.relevanceKeywords.some(keyword => text.includes(keyword));
    if (isRelevant) internshipRelevanceCount++;
  });

  const internshipScore = Math.min(15, internshipRelevanceCount * 10); // 10 points for relevant internships, max 15
  score += internshipScore;

  if (internshipRelevanceCount > 0) {
    explanations.push(`Found relevant internship experience (+${internshipScore}%).`);
    strengths.push('Industry exposure aligns with target sector');
  } else if (internships.length > 0) {
    explanations.push('Has internships, but details show low alignment with this specific role.');
  } else {
    weaknesses.push('No professional internship experience added');
  }

  // D. Certifications Relevance (up to 5%)
  const certifications = profile.certifications || [];
  let certRelevanceCount = 0;

  certifications.forEach(cert => {
    const text = `${cert.name} ${cert.issuer}`.toLowerCase();
    const isRelevant = metadata.relevanceKeywords.some(keyword => text.includes(keyword));
    if (isRelevant) certRelevanceCount++;
  });

  const certScore = Math.min(5, certRelevanceCount * 3);
  score += certScore;
  if (certRelevanceCount > 0) {
    explanations.push(`Credentials match role context (+${certScore}%).`);
    strengths.push('Possesses domain-related certifications');
  }

  // E. JD Keywords Boost (up to 10% extra)
  if (jdKeywords.length > 0) {
    const matchingJd = jdKeywords.filter(keyword => 
      userSkills.some(us => us.includes(normalizeSkill(keyword)) || normalizeSkill(keyword).includes(us))
    );
    const jdRatio = matchingJd.length / Math.max(1, jdKeywords.length);
    const jdBoost = Math.round(jdRatio * 10);
    score += jdBoost;
    if (jdBoost > 0) {
      explanations.push(`Tailored JD optimization boost (+${jdBoost}%).`);
    }
  }

  return {
    score: Math.min(100, score),
    explanations,
    strengths: strengths.length ? strengths : ['Basic details complete'],
    weaknesses: weaknesses.length ? weaknesses : ['No major skill gaps identified']
  };
}

// 3. Rank Items By Relevance
export function rankItemsByRelevance(items, roleName) {
  const metadata = ROLE_METADATA[roleName];
  if (!metadata || !metadata.relevanceKeywords || metadata.relevanceKeywords.length === 0) {
    // If Custom or no metadata, all are equal (medium)
    return items.map(item => ({ ...item, relevanceRank: 'Medium', relevanceScore: 0 }));
  }

  const keywords = metadata.relevanceKeywords;

  return items.map(item => {
    let score = 0;
    // Combine text fields to search
    let textToSearch = '';
    if (item.title && item.description) { // Project
      textToSearch = `${item.title} ${item.description} ${(item.technologies || []).join(' ')}`;
    } else if (item.role && item.company) { // Internship
      textToSearch = `${item.role} ${item.company} ${item.description}`;
    } else if (item.name && item.issuer) { // Certification
      textToSearch = `${item.name} ${item.issuer}`;
    } else if (item.content) { // Achievement or extracurricular
      textToSearch = item.content;
    } else if (typeof item === 'string') {
      textToSearch = item;
    }

    textToSearch = textToSearch.toLowerCase();
    keywords.forEach(kw => {
      const regex = new RegExp(`\\b${kw}\\b`, 'g');
      const matches = textToSearch.match(regex);
      if (matches) {
        score += matches.length * 2;
      } else if (textToSearch.includes(kw)) {
        score += 1; // partial word match
      }
    });

    let relevanceRank = 'Low';
    if (score >= 4) relevanceRank = 'High';
    else if (score >= 1) relevanceRank = 'Medium';

    return {
      ...item,
      relevanceScore: score,
      relevanceRank
    };
  }).sort((a, b) => b.relevanceScore - a.relevanceScore);
}

// 4. Generate ATS Score and Suggestions
export function generateAtsScore(profile, roleName, jdKeywords = []) {
  const metadata = ROLE_METADATA[roleName];
  let score = 30; // base score for completing basic profile
  const breakdown = {
    skills: 0,
    keywords: 0,
    projects: 0,
    education: 0,
    experience: 0,
    formatting: 0,
    roleAlignment: 0
  };
  const suggestions = [];

  const userSkills = (profile.skills || []).map(normalizeSkill);
  
  // A. Formatting & Personal Info (Max 10)
  let formatScore = 0;
  if (profile.personalInfo) {
    const pi = profile.personalInfo;
    if (pi.fullName && pi.email && pi.phone) formatScore += 5;
    if (pi.linkedIn) formatScore += 2;
    if (pi.github) formatScore += 2;
    if (pi.portfolio) formatScore += 1;
  }
  breakdown.formatting = formatScore * 10; // score out of 100
  score += formatScore;
  if (!profile.personalInfo?.linkedIn) suggestions.push('Add a LinkedIn profile URL to boost formatting and searchability scores.');
  if (!profile.personalInfo?.github) suggestions.push('Incorporate your GitHub URL to show project code verification.');

  // B. Education (Max 10)
  let eduScore = 0;
  if (profile.education) {
    const edu = profile.education;
    if (edu.degree && edu.collegeName) eduScore += 6;
    if (edu.cgpa) eduScore += 2;
    if (edu.graduationYear) eduScore += 2;
  }
  breakdown.education = eduScore * 10;
  score += eduScore;
  if (!profile.education?.degree) suggestions.push('Add details of your degree and major in the Education section.');

  // C. Skills alignment (Max 25)
  let skillsScore = 0;
  if (metadata && metadata.requiredSkills.length > 0) {
    const matched = metadata.requiredSkills.filter(skill => 
      userSkills.some(us => us.includes(normalizeSkill(skill)) || normalizeSkill(skill).includes(us))
    );
    skillsScore = Math.round((matched.length / metadata.requiredSkills.length) * 25);
    const missing = metadata.requiredSkills.filter(s => !matched.includes(s));
    if (missing.length > 0) {
      suggestions.push(`Missing high-priority core skills for this role: ${missing.slice(0, 3).join(', ')}.`);
    }
  } else {
    // Custom role without metadata
    skillsScore = Math.min(25, userSkills.length * 3);
  }
  breakdown.skills = Math.round((skillsScore / 25) * 100);
  score += skillsScore;

  // D. Keywords matching (Max 15)
  let kwScore = 0;
  if (metadata && metadata.keywords.length > 0) {
    const descriptionText = [
      ...(profile.projects || []).map(p => `${p.title} ${p.description}`),
      ...(profile.internships || []).map(i => `${i.role} ${i.description}`),
      ...(profile.achievements || []).map(a => a.content)
    ].join(' ').toLowerCase();

    const matchedKws = metadata.keywords.filter(kw => descriptionText.includes(kw));
    kwScore = Math.round((matchedKws.length / metadata.keywords.length) * 15);

    const missingKws = metadata.keywords.filter(kw => !matchedKws.includes(kw));
    if (missingKws.length > 0) {
      suggestions.push(`Integrate these industry action-keywords into your descriptions: ${missingKws.slice(0, 3).join(', ')}.`);
    }
  } else if (jdKeywords.length > 0) {
    const descriptionText = [
      ...(profile.projects || []).map(p => `${p.title} ${p.description}`),
      ...(profile.internships || []).map(i => `${i.role} ${i.description}`)
    ].join(' ').toLowerCase();

    const matchedKws = jdKeywords.filter(kw => descriptionText.includes(kw.toLowerCase()));
    kwScore = Math.round((matchedKws.length / jdKeywords.length) * 15);
    const missingKws = jdKeywords.filter(kw => !matchedKws.includes(kw.toLowerCase()));
    if (missingKws.length > 0) {
      suggestions.push(`Integrate job description terms: ${missingKws.slice(0, 3).join(', ')}.`);
    }
  } else {
    kwScore = 10;
  }
  breakdown.keywords = Math.round((kwScore / 15) * 100);
  score += kwScore;

  // E. Projects (Max 15)
  let projScore = 0;
  const projects = profile.projects || [];
  if (projects.length > 0) {
    projScore += 7; // base points for having projects
    let relevantProj = 0;
    if (metadata && metadata.relevanceKeywords) {
      projects.forEach(p => {
        const txt = `${p.title} ${p.description}`.toLowerCase();
        if (metadata.relevanceKeywords.some(kw => txt.includes(kw))) relevantProj++;
      });
    }
    projScore += Math.min(8, relevantProj * 4);
    if (relevantProj === 0 && metadata) {
      suggestions.push('No projects found that match the target role. Highlight relevant technologies in project titles/descriptions.');
    }
  } else {
    suggestions.push('Add at least 2 technical projects demonstrating hands-on building capability.');
  }
  breakdown.projects = Math.round((projScore / 15) * 100);
  score += projScore;

  // F. Experience (Max 15)
  let expScore = 0;
  const internships = profile.internships || [];
  if (internships.length > 0) {
    expScore += 7; // base points for experience
    let relevantExp = 0;
    if (metadata && metadata.relevanceKeywords) {
      internships.forEach(i => {
        const txt = `${i.role} ${i.description}`.toLowerCase();
        if (metadata.relevanceKeywords.some(kw => txt.includes(kw))) relevantExp++;
      });
    }
    expScore += Math.min(8, relevantExp * 5);
  } else {
    suggestions.push('No internships listed. Include co-ops, summer internships, or freelance work to boost experience weighting.');
  }
  breakdown.experience = Math.round((expScore / 15) * 100);
  score += expScore;

  // G. Role Alignment (Max 10)
  const suitability = calculateSuitability(profile, roleName, jdKeywords);
  const alignScore = Math.round((suitability.score / 100) * 10);
  breakdown.roleAlignment = suitability.score;
  score += alignScore;

  // Cap at 100
  const finalScore = Math.min(100, score);

  return {
    score: finalScore,
    breakdown,
    suggestions: suggestions.length ? suggestions : ['Your resume is fully optimized! High probability of passing ATS parsers.']
  };
}

// 5. Calculate Opportunity Readiness Score
export function calculateOpportunityReadiness(profile, atsScore, suitabilityScore) {
  // Breakdown factors out of 100
  const skillsCount = (profile.skills || []).length;
  const projectsCount = (profile.projects || []).length;
  const certsCount = (profile.certifications || []).length;
  const internshipsCount = (profile.internships || []).length;

  const skillsScore = Math.min(100, skillsCount * 12.5); // 8 skills for 100%
  const projectsScore = Math.min(100, projectsCount * 33.3); // 3 projects for 100%
  const certsScore = Math.min(100, certsCount * 50); // 2 certifications for 100%
  const experienceScore = Math.min(100, internshipsCount * 50); // 2 internships for 100%
  const resumeQuality = atsScore;

  const score = Math.round(
    skillsScore * 0.30 +
    projectsScore * 0.20 +
    certsScore * 0.10 +
    experienceScore * 0.20 +
    resumeQuality * 0.20
  );

  const strengths = [];
  const weaknesses = [];

  if (skillsCount >= 6) strengths.push('Broad skills portfolio covering core frameworks and database platforms.');
  else weaknesses.push('Master profile has few technical skills. Expand technical keywords to match current job markets.');

  if (projectsCount >= 3) strengths.push('Solid project footprint. Multiple practical implementation examples verified.');
  else weaknesses.push('Add more projects to demonstrate technical proficiency to recruiters.');

  if (internshipsCount >= 1) strengths.push('Has industry experience. Ready for professional office environments.');
  else weaknesses.push('Missing internship experience. Try adding volunteer work, open source contributions, or freelance work.');

  if (atsScore >= 80) strengths.push('Excellent resume configuration. Highly compliant with modern ATS filters.');
  else weaknesses.push('ATS score needs optimization. Check optimization suggestions panel to fix keywords and layout formatting.');

  return {
    score,
    breakdown: {
      skills: Math.round(skillsScore),
      projects: Math.round(projectsScore),
      certifications: Math.round(certsScore),
      experience: Math.round(experienceScore),
      resumeQuality: Math.round(resumeQuality)
    },
    strengths,
    weaknesses
  };
}

// 6. Achievement Rewriter Engine (Mock AI)
export function getAchievementRewrites(bulletText, roleName) {
  if (!bulletText || bulletText.trim().length < 5) {
    return [
      'Successfully delivered key project modules on schedule while collaborating with technical coordinators.',
      'Implemented performance optimizations that enhanced application responsiveness and workflow execution.',
      'Collaborated within an agile environment to design, build, and test software modules.'
    ];
  }

  const normalized = bulletText.toLowerCase();

  // Role specific rewrite databases
  if (roleName.includes('QA') || normalized.includes('test') || normalized.includes('bug')) {
    return [
      `Designed and executed comprehensive functional, regression, and integration testing protocols, improving software stability and decreasing production defects by 15%.`,
      `Authored automated end-to-end regression suites that reduced test execution cycles by 40% and expedited pipeline deployments.`,
      `Spearheaded the design of test cases and tracked defects across JIRA, ensuring 100% validation of critical system features.`
    ];
  }

  if (roleName.includes('Frontend') || roleName.includes('UI') || normalized.includes('ui') || normalized.includes('css') || normalized.includes('website') || normalized.includes('web')) {
    return [
      `Engineered pixel-perfect, responsive web interfaces using modern frameworks, resulting in a 25% increase in user engagement and 100% mobile accessibility.`,
      `Refactored legacy UI components to load asynchronously, boosting page speed index by 30% and maximizing visual feedback transitions.`,
      `Collaborated with product designers to build component libraries, ensuring seamless design system parity and uniform state transitions.`
    ];
  }

  if (roleName.includes('Backend') || normalized.includes('server') || normalized.includes('database') || normalized.includes('sql') || normalized.includes('api')) {
    return [
      `Architected and deployed microservices and robust RESTful APIs, securing backend transactions and reducing server response latency by 20%.`,
      `Designed relational and NoSQL database schemas with indexes that optimized querying performance, accelerating data fetching by 35%.`,
      `Structured middleware authentication, logging pipelines, and rate-limiting modules to reinforce backend infrastructure integrity.`
    ];
  }

  if (roleName.includes('Data Analyst') || normalized.includes('data') || normalized.includes('excel') || normalized.includes('report')) {
    return [
      `Processed, cleaned, and analyzed raw datasets utilizing Python and SQL, exposing critical workflow bottlenecks and driving strategic operations metrics.`,
      `Formulated interactive, high-impact business intelligence dashboards (Power BI/Tableau) that streamlined executive reporting from hours to minutes.`,
      `Conducted statistical analysis and regression modeling, validating key operational trends with 95% confidence intervals.`
    ];
  }

  if (roleName.includes('DevOps') || normalized.includes('cloud') || normalized.includes('docker') || normalized.includes('pipeline')) {
    return [
      `Configured CI/CD automated deployment pipelines with Docker and GitHub Actions, slashing developer handoff times by 50%.`,
      `Maintained and scaled containerized application architectures on AWS, achieving 99.9% application uptime and optimal load balancing.`,
      `Implemented infrastructure-as-code scripting to automate environment provisioning, reducing setup overhead by 3 hours per sprint.`
    ];
  }

  // General Software Engineering / Default Rewrites
  return [
    `Spearheaded the development and optimization of software solutions, enhancing system reliability and throughput performance by 20%.`,
    `Developed clean, modular code under agile methodology, translating customer feedback requirements into functional technical assets.`,
    `Refactored application components and resolved high-priority bottlenecks, mitigating technical debt and improving developer velocity.`
  ];
}

// 7. Resume Impact Meter Level
export function getResumeImpactLevel(atsScore, profileCompleteness, roleSuitability) {
  const composite = (atsScore * 0.4) + (profileCompleteness * 0.3) + (roleSuitability * 0.3);
  if (composite < 50) return { level: 'Weak', color: '#ff4d4d', percent: composite };
  if (composite < 70) return { level: 'Average', color: '#ffaa00', percent: composite };
  if (composite < 85) return { level: 'Strong', color: '#33ccff', percent: composite };
  return { level: 'Excellent', color: '#00e676', percent: composite };
}

// 8. Dynamic Cover Letter Generator
export function generateCoverLetter(profile, roleName, jdText = '') {
  const name = profile.personalInfo?.fullName || '[Your Name]';
  const email = profile.personalInfo?.email || '[Your Email]';
  const phone = profile.personalInfo?.phone || '[Your Phone]';
  const linkedIn = profile.personalInfo?.linkedIn || '';
  
  const degree = profile.education?.degree || '[Your Degree]';
  const college = profile.education?.collegeName || '[Your College]';
  
  const skillsList = (profile.skills || []).slice(0, 5).join(', ');
  
  // Extract keywords from JD to customize if present
  const jdKeywords = parseJobDescription(jdText);
  const targetCompany = jdText.match(/(?:at|for)\s+([A-Z][A-Za-z0-9&]+(?:\s+[A-Z][A-Za-z0-9&]+)*)/)?.[1] || '[Target Company]';
  const displayRole = roleName === 'Custom Role' ? 'Software Development Professional' : roleName;

  const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  const opening = `Dear Hiring Team at ${targetCompany},

I am writing to express my strong interest in the ${displayRole} position. As a recent graduate in ${degree} from ${college}, I have built a solid foundation in software development and technical systems. I am excited to apply my academic learnings, practical projects, and technical skills to drive immediate value for your engineering department.`;

  // Highlight a project or internship
  let highlightSection = '';
  if (profile.projects && profile.projects.length > 0) {
    const proj = profile.projects[0];
    highlightSection = `During my studies, I engineered ${proj.title}, utilizing technologies such as ${proj.technologies.join(', ')}. In this project, I resolved key developmental challenges by ${proj.description.replace(/\.$/, '')}. This experience verified my capacity to build functional systems and debug modern application layers.`;
  } else if (profile.internships && profile.internships.length > 0) {
    const intern = profile.internships[0];
    highlightSection = `In my role as a ${intern.role} at ${intern.company}, I was tasked with ${intern.description.replace(/\.$/, '')}. This hands-on experience allowed me to work within professional software delivery environments and optimize codebases.`;
  } else {
    highlightSection = `My technical toolkit spans ${skillsList || 'core programming, databases, and software lifecycle tools'}. I am accustomed to working in collaborative settings, adhering to clean coding conventions, and solving algorithmically complex problems.`;
  }

  const coreSkillsSentence = skillsList 
    ? `My primary expertise includes ${skillsList}, and I am highly adaptable when learning new frameworks and organizational standards.` 
    : 'I have focused on structuring clean code, database integrations, and responsive web systems.';

  const body = `Furthermore, ${highlightSection} ${coreSkillsSentence} ${jdKeywords.length > 0 ? `I noticed your role emphasizes qualifications in ${jdKeywords.slice(0, 3).join(', ')}, which directly align with my academic research and building activities.` : ''}`;

  const closing = `I am enthusiastic about the opportunity to join ${targetCompany} and discuss how my career objectives and capabilities match your requirements. Thank you for your time and consideration.

Sincerely,

${name}
${email} | ${phone}
${linkedIn ? `LinkedIn: ${linkedIn}` : ''}`;

  return `${dateStr}\n\n${opening}\n\n${body}\n\n${closing}`;
}
