import gawazy1600 from './assets/img/gawazy.jpg';
import gawazy1200 from './assets/img/gawazy-1200.jpg';
import gawazy800 from './assets/img/gawazy-800.jpg';
import specialMakers1600 from './assets/img/specialmakers.jpg';
import specialMakers1200 from './assets/img/specialmakers-1200.jpg';
import specialMakers800 from './assets/img/specialmakers-800.jpg';
import phoneSpecialMakers from './assets/phone/special-makers.jpg';
import phoneGawazy from './assets/phone/gawazy.jpg';
import phoneIwgt from './assets/phone/iwgt.jpg';
import phoneNorica from './assets/phone/norica.jpg';
import phoneTqf from './assets/phone/the-quality-food.jpg';
import phoneEasySwimming from './assets/phone/easy-swimming.jpg';
import phoneForza from './assets/phone/forza.jpg';
import phoneLemonByte from './assets/phone/lemon-byte.jpg';
import phonePalaStore from './assets/phone/pala-store.jpg';
import phoneWither from './assets/phone/wither.jpg';
import phoneLareen from './assets/phone/lareen.jpg';
import phoneUnisteel from './assets/phone/unisteel.jpg';
import phoneRestaurant from './assets/phone/restaurant.jpg';
import desktopPacklo from './assets/img/packlo.jpg';
import desktopAgenciy from './assets/img/agenciy.jpg';
import tallNorica from './assets/phone-tall/norica.jpg';
import tallIwgt from './assets/phone-tall/iwgt.jpg';
import tallEasySwimming from './assets/phone-tall/easy-swimming.jpg';
import tallForza from './assets/phone-tall/forza.jpg';
import tallTqf from './assets/phone-tall/the-quality-food.jpg';
import tallLemonByte from './assets/phone-tall/lemon-byte.jpg';
import tallSpecialMakers from './assets/phone-tall/special-makers.jpg';
import tallGawazy from './assets/phone-tall/gawazy.jpg';
import phonePerleHero from './assets/phone/perle-hero.jpg';
import phoneElMaqraa from './assets/phone/el-maqraa.jpg';
import phoneHelpCenter from './assets/phone/help-center.jpg';
import deskNorica from './assets/img/desk-norica.jpg';
import deskIwgt from './assets/img/desk-iwgt.jpg';
import deskEasySwimming from './assets/img/desk-easy-swimming.jpg';
import deskForza from './assets/img/desk-forza.jpg';
import deskTqf from './assets/img/desk-the-quality-food.jpg';
import deskLemonByte from './assets/img/desk-lemon-byte.jpg';


/**
 * Content and structure follow the old site (hammad-alaa.vercel.app): same
 * sections in the same order, the same project list, wording and links, the
 * same about text, contact details and footer. Only the design and motion differ.
 */

export type ProjectImage = {
  src: string;
  srcSet: string;
  sizes: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  id: string;
  index: string;
  type: string;
  name: string;
  line: string;
  tags: string[];
  href: string | null;
  repo?: string;
  status?: string;
  image?: ProjectImage;
  /** real capture of the live site at 390px width */
  phone?: string;
  /** full-page capture of the live site at 390px, scrolled inside the phone mockup */
  phoneTall?: string;
  /** one short line for the reel caption: the line above, trimmed */
  reelLine?: string;
};

import logoSpecialMakers from './assets/logos/special-makers.png';
import logoQualityFood from './assets/logos/the-quality-food.png';
import logoIwgt from './assets/logos/iwgt.svg';
import logoNorica from './assets/logos/norica.png';
import logoEasySwim from './assets/logos/easy-swim.png';
import logoForza from './assets/logos/forza.png';
import logoLemonByte from './assets/logos/lemon-byte.png';

const shotSizes =
  '(max-width: 720px) calc(100vw - 40px), (max-width: 1024px) calc(100vw - 64px), 54vw';

// Thumbnails in the project rows: a real capture of the live site at 1440px.
const rowShotSizes = '(max-width: 720px) calc(100vw - 40px), 190px';

const deskShot = (src: string, alt: string): ProjectImage => ({
  src,
  srcSet: src,
  sizes: rowShotSizes,
  alt,
  width: 1000,
  height: 625,
});

