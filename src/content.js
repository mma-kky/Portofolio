// Every fact on the site lives here. Edit this file to update the portfolio.
// Rule: never invent anything. Leave a value as null (or a list empty) until it is real;
// the site shows null as a dashed "to be added" blank and an empty list as an empty state.
// Entries with `example: true` are layout samples, labelled "Example" on the page: replace or delete them.

export const profile = {
  title: 'Portofolio', // the big heading and the logo
  name: 'Makki',
  fullName: null, // e.g. 'Muhammad Makki ...'
  photo: 'img/portrait.webp',
  roles: ['Graphic Design', 'UI/UX Design', 'Technology'],
  headline: 'Writing code and drawing interfaces, one project at a time.',
  intro: 'SMK student in Software Engineering (Rekayasa Perangkat Lunak), working where software development meets graphic and UI/UX design.',
  location: 'Indonesia',
  availability: null, // e.g. 'Open for freelance projects from January 2027'
  cv: 'cv.pdf', // replace public/cv.pdf with your real CV
  email: null,
  whatsapp: null, // digits only, with country code, e.g. '6281234567890'
  socials: [
    { label: 'Instagram', url: null },
    { label: 'LinkedIn', url: null },
    { label: 'GitHub', url: null },
  ],
};

export const about = {
  description: null, // two or three sentences about yourself
  interests: ['Software development', 'Graphic design', 'UI/UX design', 'Technology'],
  hobbies: [], // e.g. ['Photography', 'Futsal']
  whyCode: null, // why programming and design caught you
  careerGoal: null,
  howIWork: [], // e.g. ['Sketch first, then build', 'Small steps, shown early']
  vision: null,
  languages: [], // e.g. [{ name: 'Bahasa Indonesia', level: 'Native' }, { name: 'English', level: 'Intermediate' }]
};

export const education = [
  {
    school: null, // your SMK
    major: 'Rekayasa Perangkat Lunak (Software Engineering)',
    start: null,
    end: null, // or 'Present'
    description: null,
    activities: [],
    achievements: [],
  },
];

export const skills = [
  { group: 'Programming', items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'SQL', 'Tailwind CSS'] },
  { group: 'Software Development', items: ['Web Development', 'Mobile Development', 'Desktop Application', 'Database Design', 'Software Prototyping'] },
  { group: 'Creative Design', items: ['Graphic Design', 'UI/UX Design', 'Logo Design', 'Branding', 'Editorial Design', 'Layout Design'] },
  { group: 'Tools & Software', items: ['Visual Studio Code', 'Visual Studio', 'Android Studio', 'Figma', 'Canva', 'GitHub', 'XAMPP'] },
];

export const projectCategories = ['All Projects', 'Web Development', 'Android Application', 'Desktop Application', 'UI/UX Design', 'Graphic Design', 'School Projects', 'Personal Projects'];

export const projects = [
  {
    example: true,
    slug: 'example-web-app',
    title: 'Example: school library web app',
    summary: 'A sample entry that shows how a project card and its case study look. Replace it with a real project.',
    categories: ['Web Development', 'School Projects'],
    tech: ['PHP', 'SQL', 'Tailwind CSS'],
    year: null,
    status: 'Example',
    device: 'laptop', // 'laptop' | 'phone' | 'none'
    thumbnail: null, // e.g. 'img/projects/library.webp'
    links: { live: null, github: null },
    caseStudy: {
      overview: null, background: null, problem: null, goal: null, audience: null, role: null,
      solution: null, features: [], process: [], wireframes: [], userFlow: null, erd: null,
      screens: [], documentation: [], challenges: null, result: null, nextSteps: null,
    },
  },
  {
    example: true,
    slug: 'example-mobile-ui',
    title: 'Example: mobile app UI',
    summary: 'A second sample, shown in a phone frame. Replace it with a real Android or UI/UX project.',
    categories: ['Android Application', 'UI/UX Design', 'Personal Projects'],
    tech: ['Figma', 'Android Studio'],
    year: null,
    status: 'Example',
    device: 'phone',
    thumbnail: null,
    links: { live: null, github: null },
    caseStudy: {
      overview: null, background: null, problem: null, goal: null, audience: null, role: null,
      solution: null, features: [], process: [], wireframes: [], userFlow: null, erd: null,
      screens: [], documentation: [], challenges: null, result: null, nextSteps: null,
    },
  },
];

export const galleryCategories = ['All', 'Logo & Branding', 'Poster Design', 'Social Media Design', 'Annual Report', 'Editorial Design', 'UI/UX Design', 'Presentation Design', 'Other Creative Works'];

export const gallery = [
  { example: true, title: 'Example poster', category: 'Poster Design', image: 'examples/poster.svg', year: null, software: [], description: 'Sample artwork so the gallery, zoom and arrows can be tried. Replace with your own work.', before: null },
  { example: true, title: 'Example logo, before and after', category: 'Logo & Branding', image: 'examples/logo-after.svg', year: null, software: [], description: 'Sample of the before and after view.', before: 'examples/logo-before.svg' },
];

export const experience = []; // { type: 'Organisation' | 'Freelance' | 'Internship (PKL)' | 'School project' | 'Team' | 'Client', role, place, start, end, responsibilities: [], contribution, result }

export const certificates = []; // { title, issuer, type: 'Training' | 'Competency' | 'Seminar' | 'Competition' | 'Award' | 'Achievement', year, image, verifyUrl }

export const services = [
  { title: 'Website Development', description: 'Responsive websites built with HTML, CSS, JavaScript and PHP.', sample: null },
  { title: 'UI/UX Design', description: 'Wireframes and clickable prototypes in Figma.', sample: null },
  { title: 'Graphic Design', description: 'Posters, social media posts and printed pieces.', sample: null },
  { title: 'Logo & Branding', description: 'Logos and simple brand guides: colours, type and usage.', sample: null },
  { title: 'Application Prototyping', description: 'Early versions of an app to test an idea before it is built in full.', sample: null },
  { title: 'Editorial & Layout Design', description: 'Reports, booklets and presentations laid out to be read.', sample: null },
];

export const now = {
  building: null,
  learning: [],
  improving: [],
  next: null,
};

export const testimonials = []; // { quote, name, role } — only real words from real people

// What the site shows. Example entries stay hidden until showExamples is true,
// and a section (with its menu link) appears only once it has real content.
export const showExamples = false;
export const liveProjects = projects.filter((p) => showExamples || !p.example);
export const liveGallery = gallery.filter((g) => showExamples || !g.example);
export const hasContact = !!(profile.email || profile.whatsapp);
export const has = {
  projects: liveProjects.length > 0,
  gallery: liveGallery.length > 0,
  experience: experience.length > 0,
  certificates: certificates.length > 0,
  testimonials: testimonials.length > 0,
  now: !!(now.building || now.next || now.learning.length || now.improving.length),
};
