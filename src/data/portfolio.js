export const siteInfo = {
  name: 'Samarth Deelip Kalegaonkar',
  shortName: 'Samarth Kalegaonkar',
  monogram: 'SK',
  role: 'Java Backend Developer',
  heroDescription:
    'I build Spring Boot applications and REST APIs, with experience in application security, testing, and CI/CD.',
  resumeUrl: '/files/SamarthDeelipKalegaonkarResume.pdf',
  portfolioUrl: 'https://samarth-deelip-kalegaonkar-portfolio.vercel.app/',
  email: 'kalegaonkarsamarth@gmail.com',
  phone: '+91 8766431527',
  phoneHref: 'tel:+918766431527',
  githubUrl: 'https://github.com/SamK1828',
  linkedinUrl: 'https://www.linkedin.com/in/samarth-deelip-kalegaonkar/',
  footerTagline: 'Java Backend Developer · Spring Boot · REST APIs',
};

export const navLinks = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Education', id: 'education' },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Contact', id: 'contact' },
];

export const aboutProfile = {
  subtitle: 'Java backend developer focused on secure, maintainable Spring applications.',
  heading: 'Professional Profile',
  summary:
    'I build applications and REST APIs with Java, Spring Boot, Spring Data JPA, Spring Security, and AOP. My experience includes enterprise delivery, application security remediation, testing, and CI/CD workflows.',
  details: [
    {
      key: 'degree',
      label: 'Degree',
      value: 'B.Tech in Computer Science & Engineering',
    },
    {
      key: 'role',
      label: 'Current role',
      value: 'Programmer Analyst Trainee at Cognizant',
    },
    {
      key: 'email',
      label: 'Email',
      value: 'kalegaonkarsamarth@gmail.com',
      href: 'mailto:kalegaonkarsamarth@gmail.com',
    },
  ],
};

export const experiences = [
  {
    id: 'cognizant',
    title: 'Programmer Analyst Trainee',
    organization: 'Cognizant',
    meta: 'December 2025 – Present',
    iconKey: 'briefcase',
    highlights: [
      'Contribute to application development and delivery for an enterprise client engagement.',
      'Support Spring Boot vulnerability remediation activities.',
      'Use Jira for issue tracking and work with CI/CD workflows involving Jenkins, Spinnaker, and Bitbucket.',
      'Collaborate across teams and participate in enterprise release processes.',
    ],
  },
  {
    id: 'infosys-springboard',
    title: 'Java Development Intern',
    organization: 'Infosys Springboard',
    meta: 'Internship',
    iconKey: 'laptop',
    highlights: [
      'Built a hospital management system using Java, Spring Boot, Thymeleaf, and MySQL.',
      'Implemented appointment scheduling and doctor management modules.',
      'Completed the project review.',
    ],
  },
];

export const selectedProjects = [
  {
    id: 'care-and-cure',
    title: 'Care and Cure Hospital Management System',
    titleId: 'care-project-title',
    eyebrow: 'Infosys Springboard Internship',
    iconKey: 'building',
    primary: true,
    summary:
      'A hospital-management application built during my Infosys Springboard internship with a Spring MVC web interface and MySQL persistence.',
    contribution: 'I implemented the appointment scheduling and doctor management modules.',
    sourceUrl: 'https://github.com/springboardmentor414/CareAndCureHospitalManagementApp',
    sourceLabel: 'Care and Cure Hospital Management System',
    details: [
      {
        label: 'Problem',
        value: 'Support core hospital workflows, including appointment scheduling and doctor management.',
      },
      {
        label: 'Technical decision',
        value:
          'The repository documents a three-layer MVC structure with Spring MVC, a service layer, and Spring Data JPA repositories.',
      },
      {
        label: 'Verification',
        value: 'Completed the project review during the internship, as listed in my résumé.',
      },
    ],
    walkthrough: {
      heading: 'Run locally',
      steps: [
        {
          prefix: 'Set up MySQL and configure the database connection in ',
          code: 'application.properties',
          suffix: '.',
        },
        {
          prefix: 'Build and start the project with ',
          code: 'mvn clean install',
          middle: ' and ',
          code2: 'mvn spring-boot:run',
          suffix: '.',
        },
        {
          prefix: 'Open the documented local app at ',
          code: 'localhost:9093',
          suffix: '.',
        },
      ],
      copyCommand: 'mvn clean install && mvn spring-boot:run',
      note: 'The repository README documents the local workflow and patient, doctor, and admin routes. A configured database is required.',
    },
    technologies: ['Java 17', 'Spring Boot 3', 'Spring Data JPA', 'Thymeleaf', 'MySQL 8', 'Maven'],
  },
  {
    id: 'smart-contact-manager',
    title: 'Smart Contact Manager',
    eyebrow: 'In progress · Spring Boot + React',
    iconKey: 'database',
    summary:
      'A contact manager with a React frontend and Spring Boot JSON API. Its README documents account registration and sign-in, contact CRUD, search, favorites, tags, and per-account ownership checks.',
    sourceUrl: 'https://github.com/SamK1828/Smart-Contact-Manager',
    sourceLabel: 'Smart Contact Manager',
    walkthrough: {
      heading: 'Documented local workflow',
      note: 'Run MySQL, start the backend on port 8282, then run the Vite frontend on port 5173. The repository README contains environment setup and commands for both applications.',
    },
    technologies: ['Java', 'Spring Boot', 'React', 'MySQL', 'Session Authentication', 'CSRF'],
  },
  {
    id: 'student-manager',
    title: 'React + Spring Boot Student Manager',
    eyebrow: 'Team project · four contributors',
    iconKey: 'laptop',
    summary:
      'A team-built student management system. The README credits me as frontend developer and tester; my commit history documents login and registration pages, protected routes, an auth service, and a frontend service refactor.',
    sourceUrl: 'https://github.com/SamK1828/React-SpringBoot-Student-Manager',
    sourceLabel: 'React and Spring Boot Student Manager',
    walkthrough: {
      heading: 'Verification and scope',
      note: 'The repository includes a Spring Boot context-load test. The README describes team-level CRUD, search, and marks filtering; it does not attribute each feature to one contributor.',
    },
    technologies: ['Java', 'Spring Boot', 'React', 'Tailwind CSS', 'MySQL', 'JUnit'],
  },
];