export const projects: Project[] = [
  {
    id: 'norica',
    reelLine: 'Import and export platform for fresh produce.',
    phone: phoneNorica,
    phoneTall: tallNorica,
    index: '01',
    type: 'Client work',
    name: 'NoricaFood',
    line: 'Import & export platform for fresh fruits with a modern UI.',
    tags: ['Html', 'Bootstrap', 'CSS', 'js', 'Responsive UI'],
    href: 'https://noricafood.com/',
    image: deskShot(deskNorica, 'NoricaFood homepage: fresh produce hero with the shop navigation'),
    repo: 'https://github.com/hammadalla/Norica',
  },
  {
    id: 'iwgt',
    reelLine: 'Trading desk for USDT and USDC, in six languages.',
    phone: phoneIwgt,
    phoneTall: tallIwgt,
    index: '02',
    type: 'Client work',
    name: 'IWGT',
    line: 'Front-end build for IWGT, a Dubai-based site for USDT and USDC trading. The current site includes a quote panel, pricing, settlement and cash-delivery pages, in six languages.',
    tags: ['Html', 'Bootstrap', 'CSS', 'js', 'Responsive UI'],
    href: 'https://iwgt.ae/',
    image: deskShot(deskIwgt, 'IWGT homepage: dark hero with the trading headline and the quote panel'),
  },
  {
    id: 'easy-swimming',
    reelLine: 'Responsive site for a swim academy, built with React.',
    phone: phoneEasySwimming,
    phoneTall: tallEasySwimming,
    index: '03',
    type: 'Client work',
    name: 'Easy Swimming',
    line: 'A modern, responsive website for a swimming academy, built with React and Vite.',
    tags: ['React', 'Vite', 'CSS', 'Responsive UI', 'Animations'],
    href: 'https://easyswimuae.com/',
    image: deskShot(deskEasySwimming, 'Easy Swim Academy homepage: underwater hero with the welcome headline'),
    repo: 'https://github.com/hammadalla/Easy-Swimming-Academy',
  },
  {
    id: 'forza',
    reelLine: 'Landing site for a football academy, built with React.',
    phone: phoneForza,
    phoneTall: tallForza,
    index: '04',
    type: 'Client work',
    name: 'FORZA FOOTBALL CLUB',
    line: 'Forza Football Academy is a responsive landing website built with React and Vite.',
    tags: ['React', 'Vite', 'CSS', 'Responsive UI', 'Animations'],
    href: 'https://forzafcuae.com/',
    image: deskShot(deskForza, 'Forza Football Club homepage: floodlit pitch with the club crest and headline'),
    repo: 'https://github.com/hammadalla/Froza-Football-Academy',
  },
  {
    id: 'the-quality-food',
    reelLine: 'Food processing company site, German machinery and recipes.',
    phone: phoneTqf,
    phoneTall: tallTqf,
    index: '05',
    type: 'Client work',
    name: 'The Quality Food',
    line: 'The Quality Food Company stands as one of the largest and most trusted names in processing, operating with state-of-the-art German machinery and authentic German recipes.',
    tags: ['Html', 'Bootstrap', 'CSS', 'js', 'Responsive UI'],
    href: 'https://www.thequalityfood.com/',
    image: deskShot(deskTqf, 'The Quality Food homepage: family sharing a table under the brand headline'),
    repo: 'https://github.com/hammadalla/Best-Beef',
  },
  {
    id: 'special-makers',
    phone: phoneSpecialMakers,
    phoneTall: tallSpecialMakers,
    index: '06',
    type: 'Client work',
    name: 'Special Makers',
    line: 'Developed the frontend for Special Makers, a Dubai-based luxury interior design and fit-out company.',
    tags: ['Html', 'Bootstrap', 'CSS', 'js', 'Responsive UI'],
    href: 'https://specialmakers.ae/',
    image: {
      src: specialMakers1600,
      srcSet: `${specialMakers800} 800w, ${specialMakers1200} 1200w, ${specialMakers1600} 1600w`,
      sizes: shotSizes,
      alt: 'Special Makers homepage: arched interiors under a serif headline',
      width: 1600,
      height: 1000,
    },
  },
  {
    id: 'lemon-byte',
    reelLine: 'Site for a digital marketing agency.',
    phone: phoneLemonByte,
    phoneTall: tallLemonByte,
    index: '07',
    type: 'Client work',
    name: 'Lemon Byte',
    line: 'Lemon Byte is a dynamic digital marketing agency founded in 2018, specializing in transforming businesses through innovative marketing strategies and creative excellence.',
    tags: ['Html', 'Bootstrap', 'CSS', 'js', 'Responsive UI'],
    href: 'https://lemon-byte.vercel.app/',
    image: deskShot(deskLemonByte, 'Lemon Byte homepage: team meeting behind the marketing headline'),
  },
  {
    id: 'gawazy',
    phone: phoneGawazy,
    phoneTall: tallGawazy,
    index: '08',
    type: 'Product work',
    name: 'Gawazy',
    line: 'Front-end for the Gawazy wedding planning platform, built with React.js.',
    tags: ['React', 'JavaScript', 'REST APIs', 'Responsive UI'],
    href: 'https://mount-wolf.com/apps/gawazy/',
    image: {
      src: gawazy1600,
      srcSet: `${gawazy800} 800w, ${gawazy1200} 1200w, ${gawazy1600} 1600w`,
      sizes: shotSizes,
      alt: 'Gawazy marketing page: the app name in large type on a dark background',
      width: 1600,
      height: 1000,
    },
  },
];

