// All copy lives here. Everything is lower case on purpose — the site never
// shouts with capitals, it shouts with scale.

export const site = {
  name: "rez",
  legal: "Rezky",
  handle: "Rezkyy-prg",
  role: "game developer",
  location: "handil bakti, south kalimantan",
  locationShort: "handil bakti, id",
  locale: "banjarmasin, id — gmt+8",
  email: "rezkymaulana22111@gmail.com",
  github: "https://github.com/Rezkyy-prg",
  status: "open to work",
  year: "2026",
  hero: {
    kicker: "game developer — handil bakti",
    lines: ["i turn", "ideas into", "interactive worlds."],
    lede: "aspiring game & web developer. i build interactive experiences through code and creativity — learning, experimenting, and refining every project along the way.",
    hidden: "this is only the first layer. keep digging.",
    ctaPrimary: "things i build",
    ctaSecondary: "github",
  },
  nav: [
    { id: "about", index: "01", label: "about" },
    { id: "skills", index: "02", label: "skills" },
    { id: "words", index: "03", label: "words" },
    { id: "contact", index: "04", label: "contact" },
  ],
};

export type Certificate = {
  id: string;
  index: string;
  title: string;
  issuer: string;
  year: string;
  hours?: string;
  image: string;
  tags: string[];
  summary: string;
  covers: string[];
  credential: string;
  ref: string;
};

// the records hanging on the certificate wall. scans live in /public/img.
export const certificates: Certificate[] = [
  {
    id: "gemini-certified-student",
    index: "01",
    title: "Gemini Certified Student",
    issuer: "Gemini",
    year: "2026",
    image: "/img/Sertifikat-Gemini.webp",
    tags: ["generative ai", "prompt engineering", "google ai"],
    summary:
      "exploring generative AI, understanding its capabilities, and applying AI-powered tools to creative problem-solving and digital projects.",
    covers: [
      "generative AI fundamentals and core concepts",
      "prompt engineering and effective AI interaction",
      "responsible AI usage and practical applications",
    ],
    credential: "gemini-certified-student",
    ref: "certification / Google",
  },
  {
    id: "most-brilliant-mind",
    index: "02",
    title: "The Most Brilliant Mind Student",
    issuer: "SMPN 24 Banjarmasin",
    year: "2026",
    image: "/img/sertifikat-themostbrilliantmind.webp",
    tags: ["academic achievement", "critical thinking"],
    summary:
      "recognition of academic dedication, intellectual curiosity, and the ability to approach challenges with thoughtful reasoning.",
    covers: [
      "academic excellence and consistent learning",
      "analytical thinking and problem solving",
      "curiosity, dedication and intellectual growth",
    ],
    credential: "most-brilliant-mind-2026",
    ref: "award / academic recognition",
  },
  {
    id: "third-rank-cohort",
    index: "03",
    title: "3rd Place — Cohort Ranking",
    issuer: "SMPN 24 Banjarmasin",
    year: "2026",
    image: "/img/sertifikat-peringkat-3.webp",
    tags: ["academic achievement", "consistency", "dedication"],
    summary:
      "a recognition of academic achievement, consistent effort, and dedication to learning throughout the academic year.",
    covers: [
      "academic performance and learning consistency",
      "discipline and commitment to education",
      "continuous improvement and personal growth",
    ],
    credential: "third-place-cohort-2026",
    ref: "award / academic achievement",
  },
  {
    id: "ki-hajar-genius-olympiad",
    index: "04",
    title: "Silver Medalist — Ki Hajar Genius Olympiad (Science)",
    issuer: "Olimpiade Sains Pelajar",
    year: "2025",
    image: "/img/Sertifikat-ipa.webp",
    tags: ["science", "academic competition", "critical thinking"],
    summary:
      "a silver medal achievement recognizing scientific knowledge, analytical thinking, and dedication in an academic science competition.",
    covers: [
      "scientific knowledge and conceptual understanding",
      "analytical reasoning and problem solving",
      "academic competition and scientific exploration",
    ],
    credential: "khgo-silver-medalist-2025",
    ref: "award / science olympiad",
  },
  {
    id: "english-bronze-medalist",
    index: "05",
    title: "Bronze Medalist — English",
    issuer: "Lembaga Kompetisi Indonesia",
    year: "2025",
    image: "/img/Sertifikat-b.ing.webp",
    tags: ["english", "language proficiency", "communication"],
    summary:
      "a bronze medal achievement recognizing English language proficiency, linguistic understanding, and dedication to continuous learning.",
    covers: [
      "english grammar and vocabulary",
      "reading comprehension and language analysis",
      "english communication and understanding",
    ],
    credential: "english-bronze-medalist-2025",
    ref: "award / language competition",
  },
  {
    id: "top-academic-achievement",
    index: "06",
    title: "1st Highest Academic Achievement",
    issuer: "SDN Semangat Dalam 2",
    year: "2023",
    image: "/img/sertifikat-tertinggi1.webp",
    tags: ["academic excellence", "achievement", "dedication"],
    summary:
      "recognition of outstanding academic performance, consistent dedication to learning, and commitment to achieving educational excellence.",
    covers: [
      "academic performance and subject mastery",
      "consistent learning and academic discipline",
      "dedication and commitment to education",
    ],
    credential: "top-academic-achievement-2023",
    ref: "award / academic recognition",
  },
];

