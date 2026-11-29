import { certificates, experience, projects, site, skills, stats } from './content';
import { idCertificates, idContent, idUi } from './i18n.id';
import type { Lang } from './settings';
import type { Ui } from './i18n.types';

export type { Ui };

// the english voice. the indonesian one lives in lib/i18n.id.ts.
const en: Ui = {
  skip: 'skip to the content',
  nav: {
    about: 'about',
    skills: 'skills',
    words: 'words',
    contact: 'contact',
    certificates: 'certificates',
    backToTop: 'back to top',
    needMe: 'need me?',
    settings: 'settings',
    index: 'index',
  },
  hero: {
    strip: [
      ['based', 'handil bakti, id'],
      ['focus', 'game / web development'],
      ['stack', 'next.js · gsap · threejs'],
      ['scroll engine', 'locomotive — 01'],
    ],
    profileNote: '',
    fresh: '',
    cached: 'cached',
    reply: 'reply within',
    replyValue: '~1 day',
    timezone: 'timezone',
    ghProfile: 'open profile',
    ghRepos: 'repos',
    ghFollowers: 'followers',
    ghJoined: 'joined',
  },
  about: {
    label: 'about',
    note: '',
    works: 'my works',
    info: 'more about me',
    certs: 'certificates',
    hint: 'drag · arrows · shift',
    photoLabel: 'the person / 2026',
    facts: [
      ['role', 'game developer'],
      ['base', 'handil bakti, id'],
      ['now', 'smkn 2 banjarmasin'],
      ['stack', 'html · css · js'],
      ['open', 'freelance + full-time'],
      ['reply', '~1 day'],
    ],
    lede: 'Muhammad Rezky Maulana— game developer in handil bakti, south kalimantan.',
    body: [
      'i am drawn to technology, mostly game development and web development. i like learning new things, exploring ideas, and turning them into real digital work through code and design.',
      'i am curious, careful with the details, and i try to be responsible for whatever i am handed. i also know there is a lot i still have to learn, so i keep sharpening my skills and building confidence through projects.',
      'down the line, i want to be a professional game developer — someone who makes games that are creative, interactive, and leave players with an experience they remember.',
    ],
  },
  skills: {
    label: 'skills',
    heading: 'what i can hold',
    hint: '',
    caption: '',
    detail: 'detail',
    scroll: 'scroll',
    assessed: 'self assessed',
    collapse: 'collapse detail',
  },
  panels: {
    worksTitle: 'my works',
    worksBody: 'a collection of personal projects and creative experiments across web and game development. each build reflects a different idea, challenge, and lesson learned along the way.',
    infoTitle: 'more about me',
    infoBody: 'a student in south kalimantan building games and interfaces, learning in public, keeping the interface monochrome on purpose, and letting the photos stay in colour.',
    projects: 'projects',
    experience: 'where i have been',
    close: 'close',
    source: 'source',
    noSource: 'source is not public yet — ask and it is yours.',
    live: 'live site',
    readCase: 'read the full case',
    next: 'next in the list',
    open: 'open',
    send: 'get in touch',
    worksKicker: 'selected work — 2026',
    worksBig: 'ideas take shape. one project at a time.',
    allWorks: 'search the full index',
    worksEndTitle: 'have something in mind?',
    worksEndBody:
      'always open to interesting ideas, creative collaborations, and opportunities to build something meaningful. whether it is a website, a game concept, or a new experiment, i am happy to hear about it.',
    infoKicker: 'a little more about me',
    infoBig: 'learning by building, growing through experience.',
    infoEndTitle: 'that is the short list',
    metaYear: 'year',
    metaRole: 'role',
    metaScale: 'scale',
  },
  words: {
    label: 'words',
    title: 'what people leave behind',
    hint: 'nothing publishes without review',
    published: 'published',
    nothing: 'nothing published yet',
    empty: 'no words on the wall yet. the form is right there.',
    formTitle: 'leave a word',
    formBody: 'it posts to a local sqlite table and stays hidden until i approve it. no account, no email capture.',
    name: 'name',
    handle: 'handle',
    role: 'role',
    message: 'message',
    required: 'required, min 12',
    submit: 'submit for review',
    sending: 'sending…',
    rate: 'one entry per hour. nothing publishes without review.',
    ok: 'queued. it shows up on the wall after i read it — usually within a day.',
    err: 'that did not go through. try once more.',
    net: 'the network dropped it. try again in a moment.',
    guest: 'guest',
    handlePlaceholder: '@… (optional)',
    rolePlaceholder: 'role (optional)',
  },
  contact: {
    heading: 'Want a website thats more than just good looks?',
    kicker: 'the end of the page — not of the work',
    email: 'email',
    copy: 'click to copy',
    copied: 'copied to clipboard',
    mailOpen: 'opens your mail app',
    based: 'based',
    notBrief: 'not a brief?',
    paper: 'read the paper trail',
    records: '06 records / opens the wall',
    backing: 'available for',
  },
  footer: {
    index: 'index',
    elsewhere: 'elsewhere',
    colophon: 'colophon',
    localTime: 'local time',
    available: 'available for',
    based: 'based',
    reply: 'reply',
    backTop: 'back to top',
    email: 'email',
    admin: 'guestbook admin',
    konami: 'konami code does something.',
    builtIn: 'built in kalimantan',
    noGradients: 'no gradients were harmed',
    openFor: 'open for work',
    heading: 'need a page that holds up in daylight?',
    colophonBody: 'type: JetBrains Mono. icons: a 50 glyph subset of Symbols Nerd Font Mono. everything else is code.',
    marquee: [
      'monochrome',
      'square corners',
      'lowercase type',
      'one scroll engine',
      'built, not generated',
      'pixel seams',
      'type first',
    ],
  },
  dino: {
    egg: 'easter egg 03 / dino',
    idle: 'idle',
    running: 'running',
    hit: 'hit',
    score: 'score',
    best: 'best',
    play: 'play the dino',
    again: 'run it again',
    jump: 'jump',
    aria: 'a small dino game — space to jump',
  },
  certs: {
    crumb: '/ certificates',
    heroKicker: '06 records',
    titleA: 'the paper',
    titleB: 'trail',
    sideKicker: 'issuer / date / coverage',
    sideBody: 'six records: courses, exams and one competition. every card is a scan — open it for the issuer, the date, and what the thing actually covered.',
    courses: 'courses',
    exam: 'exam',
    competition: 'competition',
    records: 'records',
    readAbout: 'read the about page',
    wall: 'certificates',
    ask: 'ask for a scan copy',
    back: 'back to the site',
    issuer: 'issuer',
    issued: 'issued',
    basis: 'basis',
    covered: 'what it actually covered',
    credentialId: 'credential id',
    openScan: 'open the scan',
    arrows: '← → move between records',
    esc: 'esc closes · the scan scrolls',
  },
  works: {
    crumb: '/ works',
    kicker: 'every build, one index',
    titleA: 'find a',
    titleB: 'project',
    sideKicker: 'search · filter · open',
    sideBody:
      'four builds: two sites for other people, one portfolio and one game. search by name, stack or year, or narrow it down to web, game, mobile or ui/ux.',
    search: 'search',
    searchPlaceholder: 'name, stack, year…',
    filter: 'category',
    all: 'all',
    projectsLabel: 'projects',
    hint: 'press / to search',
    empty: 'nothing matches that. try a different word, or clear the filter.',
    reset: 'clear',
    readCase: 'read the case',
    repo: 'repository',
    live: 'live site',
    ask: 'ask about one of these',
    back: 'back to the site',
  },
  settings: {
    title: 'settings',
    theme: 'theme',
    language: 'language',
    dark: 'dark',
    light: 'light',
    darkNote: 'white on black',
    lightNote: 'black on paper',
    english: 'english',
    indonesian: 'indonesia',
    saved: 'saved on this device',
    done: 'done',
    close: 'close settings',
  },
  cases: {
    background: 'background',
    process: 'process',
    features: 'features',
    demo: 'demo',
    links: 'links',
    next: 'next cases',
    back: 'back to the site',
    ask: 'ask about the build',
    howToPlay: 'how to play',
    whereToLook: 'where to look',
    play: 'play the demo',
    openTab: 'open in a new tab',
    englishOnly: 'the long-form case studies are written in english — the demo and the links are the same either way.',
  },
};

export const ui: Record<Lang, Ui> = { en, id: idUi };

const enStatement =
  'i am rezky. i turn ideas into games and interactive experiences. always learning, always building.';

export type Copy = {
  site: typeof site;
  skills: typeof skills;
  experience: typeof experience;
  projects: typeof projects;
  stats: typeof stats;
  certificates: typeof certificates;
  ui: Ui;
  statement: string;
};

export function copyFor(lang: Lang): Copy {
  if (lang === 'en') {
    return {
      site,
      skills,
      experience,
      projects,
      stats,
      certificates,
      ui: en,
      statement: enStatement,
    };
  }

  return {
    site: idContent.site,
    skills: skills.map((s) => {
      const text = idContent.skills[s.name];
      return text ? { ...s, note: text[0], detail: text[1] } : s;
    }),
    experience: experience.map((e) => {
      const key = Object.keys(idContent.experience).find((k) => e.title.includes(k));
      return key ? { ...e, ...idContent.experience[key] } : e;
    }),
    projects: projects.map((p) => {
      const text = idContent.projects[p.id];
      return text ? { ...p, ...text } : p;
    }),
    stats: idContent.stats,
    certificates: idCertificates,
    ui: idUi,
    statement: idContent.statement,
  };
}