/** CV-only practice pieces: not on the old site, so they sit in their own group. */
export const practiceProjects: Project[] = [
  {
    id: 'restaurant-landing',
    index: 'P1',
    type: 'Practice',
    name: 'Restaurant Landing Page',
    line: 'Responsive food landing page using a public API to display meals dynamically.',
    tags: ['HTML', 'CSS', 'JavaScript', 'API'],
    href: null,
    repo: 'https://github.com/hammadalla/resturant',
  },
  {
    id: 'pala-store',
    index: 'P2',
    type: 'Practice',
    name: 'Pala Store',
    line: 'Landing page with external API integration and dynamic product rendering.',
    tags: ['React', 'API'],
    href: null,
    repo: 'https://github.com/hammadalla/pala-store',
  },
  {
    id: 'weather-app',
    index: 'P3',
    type: 'Practice',
    name: 'Weather App',
    line: 'Search any city and view real-time temperature, conditions and humidity in a responsive interface.',
    tags: ['JavaScript', 'API'],
    href: null,
    repo: 'https://github.com/hammadalla/weather-js',
  },
];

/** One item in the phone reel. */
export type ReelEntry = {
  id: string;
  name: string;
  line: string;
  href: string | null;
  repo?: string;
  /** the live page at 390, shown in a phone */
  phone?: string;
  /** the live page at 1440, shown in a browser window, for the pages whose
   * phone layout breaks */
  desktop?: string;
};

/**
 * His other public work, from his own GitHub. Each capture is the live page at
 * 390, so the reel shows what is actually deployed, and the line says what the
 * page does.
 */
export const githubReels: ReelEntry[] = [
  {
    id: 'perle-hero',
    name: 'PERLÉ',
    line: 'Interactive dress rail: hover to browse, click to see a piece on.',
    href: 'https://hammadalla.github.io/perle-hero/',
    repo: 'https://github.com/hammadalla/perle-hero',
    phone: phonePerleHero,
  },
  {
    id: 'el-maqraa',
    name: 'Maqraa',
    line: 'Monthly memorisation tracker for a Quran school, in Arabic RTL.',
    href: 'https://elmaqr2a.vercel.app/',
    repo: 'https://github.com/hammadalla/el_maqr2a',
    phone: phoneElMaqraa,
  },
  {
    id: 'help-center',
    name: 'Founderz Help Centre',
    line: 'Support centre with categorised articles, built from a JSON content file.',
    href: 'https://help-center-ecru.vercel.app/',
    repo: 'https://github.com/hammadalla/help-center',
    phone: phoneHelpCenter,
  },
  {
    id: 'pala-store',
    name: 'Pala Store',
    line: 'Store front: hero, category nav and a product grid with prices.',
    href: 'https://hammadalla.github.io/pala-store/',
    repo: 'https://github.com/hammadalla/pala-store',
    phone: phonePalaStore,
  },
  {
    id: 'wither',
    name: 'Wither',
    line: 'Weather page: city search, current conditions and a three-day outlook.',
    href: 'https://hammadalla.github.io/weather-js/',
    repo: 'https://github.com/hammadalla/weather-js',
    phone: phoneWither,
  },
  {
    id: 'packlo',
    name: 'Packlo',
    line: 'Shipping platform front: courier partners, hero and a cost calculator.',
    href: 'https://packlco.vercel.app/',
    repo: 'https://github.com/hammadalla/packlco',
    desktop: desktopPacklo,
  },
  {
    id: 'agenciy',
    name: 'Agenciy',
    line: 'Agency site: split hero, then a numbered list of what the studio does.',
    href: 'https://agenciy.vercel.app/',
    repo: 'https://github.com/hammadalla/agenciy',
    desktop: desktopAgenciy,
  },
  {
    id: 'lareen',
    name: 'Lareen',
    line: 'Perfume shop front: an offers grid with sale badges and a collection block.',
    href: 'https://hammadalla.github.io/Lareen/',
    repo: 'https://github.com/hammadalla/Lareen',
    phone: phoneLareen,
  },
  {
    id: 'unisteel',
    name: 'Unisteel',
    line: 'Construction group: segments, services and project counters.',
    href: 'https://hammadalla.github.io/unisteel/',
    repo: 'https://github.com/hammadalla/unisteel',
    phone: phoneUnisteel,
  },
  {
    id: 'restaurant',
    name: 'Restaurant',
    line: 'Restaurant one-pager: sticky menu, hero and a grid of dishes.',
    href: 'https://hammadalla.github.io/resturant/',
    repo: 'https://github.com/hammadalla/resturant',
    phone: phoneRestaurant,
  },
];

