export type SkillGroup = {
  title: string;
  eyebrow: string;
  skills: string[];
};

export type PortfolioProject = {
  number: string;
  name: string;
  type: string;
  summary: string;
  problem: string;
  solution: string;
  impact: string;
  technologies: string[];
  contributions: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    eyebrow: '01 / APPLICATIONS',
    title: 'Backend & APIs',
    skills: [
      'Java',
      'Spring Boot',
      'Spring Data JPA',
      'Hibernate / JPA',
      'Microservices',
      'REST APIs',
      'OOP',
      'SOLID',
      'Design patterns',
    ],
  },
  {
    eyebrow: '02 / INTERFACES',
    title: 'Frontend',
    skills: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Bootstrap', 'React · exposure'],
  },
  {
    eyebrow: '03 / DATA & TRUST',
    title: 'Data & security',
    skills: [
      'MySQL',
      'Oracle',
      'SQL',
      'Query optimization',
      'OAuth 2.0',
      'JWT',
      'RBAC',
      'Spring Security',
    ],
  },
  {
    eyebrow: '04 / DELIVERY',
    title: 'Platforms & operations',
    skills: [
      'Git',
      'GitHub',
      'GitLab CI/CD',
      'CI/CD',
      'Maven',
      'Unix / Linux',
      'Windows',
      'Shell scripting',
      'JIRA',
      'ServiceNow',
    ],
  },
  {
    eyebrow: '05 / ENGINEERING',
    title: 'Quality & practice',
    skills: [
      'API validation & testing',
      'Postman',
      'Bruno',
      'JSON',
      'Log analysis',
      'Application performance monitoring',
      'Agile / Scrum',
      'SDLC',
      'Code review',
      'Specification-Driven Development',
      'Speckit',
      'GitHub Copilot',
      'Claude',
    ],
  },
];

export const PROJECTS: PortfolioProject[] = [
  {
    number: '01',
    name: 'GRID',
    type: 'Enterprise application',
    summary: 'Turning business specifications into production-ready full-stack capabilities.',
    problem:
      'The organization needed dependable application functionality that connected business workflows with secure, validated backend services.',
    solution:
      'Delivered full-stack capabilities across Angular interfaces and Spring Boot services, translating specifications into implementation-ready work with AI-assisted development.',
    impact:
      'Shipped production-ready functionality with secure authentication, API validation, and structured logging to support reliable operations and troubleshooting.',
    technologies: ['Java', 'Spring Boot', 'Angular', 'REST APIs', 'MySQL', 'GitHub Copilot'],
    contributions: [
      'Built end-to-end application features across the UI, services, and data layer.',
      'Implemented secure authentication and API validation.',
      'Added structured logging to improve production troubleshooting.',
      'Used Specification-Driven Development with Speckit to shape implementation-ready work.',
    ],
  },
  {
    number: '02',
    name: 'UNIX → Linux',
    type: 'Legacy modernization',
    summary: 'Moving a business-critical conversion executable off legacy infrastructure.',
    problem:
      'A business-critical CATPart-to-UNI conversion executable depended on a UNIX server, keeping legacy infrastructure and associated licensing costs in place.',
    solution:
      'Migrated the executable to Linux and automated output validation, checking that the new implementation produced results equivalent to the UNIX version.',
    impact:
      'Enabled complete UNIX server decommissioning and eliminated the associated recurring infrastructure and licensing costs, with no production impact.',
    technologies: ['Unix', 'Linux', 'Shell scripting', 'Automated validation'],
    contributions: [
      'Migrated the CATPart-to-UNI conversion workflow to Linux.',
      'Automated checks against the existing UNIX output.',
      'Validated production behavior through the transition.',
      'Enabled retirement of the dependent UNIX server.',
    ],
  },
];

export const CAREER_MILESTONES = [
  {
    number: '01',
    title: 'Build for the business',
    description:
      'Deliver Java, Spring Boot, and Angular capabilities across three production modules, reducing legacy workflow processing time by about 40%.',
  },
  {
    number: '02',
    title: 'Keep production dependable',
    description:
      'Own incident investigation, root-cause analysis, API checks, log analysis, release support, and post-deployment validation.',
  },
  {
    number: '03',
    title: 'Modernize with care',
    description:
      'Move a business-critical conversion executable from UNIX to Linux, verify equivalent output, and retire the UNIX server.',
  },
  {
    number: '04',
    title: 'Raise the engineering bar',
    description:
      'Mentor three junior engineers and use GitHub Copilot, Claude, and Specification-Driven Development with Speckit to accelerate delivery and cut defect rates by about 30%.',
  },
];