export const otherProjects = [
  {
    id: 'portfolio-website',
    title: 'Modern Portfolio Website',
    description: 'Responsive React and Vite portfolio, with theme support and motion effects.',
    href: siteInfo.portfolioUrl,
    linkText: 'View demo',
    ariaLabel: 'View demo of the Modern Portfolio Website',
    technologies: ['React', 'Vite', 'CSS'],
  },
  {
    id: 'potato-leaf-disease',
    title: 'Potato Leaf Disease Detection',
    description:
      'Team mini-project: a CNN-based potato-leaf classifier with a Flask web app and REST API checks, as described in the résumé and project README.',
    href: 'https://github.com/SamK1828/Potato-Leaf-Disease-Detection',
    linkText: 'View source',
    ariaLabel: 'View source for Potato Leaf Disease Detection',
    technologies: ['Python', 'CNN', 'Flask', 'OpenCV'],
  },
  {
    id: 'facial-recognition-attendance',
    title: 'Facial Recognition Attendance System',
    description:
      'Team mini-project using LBPH, a Python interface, and MySQL for attendance and user data, as documented in the résumé.',
    href: 'https://github.com/SamK1828/Facial-Recognition-Attendance-System',
    linkText: 'View source',
    ariaLabel: 'View source for Facial Recognition Attendance System',
    technologies: ['Python', 'OpenCV', 'LBPH', 'MySQL'],
  },
];

export const skillGroups = [
  {
    id: 'java-spring',
    title: 'Java & Spring',
    iconKey: 'java',
    items: 'Java, Spring Boot, Spring MVC, Spring Data JPA, Spring Security, Hibernate, AOP',
  },
  {
    id: 'apis-persistence',
    title: 'APIs & Persistence',
    iconKey: 'database',
    items: 'REST API design, MySQL, H2, relational data, microservices',
  },
  {
    id: 'testing',
    title: 'Testing',
    iconKey: 'vial',
    items: 'JUnit 5, Mockito, Postman',
  },
  {
    id: 'build-delivery',
    title: 'Build & Delivery',
    iconKey: 'code',
    items: 'Maven, Git, GitHub, Bitbucket, Jira, Jenkins, Spinnaker, CI/CD',
  },
];

export const profileLinks = [
  { name: 'HackerRank', href: 'https://www.hackerrank.com/SDKSamarth117', iconKey: 'hackerrank' },
  { name: 'LeetCode', href: 'https://leetcode.com/u/SDKSamarth117/', iconKey: 'leetcode' },
  { name: 'CodeChef', href: 'https://www.codechef.com/users/code_sam1828', iconKey: 'codechef' },
  { name: 'GeeksforGeeks', href: 'https://auth.geeksforgeeks.org/user/kalegaonkacugn', iconKey: 'geeksforgeeks' },
];

export const education = {
  degree: 'B.Tech, Computer Science & Engineering',
  institution: 'CSMSS Chh. Shahu College of Engineering',
  meta: 'DBATU, Lonere, Maharashtra · 2021–2025',
  cgpa: 'CGPA: 7.59',
  secondary:
    'Earlier education: Higher Secondary, Maharashtra State Board (2019–2021); Secondary, CBSE (2018–2019).',
};

export const certifications = [
  {
    name: 'NPTEL - Programming in Java',
    issuer: 'NPTEL',
    href: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL22CS102S5373027510018913',
  },
  {
    name: 'NPTEL - Database Management Systems',
    issuer: 'NPTEL',
    href: 'https://archive.nptel.ac.in/content/noc/NOC23/SEM2/Ecertificates/106/noc23-cs79/Course/NPTEL23CS79S3493044210062979.pdf',
  },
  {
    name: 'Java Foundation Certification',
    issuer: 'Infosys Springboard',
    href: 'https://drive.google.com/file/d/1mSc29dn2e-mOQtyJ4msHy8a7KYXycHYy/view?usp=drive_link',
  },
  {
    name: 'Problem Solving through Programming in C',
    issuer: 'NPTEL',
    href: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL22CS45S2311156302102787',
  },
  {
    name: 'Java Data Structures',
    issuer: 'LinkedIn Learning',
    href: 'https://www.linkedin.com/learning/certificates/904553845d29d34e8cf174613f539f5c056364652df28ae35e223d7af64de8ee',
  },
  {
    name: 'Java Object-Oriented Programming',
    issuer: 'LinkedIn Learning',
    href: 'https://www.linkedin.com/learning/certificates/ddee3ac4e79ff842fa4f3a334d4aee4123f63ddb8f9a16f4a01538679bcf818a',
  },
  {
    name: 'Python Foundation Certification',
    issuer: 'Infosys Springboard',
    href: 'https://drive.google.com/file/d/1g0ixw_mjmIOLW0PeGiM3t9PBuI2liAwV/view?usp=sharing',
  },
];