// The two projects with real screenshots lead the section.
// The two projects that lead the responsive section with the full frame set
// (laptop, browser, phone). The rest are shown at phone width in the strip.
export const responsiveLead = ['special-makers', 'gawazy'];

export const featuredProjects = projects.filter((project) => project.image);
export const listedProjects = projects.filter((project) => !project.image);

export const clients: { name: string; href?: string }[] = [
  { name: 'Special Makers', href: 'https://specialmakers.ae/' },
  { name: 'The Quality Food', href: 'https://www.thequalityfood.com/' },
  { name: 'IWGT', href: 'https://iwgt.ae/' },
  { name: 'Norica Food', href: 'https://noricafood.com/' },
  { name: 'Easy Swimming', href: 'https://easyswimuae.com/' },
  { name: 'Forza FC', href: 'https://forzafcuae.com/' },
  { name: 'Lemon Byte', href: 'https://lemon-byte.vercel.app/' },
];

/** The businesses behind the projects: their own logo, and one line on what
 *  each one does, taken from that company's site. `tone` is the plate the mark
 *  needs behind it, because several of them are drawn in white. */
export const companyProfiles: {
  name: string;
  href: string;
  line: string;
  logo: string;
  tone: 'light' | 'dark';
}[] = [
  {
    name: 'Special Makers',
    href: 'https://specialmakers.ae/',
    logo: logoSpecialMakers,
    tone: 'dark',
    line: 'Interior design and fit-out studio: creative design, precise execution, and homes where every detail counts.',
  },
  {
    name: 'The Quality Food',
    href: 'https://www.thequalityfood.com/',
    logo: logoQualityFood,
    tone: 'dark',
    line: 'Food supplier working from farm to fork, behind brands such as Al Tahera, Best Beef, Chicken Best and Food Land.',
  },
  {
    name: 'IWGT',
    href: 'https://iwgt.ae/',
    logo: logoIwgt,
    tone: 'dark',
    line: 'Dubai desk for USDT and USDC trading, settling AED the same business day and USD by SWIFT.',
  },
  {
    name: 'Norica Food',
    href: 'https://noricafood.com/',
    logo: logoNorica,
    tone: 'light',
    line: 'North Africa Company for Food Industries: Egyptian herbs, spices, pulses, fruit and vegetables for export.',
  },
  {
    name: 'Easy Swim',
    href: 'https://easyswimuae.com/',
    logo: logoEasySwim,
    tone: 'light',
    line: 'Swim academy with certified coaches, teaching toddlers through adults to swim.',
  },
  {
    name: 'Forza FC',
    href: 'https://forzafcuae.com/',
    logo: logoForza,
    tone: 'light',
    line: 'Football academy in Abu Dhabi, training players aged 3 to 18.',
  },
  {
    name: 'Lemon Byte',
    href: 'https://lemon-byte.vercel.app/',
    logo: logoLemonByte,
    tone: 'light',
    line: 'Marketing agency: social media campaigns, brand work and data-driven strategy.',
  },
];

