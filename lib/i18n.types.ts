import type { Certificate, Experience, Project, Skill } from './content';
import { site } from './content';

export type Site = typeof site;

// every interface string, in both languages. the indonesian side lives in
// lib/i18n.id.ts so neither language has to fight the other for space.
export type Ui = {
  skip: string;
  nav: { about: string; skills: string; words: string; contact: string; certificates: string; backToTop: string; needMe: string; settings: string; index: string };
  hero: {
    strip: [string, string][];
    profileNote: string;
    fresh: string;
    cached: string;
    reply: string;
    replyValue: string;
    timezone: string;
    ghProfile: string;
    ghRepos: string;
    ghFollowers: string;
    ghJoined: string;
  };
  about: { label: string; note: string; works: string; info: string; certs: string; hint: string; photoLabel: string; facts: [string, string][]; lede: string; body: string[] };
  skills: { label: string; heading: string; hint: string; caption: string; detail: string; scroll: string; assessed: string; collapse: string };
  panels: {
    worksTitle: string;
    worksBody: string;
    infoTitle: string;
    infoBody: string;
    projects: string;
    experience: string;
    close: string;
    source: string;
    noSource: string;
    live: string;
    readCase: string;
    next: string;
    open: string;
    send: string;
    worksKicker: string;
    worksBig: string;
    worksEndTitle: string;
    worksEndBody: string;
    allWorks: string;
    infoKicker: string;
    infoBig: string;
    infoEndTitle: string;
    metaYear: string;
    metaRole: string;
    metaScale: string;
  };
  words: {
    label: string;
    title: string;
    hint: string;
    published: string;
    nothing: string;
    empty: string;
    formTitle: string;
    formBody: string;
    name: string;
    handle: string;
    role: string;
    message: string;
    required: string;
    submit: string;
    sending: string;
    rate: string;
    ok: string;
    err: string;
    net: string;
    guest: string;
    handlePlaceholder: string;
    rolePlaceholder: string;
  };
  contact: { heading: string; kicker: string; email: string; copy: string; copied: string; mailOpen: string; based: string; notBrief: string; paper: string; records: string; backing: string };
  footer: {
    index: string;
    elsewhere: string;
    colophon: string;
    localTime: string;
    available: string;
    based: string;
    reply: string;
    backTop: string;
    email: string;
    admin: string;
    konami: string;
    builtIn: string;
    noGradients: string;
    openFor: string;
    colophonBody: string;
    heading: string;
    marquee: string[];
  };
  dino: { egg: string; idle: string; running: string; hit: string; score: string; best: string; play: string; again: string; jump: string; aria: string };
  certs: { crumb: string; heroKicker: string; titleA: string; titleB: string; sideKicker: string; sideBody: string; courses: string; exam: string; competition: string; records: string; readAbout: string; wall: string; ask: string; back: string; issuer: string; issued: string; basis: string; covered: string; credentialId: string; arrows: string; esc: string; openScan: string };
  works: {
    crumb: string;
    kicker: string;
    titleA: string;
    titleB: string;
    sideKicker: string;
    sideBody: string;
    search: string;
    searchPlaceholder: string;
    filter: string;
    all: string;
    projectsLabel: string;
    hint: string;
    empty: string;
    reset: string;
    readCase: string;
    repo: string;
    live: string;
    ask: string;
    back: string;
  };
  settings: { title: string; theme: string; language: string; dark: string; light: string; darkNote: string; lightNote: string; english: string; indonesian: string; saved: string; done: string; close: string };
  cases: { background: string; process: string; features: string; demo: string; links: string; next: string; back: string; ask: string; howToPlay: string; whereToLook: string; play: string; openTab: string; englishOnly: string };
};

export type IdContent = {
  site: Site;
  statement: string;
  skills: Record<string, [note: string, detail: string]>;
  projects: Record<string, { summary: string; body: string[]; role: string; metric: string }>;
  experience: Record<string, { title: string; kind: string; note: string }>;
  stats: { label: string; value: string }[];
  certificates: Certificate[];
};

export type { Certificate, Experience, Project, Skill };
