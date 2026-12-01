import { projects } from './content';
import { casesId } from './cases.id';

export type Step = { n: string; title: string; text: string };

export type CaseLink = {
  label: string;
  value: string;
  href: string;
  note: string;
  external?: boolean;
};

export type CaseDemo =
  | {
      kind: 'scratch';
      href: string;
      embed: string;
      caption: string;
      howto: string[];
      note: string;
      cta: string;
    }
  | {
      kind: 'links';
      rows: CaseLink[];
      howto: string[];
      note: string;
    };

export type CaseStudy = {
  slug: string;
  projectId: string;
  kicker: string;
  title: [string, string];
  lede: string;
  primary: { label: string; href: string; external?: boolean };
  facts: [string, string][];
  background: { lead: string; prose: string[]; mini: [string, string][] };
  process: Step[];
  features: Step[];
  demo: CaseDemo;
};

export const cases: CaseStudy[] = [
  {
    slug: 'scratch-game',
    projectId: 'Scratch-Game',
    kicker: 'project 02 — scratch game',
    title: ['Petualangan', 'Tata Surya'],
    lede: 'an educational game that turns the solar system into a place you can walk through: five stops, one astronaut, and a question at every planet. built in scratch, block by block, for a player who has only ever met the planets as a list.',
    primary: { label: 'play the demo', href: 'https://scratch.mit.edu/projects/1443711173/', external: true },
    facts: [
      ['year', '2026'],
      ['role', 'game design + development'],
      ['engine', 'scratch 3'],
      ['shape', '5 stops / ~4 min'],
      ['player', 'first-time learners'],
      ['status', 'playable on scratch'],
    ],
    background: {
      lead: 'learning about the solar system often begins with names and facts to remember, but understanding the planets takes more than memorising a list.',
      prose: [
        'learning about the solar system often involves memorising planet names, facts, and their order. while this helps build basic knowledge, it can sometimes make the learning process feel repetitive and less engaging.',
        'i wanted to explore a different approach, where players could discover the planets through interaction rather than simply reading information. the goal was to make learning feel more like an adventure than a classroom exercise.',
        'this idea became petualangan tata surya, an educational game designed to introduce the solar system through exploration, curiosity, and interactive experiences. a simple concept built around making learning more enjoyable and memorable.',
      ],
      mini: [
        ['05', 'stops'],
        ['01', 'astronaut'],
        ['00', 'worksheets'],
      ],
    },
    process: [
      {
        n: '01',
        title: 'the map, on paper',
        text: 'before opening scratch, i started by planning the game on paper. i outlined the five stages, the questions players would face, and the information they would learn along the way. this helped me understand the overall flow before turning the idea into a playable experience.',
      },
      {
        n: '02',
        title: 'one loop, five times',
        text: 'i designed one gameplay flow and applied it across all five planet challenges. each stage follows the same sequence: an introduction, a question, the players answer, and a short explanation. keeping the structure consistent made the game easier to develop and gave players a familiar experience at every stop.',
      },
      {
        n: '03',
        title: 'the first build broke',
        text: 'the early version did not work as expected. some scripts kept running when the game moved between scenes, causing unwanted behaviour. i reorganised the logic using broadcasts and wait blocks to make each part communicate properly and keep the game flow under control.',
      },
      {
        n: '04',
        title: 'sprites, costumes, timing',
        text: 'visual development started with the main characters and environments. i prepared different planet costumes, astronaut animations, and backgrounds for each stage. i also adjusted the timing of movements and transitions to make the experience feel smoother. the visual direction was kept simple so players could focus on the information and interactions.',
      },
      {
        n: '05',
        title: 'tested with a real player',
        text: 'after the main features were in place, i tested the game to see how players interacted with it. i paid attention to which parts felt confusing, where they needed guidance, and how they responded to each challenge. based on these observations, i simplified the introduction and added hints to make the experience easier to follow.',
      },
      {
        n: '06',
        title: 'the finish',
        text: 'the final stage was about bringing everything together. i refined the sound effects, menu interactions, restart function, and ending screen. i also made sure the game could be played again without restarting the entire project. the result was a complete learning experience that brings players through five planet challenges from beginning to end.',
      },
    ],
    features: [
      {
        n: '01',
        title: 'five planet challenges',
        text: 'five planet challenges that invite players to identify the correct planet by selecting from the available options. each answer leads to feedback and an explanation to help players learn along the way.',
      },
      {
        n: '02',
        title: 'an astronaut companion',
        text: 'an astronaut guides players through the journey, introducing each stage and delivering information about the planets through animated dialogue and voice narration.',
      },
      {
        n: '03',
        title: 'learn after every answer',
        text: 'every planet comes with its own introduction and interesting facts. after choosing an answer, players can discover more about the planet through short explanations and AI-generated voice narration.',
      },
      {
        n: '04',
        title: 'animated game experience',
        text: 'pixel-art visuals, animated characters, floating elements, and smooth transitions bring the game to life. each scene is designed to make the journey through the solar system feel more engaging.',
      },
      {
        n: '05',
        title: 'music and sound controls',
        text: 'background music and voice narration create a more immersive experience. players can adjust the music volume or turn it off without interrupting the astronauts narration.',
      },
      {
        n: '06',
        title: 'a journey worth replaying',
        text: 'once all five challenges are completed, players reach the final scene and can start another journey through the replay option. the game also includes an album and credits section accessible from the main menu.',
      },
    ],
    demo: {
      kind: 'scratch',
      href: 'https://scratch.mit.edu/projects/1443711173/',
      embed: 'https://scratch.mit.edu/projects/1443711173/embed',
      caption: 'scratch.mit.edu / projects / 1443711173',
      howto: [
        'click the green flag inside the player above — or open the project on scratch',
        'click the astronaut to keep the story moving',
        'click a planet to answer; five stops, roughly four minutes',
        'the end screen lists the planets in order, so you can check yourself',
      ],
      note: 'the embed is the live project, served by scratch, so it needs a connection. if it is slow or blocked, the button below always works.',
      cta: 'open the scratch project',
    },
  },
  {
    slug: 'agency-website-v2',
    projectId: 'agency-v2',
    kicker: 'project 01 — static site',
    title: ['agency', 'website v2'],
    lede: 'the second pass at an agency site: a stricter grid, fewer colours, and copy that stops apologising. four pages and one stylesheet, served straight from disk with nothing to build.',
    primary: {
      label: 'open the repository',
      href: 'https://github.com/Rezkyy-prg/agency-website-v2',
      external: true,
    },
    facts: [
      ['year', '2026'],
      ['role', 'design + build'],
      ['stack', 'html · css · javascript'],
      ['shape', '4 pages'],
      ['weight', '1 stylesheet, no build step'],
      ['status', 'public on github'],
    ],
    background: {
      lead: 'the first attempt at this site tried to say everything at once. ten accent colours, cards inside cards, and a hero that never stopped moving.',
      prose: [
        'the second pass keeps a single column of argument per page. if a section could not be said in a sentence, it became two sections instead of one louder one.',
        'built without a framework on purpose: four HTML pages, one shared stylesheet, a small script for the navigation state. shipping it should cost nothing but the edit, and it does.',
        'the constraint is useful for a portfolio that has to survive being hosted anywhere — open the folder, open index.html, done.',
      ],
      mini: [
        ['04', 'pages'],
        ['01', 'stylesheet'],
        ['00', 'dependencies'],
      ],
    },
    process: [
      {
        n: '01',
        title: 'audit the first pass',
        text: 'listed everything that was loud: five accent colours, three typefaces, a card nested in a card in a card. the list became the brief for version two.',
      },
      {
        n: '02',
        title: 'one column of argument',
        text: 'each page answers one question in order. sections turned into sentences with headings, and the heading sizes became the only hierarchy the page needs.',
      },
      {
        n: '03',
        title: 'the grid first',
        text: 'a twelve column grid with two breakpoints, drawn before any page was written. nothing is allowed to sit outside it, which is why the four pages line up without a component library.',
      },
      {
        n: '04',
        title: 'a diet for colour',
        text: 'near-black, off-white, and one accent that only appears on links and focus. every pair was checked for contrast before it was used anywhere.',
      },
      {
        n: '05',
        title: 'type does the hierarchy',
        text: 'one family, four sizes, stepped roughly 1.4× apart. once those four sizes were fixed, layout decisions stopped being taste and became arithmetic.',
      },
      {
        n: '06',
        title: 'ship it as files',
        text: 'no bundler, no framework, no build step. checked at 1440, 1024 and 390, then committed: what runs locally is exactly what the browser downloads.',
      },
    ],
    features: [
      {
        n: '01',
        title: 'four pages, one system',
        text: 'home, work, about and contact share a single stylesheet and a grid, so a change to a heading size lands everywhere at once.',
      },
      {
        n: '02',
        title: 'no build step',
        text: 'open the folder and the site runs. nothing to install, nothing to compile, nothing to keep alive in five months.',
      },
      {
        n: '03',
        title: 'two breakpoints',
        text: 'a wide layout and a narrow one, with a mid step for tablets. fewer states means fewer places for the design to fall apart.',
      },
      {
        n: '04',
        title: 'one accent colour',
        text: 'links and focus states are the only place colour appears, which makes the page quiet enough for the work to be the loud part.',
      },
      {
        n: '05',
        title: 'visible focus',
        text: 'every interactive element has a focus state that survives the colour diet — keyboard paths were tested with the mouse unplugged.',
      },
      {
        n: '06',
        title: 'readable at 390',
        text: 'type sizes and gutters were set from the narrow end first, so the phone layout is the intended layout rather than the leftovers.',
      },
    ],
    demo: {
      kind: 'links',
      rows: [
        {
          label: 'repository',
          value: 'github.com/Rezkyy-prg/agency-website-v2',
          href: 'https://github.com/Rezkyy-prg/agency-website-v2',
          note: 'the four pages, the stylesheet and the small nav script',
          external: true,
        },
        {
          label: 'run it locally',
          value: 'no install required',
          href: 'https://github.com/Rezkyy-prg/agency-website-v2',
          note: 'clone, then open index.html in a browser',
          external: true,
        },
      ],
      howto: [
        'open the repository and read the file list — four pages, one stylesheet',
        'download it and open index.html, or use any static host',
        'resize the window past 768px to see the narrow layout take over',
      ],
      note: 'there is no live deployment attached to this one: it exists as files, and it is meant to stay that way.',
    },
  },
  {
    slug: 'personal-portfolio',
    projectId: 'personal-portfolio',
    kicker: 'project 03 — personal site',
    title: ['personal', 'portfolio'],
    lede: 'a personal portfolio built to show projects, achievements and the development journey through an interactive, editorial-inspired interface. written by hand, three files, no framework.',
    primary: {
      label: 'open the repository',
      href: 'https://github.com/Rezkyy-prg/Portfolio',
      external: true,
    },
    facts: [
      ['year', '2026'],
      ['role', 'frontend development'],
      ['stack', 'html · css · javascript'],
      ['shape', 'single page, sections'],
      ['type', 'one mono family'],
      ['status', 'public on github'],
    ],
    background: {
      lead: 'before this there was a list of links and a PDF. neither said anything about how the work was made, and both looked like everyone else’s.',
      prose: [
        'the goal was one page that could hold three things at once: the projects, the records behind them, and a voice that sounds like a person rather than a template.',
        'it also had to load on a school laptop over a slow connection. that ruled out a framework and most of the usual portfolio furniture before the first line was written.',
        'this site is the ancestor of the one you are reading now: the same instincts about type, sections and restraint, with fewer rules and more experiments.',
      ],
      mini: [
        ['01', 'page'],
        ['03', 'sections'],
        ['00', 'frameworks'],
      ],
    },
    process: [
      {
        n: '01',
        title: 'content before layout',
        text: 'wrote the copy first — who i am, what the three projects are, what each one does — then designed around the length of those paragraphs instead of filling boxes afterwards.',
      },
      {
        n: '02',
        title: 'one page, four stops',
        text: 'sections as stops, navigation as a hairline that fills as you read. no separate pages to keep in sync, no router, no scroll library.',
      },
      {
        n: '03',
        title: 'a type scale, not a mood board',
        text: 'one monospace family and five sizes, chosen so the longest line still fits the narrowest screen. testing the scale first made the rest of the layout obvious.',
      },
      {
        n: '04',
        title: 'a budget for motion',
        text: 'reveals on scroll, hover fills, one counter. nothing animates while you are reading, and everything animated also has a state with motion switched off.',
      },
      {
        n: '05',
        title: 'the accessibility pass',
        text: 'labels on every control, contrast checked on the greys, alt text written as descriptions rather than filenames, and the whole page walked with the keyboard only.',
      },
      {
        n: '06',
        title: 'the last ten percent',
        text: 'empty states, hover copy, a real 404, a favicon, and a final weigh-in: the whole thing stays under a few hundred kilobytes with images.',
      },
    ],
    features: [
      {
        n: '01',
        title: 'sections as stops',
        text: 'one page with anchors, so a visitor can read top to bottom or jump straight to work without a loading state in between.',
      },
      {
        n: '02',
        title: 'project cards that say something',
        text: 'each card carries the role, the year and the stack, so the grid reads like an index rather than a gallery of screenshots.',
      },
      {
        n: '03',
        title: 'type-led hierarchy',
        text: 'size and space carry the structure. there is no card shadow, no gradient, nothing borrowed from a component library.',
      },
      {
        n: '04',
        title: 'motion with an off switch',
        text: 'reveals and hover states respect prefers-reduced-motion, and the page is complete when nothing animates at all.',
      },
      {
        n: '05',
        title: 'keyboard paths',
        text: 'focus states on every link and control, a skip link, and a sensible tab order from the header down to the contact button.',
      },
      {
        n: '06',
        title: 'light enough for a school laptop',
        text: 'three files, no framework, images compressed to webp before they were committed.',
      },
    ],
    demo: {
      kind: 'links',
      rows: [
        {
          label: 'repository',
          value: 'github.com/Rezkyy-prg/Portfolio',
          href: 'https://github.com/Rezkyy-prg/Portfolio',
          note: 'html, css and javascript, written by hand',
          external: true,
        },
        {
          label: 'successor',
          value: 'this site',
          href: '/works/this-site',
          note: 'the rebuilt version you are reading now',
        },
      ],
      howto: [
        'open the repository to read the markup and the stylesheet',
        'clone it and open the html file — there is nothing to install',
        'compare it with this site to see what two more years of constraints did',
      ],
      note: 'the older version is kept public on purpose: the difference between it and this site is the most useful thing in either repository.',
    },
  },
  {
    slug: 'this-site',
    projectId: 'portfolio',
    kicker: 'project 04 — this site',
    title: ['this site', 'underneath'],
    lede: 'the portfolio you are inside: monochrome, square, slightly too honest about itself. one continuous page, drawers that push the room aside, and a guestbook that waits for approval.',
    primary: { label: 'start at the top', href: '/#about' },
    facts: [
      ['year', '2026'],
      ['role', 'design + build'],
      ['stack', 'next.js · gsap · locomotive'],
      ['data', 'sqlite + drizzle'],
      ['shape', '1 page / 4 systems'],
      ['status', 'live'],
    ],
    background: {
      lead: 'the previous portfolio was a page. this one is a room you can move around in, and it is built to say so without decoration.',
      prose: [
        'four rules were set before anything was drawn: monochrome only, no rounded corners, every word lowercase, and exactly one scroll engine. whenever a decision was unclear, the rules answered it.',
        'the layout uses a pushed-aside shell instead of modal overlays. opening my works actually moves the page you are standing on, which is slower and more memorable than a panel floating on top.',
        'everything that could be real data is real: the github card fetches a profile with a cached fallback, the guestbook lives in sqlite through drizzle, and entries appear only after i approve them.',
      ],
      mini: [
        ['01', 'scroll engine'],
        ['04', 'systems'],
        ['156', 'kB first load'],
      ],
    },
    process: [
      {
        n: '01',
        title: 'the rules first',
        text: 'monochrome, square, lowercase, one scroll engine. gsap reads scroll but never owns it, because two engines fighting is the usual reason a site like this feels wrong.',
      },
      {
        n: '02',
        title: 'layout as a room',
        text: 'drawers translate the whole shell with a css variable instead of covering it. the page slides, the scroll locks, and closing it puts you back exactly where you were.',
      },
      {
        n: '03',
        title: 'data instead of mockups',
        text: 'github profile with a cached fallback, guestbook in sqlite through drizzle, admin approval behind a token, seeds left empty so the wall is honest.',
      },
      {
        n: '04',
        title: 'a motion budget',
        text: 'reveals run on IntersectionObserver, so nothing stays hidden if the scroll engine fails. every effect has an end frame for prefers-reduced-motion.',
      },
      {
        n: '05',
        title: 'the small things',
        text: 'hero type that fits itself to the viewport, a 9:16 portrait a visitor can drag, a certificate wall with arrow keys, a dino that only exists for people who scroll too far.',
      },
      {
        n: '06',
        title: 'measure, then ship',
        text: 'build, lint and three screenshot gates per change: no console errors, no 404s, no horizontal overflow at 390 or 1440. the site is not done, it is measured.',
      },
    ],
    features: [
      {
        n: '01',
        title: 'one scroll engine',
        text: 'locomotive owns the scroll and gsap subscribes to frames. reveals do not depend on either, which is why the page still reads with javascript half broken.',
      },
      {
        n: '02',
        title: 'pushed drawers',
        text: 'my works and more about me move the shell, not cover it. the layout variable animates, the scroll pauses, and the page returns to its exact position.',
      },
      {
        n: '03',
        title: 'a real guestbook',
        text: 'entries are written to sqlite with a honeypot and a per-ip limit, then published from an admin screen. nothing appears before it is read.',
      },
      {
        n: '04',
        title: 'records and cases',
        text: 'six certificates with their scans, and a case study per project — this page is one of four.',
      },
      {
        n: '05',
        title: 'easter eggs, quietly',
        text: 'a headline that scrambles, a konami code that inverts the site, and a playable dino at the very bottom. none of them interrupt anything.',
      },
      {
        n: '06',
        title: 'honest limits',
        text: 'no fake testimonials, no invented metrics, and placeholder notes left visible where the work is genuinely unfinished.',
      },
    ],
    demo: {
      kind: 'links',
      rows: [
        {
          label: 'source',
          value: 'github.com/Rezkyy-prg/Portfolio',
          href: 'https://github.com/Rezkyy-prg/Portfolio',
          external: true,
          note: 'the whole site — markup, styles and data included',
        },
        {
          label: 'certificates',
          value: 'the paper trail',
          href: '/certificates',
          note: 'six records, each with the scan and what it covered',
        },
        {
          label: 'guestbook',
          value: 'write something',
          href: '/#words',
          note: 'moderated by hand, published after approval',
        },
      ],
      howto: [
        'scroll once from the top to see the whole page as one continuous room',
        'open my works from the hero and watch the shell move instead of a modal appear',
        'then try the certificate wall with the arrow keys, and the dino at the very bottom',
      ],
      note: 'the case studies you are reading are part of the same build: four projects, one template, no separate design system for long copy.',
    },
  },
];

export function getCase(slug: string): CaseStudy | undefined {
  return cases.find((c) => c.slug === slug);
}

export function caseForProject(projectId: string): CaseStudy | undefined {
  return cases.find((c) => c.projectId === projectId);
}

export const caseImages: Record<string, string> = Object.fromEntries(
  cases.map((c) => [c.slug, projects.find((p) => p.id === c.projectId)?.image ?? '/img/thissite.png']),
);

/** one case study in the active language, falling back to english field by field */
export function getCaseFor(slug: string, lang: 'en' | 'id'): CaseStudy | undefined {
  const base = getCase(slug);
  if (!base) return undefined;
  const patch = lang === 'id' ? casesId[slug] : undefined;
  if (!patch) return base;
  return { ...base, ...patch, primary: { ...base.primary, ...patch.primary } };
}

export function casesFor(lang: 'en' | 'id'): CaseStudy[] {
  return cases.map((c) => getCaseFor(c.slug, lang) ?? c);
}