// Must match his CV item for item: he gets asked about every entry, and the site
// itself is not built in Next.js.
export const stack = ['React', 'TypeScript', 'Redux', 'SCSS', 'Figma'];

export const hero = {
  kicker: "Hello, I'm",
  name: 'Hammad Alaa',
  role: 'Front-End Developer',
  lede: 'Crafting beautiful, performant, and user-centric digital experiences with modern technologies and creative solutions.',
  primary: 'View Projects',
  secondary: 'Download CV',
  years: { value: '2+ years', text: 'of front-end experience' },
  cv: '/Hammad-Alaa-CV.pdf',
};

export const about = {
  label: 'About me',
  heading: 'Who I Am',
  sub: 'Passionate developer with a love for creating exceptional digital experiences',
  tags: ['Front-End Developer', 'UI/UX', 'Performance'],
  motto: 'Building the future of the web, one pixel at a time',
  paragraphs: [
    'I\u2019m a Front-End Developer with hands-on experience working as a freelancer and as part of in-house teams at two companies. I focus on building clean, visually consistent user interfaces and turning designs into responsive, production-ready web experiences.',
    'My work is mainly UI-driven. I care about layout accuracy, smooth interactions, and making sure every component behaves well across different screen sizes. I enjoy working with React and modern CSS to create interfaces that feel simple, fast, and intuitive.',
    'Having worked with designers and back-end developers, I understand the importance of writing maintainable code and delivering interfaces that are easy to integrate and scale.',
  ],
  stats: [
    { value: '20+', label: 'Projects completed' },
    { value: '10+', label: 'Technologies' },
    { value: '2+', label: 'Years experience' },
  ],
};

export type Job = {
  role: string;
  company: string;
  location: string;
  dates: string;
  summary: string;
  points: string[];
};

/**
 * The old site's experience entries, with the CV's bullets under each summary so
 * nothing the CV says is lost (the CV carries the percentage claims).
 */
export const experience: Job[] = [
  {
    role: 'Front-End React Developer',
    company: 'Mont Wolf Company',
    location: 'New Cairo, Egypt',
    dates: '2025',
    summary:
      'Built responsive UI for the Gawazy project using React.js. Converted Figma designs into pixel-perfect, production-ready interfaces. Developed reusable components and integrated REST APIs. Improved performance and overall user experience.',
    points: [
      'Built the responsive UI of the Gawazy platform using React.js and modern JavaScript (ES6+).',
      'Developed reusable components and integrated dynamic content via REST APIs.',
      'Collaborated with designers to implement clean, pixel-perfect layouts from Figma.',
      'Improved performance and UX through code optimization and state management.',
    ],
  },
  {
    role: 'Web Designer / Front-End Developer',
    company: 'Idea World Web Company',
    location: 'Haram, Egypt',
    dates: '2023 - 2025',
    summary:
      'Developed and optimized responsive websites, improving page load performance and user engagement. Worked on 10+ projects in collaboration with designers and back-end developers. Improved UI performance and maintainability through refactoring and asset optimization.',
    points: [
      'Developed and maintained responsive websites using HTML, CSS, and JavaScript, reducing page load times by up to 30% and increasing user engagement.',
      'Designed and built intuitive user interfaces from scratch, resulting in a 25% increase in user satisfaction scores based on post-launch feedback.',
      'Collaborated with designers and back-end developers on 10+ projects, reducing handoff issues by 40%.',
      'Optimized images and logos in Photoshop, reducing image load times by 15%.',
      'Implemented SEO improvements that increased organic traffic by 20% and conversion rates by 10%.',
      'Participated in code reviews and refactored legacy code, reducing technical debt by 35% over six months.',
    ],
  },
  {
    role: 'Front-End Developer',
    company: 'Al-Hareefa Platform, Digital Egypt Pioneers Initiative',
    location: 'Online',
    dates: '2025',
    summary:
      'Worked as a front-end developer at Al-Hareefa Platform, part of the Digital Egypt Pioneers Initiative under the patronage of the Ministry of Communications and Information Technology.',
    points: ['Worked as a front-end developer within the Digital Egypt Pioneers Initiative.'],
  },
];

export const education = {
  degree: "Bachelor's in Computers and Information",
  school: 'Higher Institute of Culture and Science',
  dates: '2016 – 2020',
};