export type ProjectCategory = 'web' | 'game' | 'mobile' | 'ui/ux';

// chips on /works follow this order; a category with no projects is hidden.
export const projectCategories: ProjectCategory[] = ['web', 'game', 'mobile', 'ui/ux'];

export type Project = {
  id: string;
  index: string;
  title: string;
  year: string;
  role: string;
  stack: string[];
  summary: string;
  body: string[];
  image: string;
  repo?: string;
  live?: string;
  /** chips on /works: a project can belong to more than one */
  categories: ProjectCategory[];
  /** optional long-form case study, e.g. /works/scratch-game */
  caseStudy?: string;
  metric: string;
};

export const projects: Project[] = [
  {
    id: "agency-v2",
    categories: ['web', 'ui/ux'],
    index: "01",
    title: "agency-website-v2",
    year: "2026",
    role: "design + build",
    stack: ["html", "css", "javascript"],
    summary:
      "the second pass at an agency site: a stricter grid, fewer colours, and copy that stops apologising.",
    body: [
      "the first version tried to say everything at once. this one keeps a single column of argument and lets type size do the hierarchy instead of ten accent colours.",
      "built without a framework on purpose — it is four pages and a shared stylesheet, so shipping it should cost nothing but the edit.",
    ],
    image: "/img/work-agency-v2.webp",
    repo: "https://github.com/Rezkyy-prg/agency-website-v2",
    caseStudy: "/works/agency-website-v2",
    metric: "4 pages / no framework",
  },

  {
    id: "Scratch-Game",
    categories: ['game'],
    index: "02",
    title: "Petualangan Tata Surya",
    year: "2026",
    role: "game design + development",
    stack: ["scratch", "block-based programming"],
    summary:
      "an educational game that turns learning about the solar system into an interactive journey.",
    body: [
      "designed and developed a 2d educational game using scratch. players explore the solar system through planet guessing challenges, astronaut interactions, and animated storytelling.",
      "built as a learning project to explore game mechanics, visual design, animation, and interactive programming. a small universe, built one block at a time.",
    ],
    image: "/img/scratch.png",
    repo: "https://scratch.mit.edu/projects/1443711173/",
    caseStudy: "/works/scratch-game",
    metric: "2d educational game / 5 planet challenges",
  },

  {
    id: "personal-portfolio",
    categories: ['web', 'ui/ux'],
    index: "03",
    title: "personal portfolio website",
    year: "2026",
    role: "frontend development",
    stack: ["html", "css", "javascript"],
    summary:
      "a personal portfolio built to showcase my projects, achievements, and development journey through an interactive and editorial-inspired interface.",
    body: [
      "designed and developed a personal website with a focus on typography, visual hierarchy, responsive layouts, and interactive elements.",
      "an exploration of frontend development, combining creative design decisions with practical implementation to create a distinctive digital identity.",
    ],
    image: "/img/work-mrm.webp",
    repo: "https://github.com/Rezkyy-prg/Portfolio",
    caseStudy: "/works/personal-portfolio",
    metric: "3 files / no framework",
  },
  {
    id: "portfolio",
    categories: ['web', 'ui/ux'],
    index: "04",
    title: "this site",
    year: "2026",
    role: "design + build",
    stack: ["next.js", "gsap", "locomotive", "sqlite"],
    summary:
      "the portfolio you are inside. monochrome, square, slightly too honest about itself.",
    body: [
      "built as one continuous page with a pushed-aside layout instead of modal overlays, so browsing projects actually moves the room you are standing in.",
      "the guestbook in words runs on sqlite through drizzle and publishes only after i approve the entry.",
    ],
    image: "/img/thissite.png",
    caseStudy: "/works/this-site",
    metric: "1 page / 4 systems",
  },
];

export type Skill = {
  name: string;
  group: "hard" | "soft";
  value: number;
  note: string;
  detail: string;
  span: "wide" | "tall" | "box";
};