export const training = [
  { name: 'Front-End React.js Diploma', org: 'Route Academy', dates: 'Dec 2022 – Apr 2023' },
  {
    name: 'Digital Empowerment Clubs Initiative',
    org: 'Ministry of Youth and Sports',
    dates: 'Apr 2022',
  },
  {
    name: 'Web Development Course',
    org: 'Ministry of Communications and Information Technology',
    dates: 'Mar 2022',
  },
];

/** CV technical skills, grouped exactly as the CV groups them. */
export const skills: { group: string; items: string }[] = [
  {
    group: 'Front-end',
    items: 'HTML5, CSS3, JavaScript (ES6+), TypeScript, React.js, Redux, jQuery, Bootstrap 5',
  },
  { group: 'Styling', items: 'SCSS / SASS, LESS, responsive design' },
  { group: 'Design & UI/UX', items: 'Figma, Adobe XD, Adobe Photoshop, web design' },
  { group: 'Tools & workflow', items: 'Git, GitHub, VS Code, REST APIs' },
  { group: 'Other', items: 'SEO fundamentals, digital marketing, Microsoft Office' },
];

export type Tool = { name: string; icon: string };

/**
 * The languages and tools the CV lists, with the mark each one ships in
 * simple-icons (or devicon for the two Adobe products). REST APIs and SEO have
 * no brand mark, so they are listed by name only rather than given a made-up icon.
 */
export const tools: Tool[] = [
  { name: 'HTML5', icon: 'html5' },
  { name: 'CSS3', icon: 'css' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'React', icon: 'react' },
  { name: 'Redux', icon: 'redux' },
  { name: 'Sass', icon: 'sass' },
  { name: 'Bootstrap', icon: 'bootstrap' },
  { name: 'Git', icon: 'git' },
  { name: 'GitHub', icon: 'github' },
  { name: 'Figma', icon: 'figma' },
  { name: 'Adobe XD', icon: 'xd' },
  { name: 'Photoshop', icon: 'photoshop' },
  { name: 'REST APIs', icon: '' },
  { name: 'SEO', icon: '' },
];

export const contact = {
  label: 'Get in touch',
  heading: "Let's Work Together",
  sub: 'Have a project in mind? Let\u2019s discuss how I can help bring your ideas to life.',
  email: 'eng.hammadalaa@gmail.com',
  phone: '+20 1122340835',
  phoneHref: 'tel:+201122340835',
  whatsapp: 'https://wa.me/201122340835',
  socials: [
    { label: 'GitHub', href: 'https://github.com/hammadalla' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hammad-alaa-elden/' },
    { label: 'Facebook', href: 'https://www.facebook.com/hammadalaa.hammad' },
  ],
  connectLabel: 'Connect with me',
  connectSub: 'Prefer email? Send me a message directly.',
  connectCta: 'Send an Email',
};

/** How the work actually runs: design first, then the build. No invented numbers. */
export const process = {
  label: 'Process',
  heading: 'How the work runs',
  steps: [
    {
      index: '01',
      title: 'Design',
      line: 'The layout is settled in Figma first: type, spacing and the states each component needs.',
    },
    {
      index: '02',
      title: 'Build',
      line: 'I turn the design into React and TypeScript components, with reusable pieces rather than one-off pages.',
    },
    {
      index: '03',
      title: 'Integrate',
      line: 'Content and data come in through REST APIs, and the components are wired to the real thing.',
    },
    {
      index: '04',
      title: 'Check',
      line: 'Every breakpoint gets looked at, then performance and accessibility: images, fonts, focus states, keyboard paths.',
    },
    {
      index: '05',
      title: 'Ship',
      line: 'Deployed, then handed over with the code and a short note on how to change things.',
    },
  ],
};

export const responsive = {
  label: 'Responsive',
  heading: 'One build, every screen',
  sub: 'Checked at 1440, 1024, 768 and 390. Every pair below is the same build: the laptop carrying the 1440 capture, the phone beside it carrying the 390 one.',
};

/**
 * Testimonials: real entries only. This array is deliberately empty; the section
 * does not render at all until at least one entry is added, so nothing invented
 * ever reaches the page. Shape:
 *   { quote: '…', name: '…', role: '…', company: '…' }
 */
export type Testimonial = { quote: string; name: string; role: string; company: string };
export const testimonials: Testimonial[] = [];

export const footer = {
  mark: '<HA />',
  made: 'Made with',
  madeBy: 'by Hammad Alaa',
  rights: '© 2026 All rights reserved.',
  links: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
};

export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];