export const skills: Skill[] = [
  {
    name: "html5",
    group: "hard",
    value: 75,
    note: "markup that survives real content",
    detail:
      "semantic structure, forms, and the accessibility habits that come with them. written by hand, checked against the outline.",
    span: "wide",
  },
  {
    name: "javascript",
    group: "hard",
    value: 30,
    note: "the browser as a material",
    detail:
      "dom, events, fetch, canvas. still the steepest learning curve on this list — i read source and break things until they behave.",
    span: "box",
  },
  {
    name: "css3",
    group: "hard",
    value: 55,
    note: "layout, type, restraint",
    detail:
      "grid, flexbox, container queries, fluid type. the cascade stays shallow on purpose and every rule has to earn its place.",
    span: "box",
  },
  {
    name: "scratch",
    group: "hard",
    value: 85,
    note: "where the logic started",
    detail:
      "blocks, loops, variables, clones. the first place i built a game loop without fighting syntax — still useful for prototypes.",
    span: "box",
  },
  {
    name: "game design",
    group: "hard",
    value: 75,
    note: "loops before graphics",
    detail:
      "core loop, feedback, difficulty curve. i prototype small mechanics first and only then decide what it should look like.",
    span: "wide",
  },
  {
    name: "ui/ux design",
    group: "hard",
    value: 60,
    note: "hierarchy before decoration",
    detail:
      "grid, type scale, contrast, states. i design in the browser once the idea is stable, because spacing tells the truth there.",
    span: "box",
  },
  {
    name: "git + github",
    group: "hard",
    value: 60,
    note: "small commits, readable history",
    detail:
      "branches, diffs, pull requests, and reading my own changes before anyone else has to. the terminal is home.",
    span: "box",
  },
  {
    name: "english",
    group: "hard",
    value: 70,
    note: "read, written, spoken",
    detail:
      "the language most of my documentation is in. bronze medal at a national-level english competition in 2025, still reading every day.",
    span: "box",
  },
  {
    name: "problem solving",
    group: "soft",
    value: 65,
    note: "debugging as a method",
    detail:
      "reading the error instead of guessing, then splitting the bug until one line is guilty. most of the work is asking better questions.",
    span: "box",
  },
  {
    name: "responsibility",
    group: "soft",
    value: 85,
    note: "a deadline is a design constraint",
    detail:
      "i say what i can finish, then finish it. school work and side builds share the same calendar, so scope has to be honest.",
    span: "box",
  },
  {
    name: "creativity",
    group: "soft",
    value: 85,
    note: "constraints make the idea",
    detail:
      "one strong idea per project, then everything that competes with it gets cut. the best versions usually have less in them.",
    span: "box",
  },
  {
    name: "self-learning",
    group: "soft",
    value: 80,
    note: "docs over tutorials",
    detail:
      "the spec, the source, the changelog. slower to start and much faster afterwards, which is the whole trade.",
    span: "box",
  },
  {
    name: "critical thinking",
    group: "soft",
    value: 70,
    note: "ask what the page is for",
    detail:
      "before building, i work out what the person needs to do here and what can be removed without losing it.",
    span: "box",
  },
  {
    name: "adaptability",
    group: "soft",
    value: 70,
    note: "new stack, same habits",
    detail:
      "plain html, then react and next, then back to a hand-written page. the tools move; the grid and the question stay.",
    span: "box",
  },
];

export type Experience = {
  year: string;
  title: string;
  org: string;
  kind: string;
  note: string;
  image?: string;
};

export const experience: Experience[] = [
  {
    year: "2026 — now",
    title: "vocational student — SMKN 2 Banjarmasin",
    org: "Banjarmasin, Indonesia",
    kind: "education",
    note: "studying software and game development through programming fundamentals, web technologies, databases, and hands-on software projects.",
    image: "/img/exp-school.webp",
  },
  {
    year: "2023 — 2026",
    title: "junior high school — SMPN 24 Banjarmasin",
    org: "Banjarmasin, Indonesia",
    kind: "education",
    note: "developed foundational academic skills, explored technology, and built the curiosity that led me toward software development.",
    image: "/img/exp-smpn24.webp",
  },
  {
    year: "2017 — 2023",
    title: "elementary school — SDN Semangat Dalam 2",
    org: "Barito Kuala, Indonesia",
    kind: "education",
    note: "built the foundations of learning, discipline, and academic development while discovering new interests and abilities.",
    image: "/img/exp-sdn.webp",
  },
];

export const stats = [
  { label: "years writing css", value: "03" },
  { label: "public repos", value: "05" },
  { label: "certificates", value: "06" },
  { label: "smooth scroll engines", value: "01" },
];
