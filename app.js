(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const two = (n) => String(n).padStart(2, '0');

  /* =========================================================================
     DATA MODEL
     ========================================================================= */
  const PROFILE = {
    name: 'Yogi Karena',
    role: 'Native Android architect & software developer',
    email: 'yogikarena7@gmail.com',
    location: 'Rajkot, Gujarat, India',
    github: 'https://github.com/yogikarena7-maker',
    linkedin: 'https://www.linkedin.com/in/yogi-karena-7b4467430',
  };

  const PROJECTS = [
    {
      slug: 'zenda',
      number: '01',
      eyebrow: 'Flagship Android & AI engineering · 2024–2026',
      title: 'Zenda Remastered',
      subtitle: 'AI smart agenda & email assistant',
      description:
        'A native Android app (Kotlin, Jetpack Compose, Material 3, Room) with a custom "Kinetic Obsidian" design language. Gemini Flash parses natural-language agenda requests with multi-model failover and exponential backoff, while the Inbox Engine triages Gmail and drafts contextual replies across 4 selectable tones. The companion site hosts the verified release APK.',
      url: 'https://zenda-website-phi.vercel.app',
      displayUrl: 'zenda-website-phi.vercel.app',
      repo: 'https://github.com/yogikarena7-maker/Agenda-app',
      tags: ['Kotlin', 'Jetpack Compose', 'Gemini Flash', 'Google OAuth2', 'Room'],
      screens: [
        {
          label: 'Zenda Flow Showcase',
          src: './img/projects/zenda-flow.jpg',
          alt: 'Zenda Android companion page with headline Your day, in flow. and phone mockup',
        },
        {
          label: 'Android Compose 3-Screen Suite',
          src: './img/projects/zenda-remastered.jpg',
          alt: 'Zenda Remastered Android Kotlin and Jetpack Compose three-screen showcase: Inbox AI triage, October 2026 Schedule view, and Gemini Assistant Deep Study Session parser',
        },
      ],
      deepDive: {
        summary: 'Inside the Zenda security & Gemini AI architecture',
        body: 'OAuth2 refresh tokens are hardware-bound using Android Keystore and EncryptedSharedPreferences. Prompts enforce structured JSON output schemas, automatic multi-model failover with exponential backoff on quota limits, and mandatory human-in-the-loop review before any outbound email or schedule mutation.',
      },
    },
    {
      slug: 'meridian',
      number: '02',
      eyebrow: 'Spatial 3D WebGL & shaders · 2026',
      title: 'Meridian.',
      subtitle: 'Spatial design studio & real-time 3D brand worlds',
      description:
        'An interactive spatial design studio experience engineered around real-time 3D WebGL scenes, hand-tuned lighting, and editorial serif typography ("Worlds you can feel."). Structured across Manifesto, Selected Worlds (Aurelia watch configurator, Tidal Atlas, Noctis, Held Light, Kiln), and Capabilities chapters with a strict 60fps performance floor.',
      url: 'https://interactive-site-omega.vercel.app/',
      displayUrl: 'interactive-site-omega.vercel.app',
      tags: ['Next.js', 'Three.js / WebGL', 'Custom Shaders', '60fps Motion', 'Spatial UI'],
      screens: [
        {
          label: '3D WebGL Studio Hero',
          src: './img/projects/meridian-spatial.jpg',
          alt: 'Meridian Spatial Design Studio WebGL hero showing glossy black 3D orb with glowing amber orbital rings and headline Worlds you can feel',
        },
      ],
      deepDive: {
        summary: 'Inside the 60fps WebGL & spatial motion architecture',
        body: 'Combines a persistent reflective 3D sphere and dual angled orbital rings with scroll-driven camera transitions, custom surface lighting, and modular showcases covering WebGL/WebGPU sites, 3D brand identities, and sensor-reactive installations.',
      },
    },
    {
      slug: 'humanizeai',
      number: '03',
      eyebrow: 'AI detection & rewriting workbench · 2026',
      title: 'HumanizeAI',
      subtitle: 'Sentence-level AI detection & natural rewriting',
      description:
        'A full-stack AI writing workbench ("Find what sounds like AI. Rewrite it to sound like you.") guiding users through an interactive 3-step Analyze -> Highlight -> Humanize pipeline. Supports paste, sample injection, and .txt/.docx/.pdf uploads (50–5,000 words), per-sentence red/yellow attribution, tone & edit-depth streaming rewrites, automatic re-scoring, local history, and dark/light themes.',
      url: 'https://humanizer-ai-kohl.vercel.app/',
      displayUrl: 'humanizer-ai-kohl.vercel.app',
      tags: ['Next.js', 'LLM Streaming', '65/35 Hybrid Scoring', 'PDF / DOCX Parse', 'Base UI'],
      screens: [
        {
          label: 'HumanizeAI Dark Mode',
          src: './img/projects/humanize-ai.jpg',
          alt: 'HumanizeAI web interface displaying headline Find what sounds like AI. Rewrite it to sound like you. and the 3-step Analyze, Highlight, Humanize workbench in dark mode',
        },
        {
          label: 'HumanizeAI Light Mode',
          src: './img/projects/humanize-ai-light.jpg',
          alt: 'HumanizeAI web interface in light theme showing the 3-step Analyze, Highlight, Humanize workbench',
        },
      ],
      deepDive: {
        summary: 'Inside the 65/35 hybrid scoring & privacy pipeline',
        body: 'Blends five deterministic code-level statistical signals (35% weight: sentence-length variety, repeated structure, stock AI phrases, formal transitions, and personal voice) with language-model judgment (65% weight) for sentence-level reasons. Submissions remain stateless on the server while history lives solely in browser storage.',
      },
    },
    {
      slug: 'quiverstep',
      number: '04',
      eyebrow: 'Interactive 2D Game · Lovable · 2026',
      title: 'QUIVERSTEP',
      subtitle: 'An arrow platformer — every arrow is a step',
      description:
        'A tactical 2D arrow-platformer where every shot doubles as movement ("Every arrow is a step. Spend them wisely."). Features a multi-stage Campaign, Community Levels, an interactive Level Editor, global Leaderboard, archer handle claiming, and responsive keyboard/mouse aiming with instant arrow recall.',
      url: 'https://arrowbound-platform-quest.lovable.app',
      displayUrl: 'arrowbound-platform-quest.lovable.app',
      tags: ['Lovable', '2D Game Physics', 'Level Editor', 'Community Levels', 'Leaderboard'],
      screens: [
        {
          label: 'Quiverstep Title & Menu',
          src: './img/projects/quiverstep-game.jpg',
          alt: 'QUIVERSTEP An Arrow Platformer game title screen with Play Campaign, Community Levels, Level Editor, and Leaderboard',
        },
      ],
      deepDive: {
        summary: 'Inside the Quiverstep mechanics & community loop',
        body: 'Combines WASD/Space platforming with hold-to-aim projectile physics, Q-key arrow recall, and R-key instant restarts. Players can build custom stages in the Level Editor and publish runs to the live Leaderboard.',
      },
    },
    {
      slug: 'aureus',
      number: '05',
      eyebrow: '3D Studio & WebGL Physics · 2026',
      title: 'AUREUS 3D',
      subtitle: 'Next-gen 3D studio coin flip with metallic finishes',
      description:
        'A studio-grade 3D coin flip experience upgrading the earlier 3D CSS build with real-time metallic shaders across three selectable finishes: Sovereign Gold, Celestial Platinum, and Rose. Includes Free Flip, Call Heads, and Call Tails modes, streak multipliers, points tracking, and Spacebar physics triggers.',
      url: 'https://flip-coin3dgame.vercel.app',
      displayUrl: 'flip-coin3dgame.vercel.app',
      tags: ['Three.js / 3D', 'Gold / Plat / Rose', 'Call Modes', 'Streak Scoring', 'Web Audio'],
      screens: [
        {
          label: 'Sovereign Gold Finish',
          src: './img/projects/aureus-gold.jpg',
          alt: 'AUREUS 3D Studio Coin Flip in Sovereign Gold finish showing Heads and Tails counters and Points 1,275',
        },
        {
          label: 'Celestial Platinum Finish',
          src: './img/projects/aureus-plat.jpg',
          alt: 'AUREUS 3D Studio Coin Flip in Platinum finish landed on Tails',
        },
        {
          label: 'Rose Finish',
          src: './img/projects/aureus-rose.jpg',
          alt: 'AUREUS 3D Studio Coin Flip in Rose finish landed on Tails',
        },
      ],
      deepDive: {
        summary: 'Inside the 3D metallic finishes & call-streak engine',
        body: 'Switches dynamically between Gold, Platinum, and Rose material presets while preserving flip history pills, Heads/Tails percentage bars, best-streak multipliers, and tactile Spacebar controls.',
      },
    },
    {
      slug: 'univibe',
      number: '06',
      eyebrow: 'Backend & relational architecture · 2024',
      title: 'UniVibe',
      subtitle: 'College event management system',
      description:
        'A PHP/MySQL portal that eliminated manual paper registrations for campus events, with session-based authentication and instant attendance exports. Built over an 8-table normalized schema with strict prepared statements for SQL injection prevention. Cut attendance tracking from 10 minutes to under 1 minute across 100+ verified test registrations.',
      url: 'https://github.com/yogikarena7-maker/univibe',
      displayUrl: 'github.com/yogikarena7-maker/univibe',
      repo: 'https://github.com/yogikarena7-maker/univibe',
      tags: ['PHP', 'MySQL', '8-table schema', 'Prepared statements', 'Sessions'],
      screens: [
        {
          label: 'Campus Event Hub',
          src: './img/projects/univibe-campus.jpg',
          alt: 'Campus Events home page titled Smart Campus Event Hub with event stats and a digital pass preview',
        },
      ],
      deepDive: {
        summary: 'Inside the 8-table normalized schema & SQL defense',
        body: 'Models events, student profiles, passes, categories, registrations, and administrative sessions with foreign-key constraints, parameterized prepared statements across every query path, and instant CSV attendance reporting.',
      },
    },
    {
      slug: 'nimbus',
      number: '07',
      eyebrow: 'Full-Stack Weather & Geolocation · 2026',
      title: 'Nimbus.',
      subtitle: 'Atmospheric real-time weather & hourly forecast',
      description:
        'A sleek Next.js weather experience powered by Open-Meteo geocoding and live weather APIs. Features automatic geolocation, instant city search, °C/°F unit switching, hourly forecast strip, and a dynamic solar/sky backdrop that adapts to local conditions.',
      url: 'https://src-r6evmbfkc-yogikarena7-3699.vercel.app/',
      displayUrl: 'src-r6evmbfkc-yogikarena7-3699.vercel.app',
      tags: ['Next.js', 'Open-Meteo API', 'Geolocation', 'Hourly Forecast', 'Dynamic Sky'],
      screens: [
        {
          label: 'Nimbus Live Forecast',
          src: './img/projects/nimbus-weather.jpg',
          alt: 'Nimbus Weather app displaying 30 degrees Celsius Clear sky, hourly forecast strip, city search, and solar orb backdrop',
        },
      ],
      deepDive: {
        summary: 'Inside the Nimbus API & geolocation pipeline',
        body: 'Routes city lookups and coordinate queries through server-side Next.js API endpoints with SWR caching, rendering local solar time, feels-like metrics, high/low bounds, and 24-hour condition strips.',
      },
    },
  ];

  const DISCIPLINES = [
    {
      id: 'android',
      label: 'Android',
      eyebrow: 'Native Android architecture',
      title: 'Build with native precision.',
      body: 'Native mobile experiences require uncompromising architectural discipline. I build with Kotlin, declarative Jetpack Compose UI, Room persistence with Kotlin Flow, Coroutines for asynchronous work, and Android Keystore for token defense.',
      strengths: [
        'Kotlin',
        'Jetpack Compose',
        'Material 3',
        'Room DAO & Entities',
        'MVVM',
        'Coroutines',
        'Keystore',
        'WorkManager',
      ],
      link: {
        label: 'Inspect Zenda Remastered source',
        href: 'https://github.com/yogikarena7-maker/Agenda-app',
      },
    },
    {
      id: 'ai',
      label: 'AI & APIs',
      eyebrow: 'AI systems & secure APIs',
      title: 'Integrate intelligence safely.',
      body: 'AI integrations must be grounded by robust error boundaries and strict credential handling. From Gemini Flash structured parsing and human-in-the-loop Gmail/Calendar flows to hybrid statistical-LLM writing analysis, every system is engineered for control and reliability.',
      strengths: [
        'Gemini Flash',
        'Gmail API',
        'Google Calendar API',
        'Google OAuth 2.0',
        'EncryptedSharedPreferences',
        'Human-in-the-loop',
        'Streaming LLMs',
      ],
      link: { label: 'View AI project features', href: '#work' },
    },
    {
      id: 'fullstack',
      label: 'Full-Stack',
      eyebrow: 'Backend, 3D web & database integrity',
      title: 'Design for zero-leak reliability.',
      body: 'A resilient frontend is only as solid as the data tier and render loop behind it. I design 8-table normalized relational schemas with prepared statements alongside high-frame-rate WebGL/Next.js interfaces.',
      strengths: [
        'MySQL',
        'PHP & Sessions',
        'Prepared statements',
        'Next.js & React',
        'Three.js / WebGL',
        'Query optimization',
        'Offline caching',
      ],
      link: {
        label: 'Inspect UniVibe schema & SQL',
        href: 'https://github.com/yogikarena7-maker/univibe',
      },
    },
  ];

  const SKILL_GROUPS = {
    languages: ['Kotlin', 'PHP', 'JavaScript (ES6+)', 'SQL', 'TypeScript', 'HTML5 / CSS3', 'Python (basic)'],
    android: ['Jetpack Compose', 'Material 3', 'Room (DAO, Entities, Flow)', 'MVVM Architecture', 'Kotlin Coroutines', 'LiveData', 'AlarmManager', 'WorkManager'],
    ai_security: ['Gemini Flash API', 'Gmail API', 'Google Calendar API', 'Google OAuth 2.0', 'Android Keystore', 'EncryptedSharedPreferences', 'Human-in-the-loop review', 'Prepared Statements'],
    data: ['MySQL (8-table normalized)', 'Room Database', 'Query Optimization', 'Offline-First Caching', 'Session Management'],
    tools: ['Android Studio', 'Gradle (Kotlin DSL)', 'Git & GitHub', 'VS Code', 'XAMPP', 'Vercel & Netlify', 'APK Packaging & Signing'],
  };

  const JOURNEY_COMMITS = [
    { hash: '3f8b2d1', commit: 'chore(ssc): 91.00 percentile, 79%' },
    { hash: '9c1e5a8', commit: 'feat(hsc): 94.99 percentile, 85%' },
    { hash: 'b72d0f3', commit: 'feat(bca): semester 5 complete, CGPA 7.36/10' },
    { hash: 'e4a91c7', commit: 'feat: open to full-time software internships' },
    { hash: 'a05f7e2', commit: 'wip: production impact & scaled architecture' },
  ];

  /* =========================================================================
     1. KINETIC HERO TYPOGRAPHY (Outline+Fill Hover Wipe)
     ========================================================================= */
  const hero = document.getElementById('top');
  const titleEl = hero?.querySelector('.hero-title');
  const kineticLetters = [];

  if (titleEl) {
    for (const wordEl of titleEl.querySelectorAll('.hero-word')) {
      const text = wordEl.dataset.kinetic || '';
      for (const char of text) {
        const ch = document.createElement('span');
        ch.className = char === '.' ? 'ch ch-dot' : 'ch';
        for (const layer of ['ch-o', 'ch-f']) {
          const span = document.createElement('span');
          span.className = layer;
          span.textContent = char;
          ch.append(span);
        }
        wordEl.append(ch);
        kineticLetters.push({ el: ch, rect: null, timer: 0 });
      }
    }

    if (!reduceMotion) {
      kineticLetters.forEach((letter, index) => {
        letter.el.classList.add('is-out');
        window.setTimeout(() => letter.el.classList.remove('is-out'), 250 + index * 70);
      });
    }

    let staleRects = true;
    const markLettersStale = () => {
      staleRects = true;
    };
    new ResizeObserver(markLettersStale).observe(titleEl);
    window.addEventListener('scroll', markLettersStale, { passive: true });
    if (document.fonts) document.fonts.ready.then(markLettersStale);

    const restoreLetter = (letter, delay) => {
      if (letter.timer || !letter.el.classList.contains('is-out')) return;
      letter.timer = window.setTimeout(() => {
        letter.el.classList.remove('is-out');
        letter.timer = 0;
      }, delay);
    };

    let lFrame = 0;
    let lPointer = null;

    const updateKineticTitle = () => {
      lFrame = 0;
      if (!lPointer) return;
      if (staleRects) {
        kineticLetters.forEach((l) => {
          l.rect = l.el.getBoundingClientRect();
        });
        staleRects = false;
      }
      const { x, y } = lPointer;
      for (const letter of kineticLetters) {
        const r = letter.rect;
        if (!r) continue;
        const hit =
          x >= r.left - 4 &&
          x <= r.right + 4 &&
          y >= r.top + r.height * 0.08 &&
          y <= r.bottom - r.height * 0.08;
        if (hit) {
          clearTimeout(letter.timer);
          letter.timer = 0;
          letter.el.classList.add('is-out');
        } else {
          restoreLetter(letter, 420);
        }
      }
    };

    hero.addEventListener('pointermove', (e) => {
      lPointer = { x: e.clientX, y: e.clientY };
      if (!lFrame) lFrame = requestAnimationFrame(updateKineticTitle);
    });
    hero.addEventListener('pointerleave', () => {
      lPointer = null;
      kineticLetters.forEach((l) => restoreLetter(l, 200));
    });
  }

  /* =========================================================================
     2. HERO INTEGRATED BOOK SHELF & TYPEWRITER LETTER
     ========================================================================= */
  const shelf = document.querySelector('.shelf');
  if (shelf) {
    const shelfTrack = shelf.querySelector('.shelf-track');
    const shelfCap = shelf.querySelector('.shelf-cap');
    const capLabel = shelf.querySelector('.cap-label');
    const capTags = shelf.querySelector('.cap-tags');
    const capGo = shelf.querySelector('.cap-go');
    const shelfDots = Array.from(shelf.querySelectorAll('.shelf-dot'));

    const shelfWorks = [
      {
        name: 'Zenda Remastered',
        label: 'The Latest Build',
        tags: ['Kotlin', 'Compose'],
        href: 'https://zenda-website-phi.vercel.app',
      },
      {
        name: 'Meridian Spatial Studio',
        label: '3D WebGL Studio',
        tags: ['Three.js', '60fps'],
        href: 'https://interactive-site-omega.vercel.app/',
      },
      {
        name: 'HumanizeAI',
        label: 'AI Detection & Rewrite',
        tags: ['NLP', 'LLM'],
        href: 'https://humanizer-ai-kohl.vercel.app/',
      },
      {
        name: 'UniVibe',
        label: 'Also by Yogi',
        tags: ['PHP', 'MySQL'],
        href: 'https://github.com/yogikarena7-maker/univibe',
      },
      {
        name: 'Nimbus.',
        label: 'Weather & Forecast',
        tags: ['Next.js', 'Open-Meteo'],
        href: 'https://src-r6evmbfkc-yogikarena7-3699.vercel.app/',
      },
      {
        name: 'QUIVERSTEP',
        label: 'Arrow Platformer Game',
        tags: ['Lovable', '2D Game'],
        href: 'https://arrowbound-platform-quest.lovable.app',
      },
      {
        name: 'AUREUS 3D',
        label: '3D Studio Coin Flip',
        tags: ['Three.js', 'Shaders'],
        href: 'https://flip-coin3dgame.vercel.app',
      },
    ];

    let workIndex = 0;
    let shelfHeld = false;
    let shelfSwapTimer = 0;

    function showWork(index) {
      workIndex = ((index % shelfWorks.length) + shelfWorks.length) % shelfWorks.length;
      const work = shelfWorks[workIndex];
      shelfTrack.style.setProperty('--i', workIndex);

      shelfDots.forEach((dot, idx) => {
        dot.classList.toggle('is-active', idx === workIndex);
      });

      shelfCap.classList.add('is-swapping');
      window.clearTimeout(shelfSwapTimer);
      shelfSwapTimer = window.setTimeout(() => {
        capLabel.textContent = work.label;
        capTags.replaceChildren();
        work.tags.forEach((tag, i) => {
          if (i) {
            const slash = document.createElement('i');
            slash.setAttribute('aria-hidden', 'true');
            slash.textContent = '/';
            capTags.append(' ', slash, ' ');
          }
          capTags.append(tag);
        });
        capGo.href = work.href;
        capGo.setAttribute('aria-label', `Open ${work.name}`);
        shelfCap.classList.remove('is-swapping');
      }, 250);
    }

    shelfDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        showWork(Number(dot.dataset.shelfIndex || 0));
      });
    });

    shelf.addEventListener('pointerenter', () => {
      shelfHeld = true;
    });
    shelf.addEventListener('pointerleave', () => {
      shelfHeld = false;
    });
    shelf.addEventListener('focusin', () => {
      shelfHeld = true;
    });
    shelf.addEventListener('focusout', () => {
      shelfHeld = false;
    });

    if (!reduceMotion) {
      setInterval(() => {
        if (!shelfHeld && !document.hidden) showWork(workIndex + 1);
      }, 3600);
    }
  }

  const card = document.querySelector('.letter-card');
  if (card) {
    const typed = card.querySelector('.typed');
    const foot = card.querySelector('.letter-foot');
    const notes = [
      'I will architect the data flow before I draw the first screen.',
      'I will keep every token in the Keystore and every query prepared.',
      'I will ship verified, runnable builds, not promises.',
      'I will say yes to the internship and deliver on day one.',
    ];

    async function writeLetters() {
      let index = 0;
      for (;;) {
        const text = `Dear tomorrow,\n${notes[index]}`;
        foot.textContent = `Letter ${two(index + 1)} / ${two(notes.length)}`;
        typed.textContent = '';
        await wait(450);
        for (const char of text) {
          typed.textContent += char;
          await wait(char === '\n' ? 280 : 28 + Math.random() * 50);
        }
        await wait(800);
        card.classList.add('is-ready');
        await wait(850);
        card.classList.add('is-sealed');
        await wait(850);
        card.classList.add('is-leaving');
        await wait(700);
        index = (index + 1) % notes.length;
        typed.textContent = '';
        card.classList.add('is-reset');
        card.classList.remove('is-leaving', 'is-sealed', 'is-ready');
        void card.offsetWidth;
        card.classList.remove('is-reset');
      }
    }

    if (reduceMotion) card.classList.add('is-ready');
    else writeLetters();
  }

  /* =========================================================================
     3. GLOBAL CUSTOM CURSOR + REAL PORTRAIT DUOTONE / X-RAY LENS
     ========================================================================= */
  const cursor = document.getElementById('custom-cursor');
  const cursorText = document.getElementById('cursor-text');

  if (finePointer && cursor) {
    document.documentElement.classList.add('has-cursor');
    let cursorFrame = 0;
    let cursorEvent = null;

    const updateCursor = () => {
      cursorFrame = 0;
      if (!cursorEvent) return;
      const { clientX, clientY, target } = cursorEvent;
      cursor.style.translate = `${clientX}px ${clientY}px`;

      const badgeTarget = target.closest && target.closest('[data-cursor-badge]');
      const inputTarget = target.closest && target.closest('input, textarea');
      const linkTarget =
        target.closest &&
        target.closest('a, button, summary, [role="tab"], .inspect-trigger');

      cursor.classList.toggle('is-input', Boolean(inputTarget));
      cursor.classList.toggle('is-badge', Boolean(badgeTarget && !inputTarget));
      cursor.classList.toggle(
        'is-link',
        Boolean(linkTarget && !badgeTarget && !inputTarget),
      );
      if (badgeTarget) {
        cursorText.textContent = badgeTarget.getAttribute('data-cursor-badge') || '';
      }
    };

    document.addEventListener(
      'pointermove',
      (event) => {
        cursorEvent = {
          clientX: event.clientX,
          clientY: event.clientY,
          target: event.target,
        };
        document.documentElement.classList.add('cursor-active');
        if (!cursorFrame) cursorFrame = requestAnimationFrame(updateCursor);
      },
      { passive: true },
    );

    document.addEventListener('pointerleave', () => {
      document.documentElement.classList.remove('cursor-active');
    });
  } else if (cursor) {
    cursor.remove();
  }

  /* Real Cutout Portrait Duotone + X-Ray Lens in About Section */
  const portraitFrame = document.getElementById('portrait-lens-frame');
  const portraitLens = document.getElementById('portrait-lens');

  if (portraitFrame && portraitLens) {
    let pFrame = 0;
    let pEvent = null;

    const updateLens = () => {
      pFrame = 0;
      if (!pEvent) return;
      const rect = portraitFrame.getBoundingClientRect();
      portraitLens.style.setProperty('--lx', `${pEvent.clientX - rect.left}px`);
      portraitLens.style.setProperty('--ly', `${pEvent.clientY - rect.top}px`);
    };

    portraitFrame.addEventListener('pointermove', (event) => {
      pEvent = event;
      portraitFrame.classList.add('is-lens-live');
      if (!pFrame) pFrame = requestAnimationFrame(updateLens);
    });

    portraitFrame.addEventListener('pointerleave', () => {
      pEvent = null;
      portraitFrame.classList.remove('is-lens-live');
    });
  }

  /* =========================================================================
     4. SCROLL PROGRESS, NAV SCROLLSPY & MOBILE MENU
     ========================================================================= */
  const progressBar = document.getElementById('scroll-progress-bar');
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[data-nav]'));
  const sections = ['work', 'about', 'journey', 'skills', 'terminal', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  let scrollFrame = 0;
  function updateScrollUI() {
    scrollFrame = 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
    if (progressBar) progressBar.style.transform = `scaleX(${progress})`;

    const anchorY = window.innerHeight * 0.38;
    let activeId = '';
    for (const section of sections) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= anchorY) activeId = section.id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.nav === activeId);
    });
  }

  const scheduleScrollUI = () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollUI);
  };
  updateScrollUI();
  window.addEventListener('scroll', scheduleScrollUI, { passive: true });
  window.addEventListener('resize', scheduleScrollUI, { passive: true });

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const next = mobileMenu.hidden;
      mobileMenu.hidden = !next;
      navToggle.setAttribute('aria-expanded', String(next));
      navToggle.setAttribute('aria-label', next ? 'Close menu' : 'Open menu');
    });
    mobileMenu.querySelectorAll('a').forEach((anchor) => {
      anchor.addEventListener('click', () => {
        mobileMenu.hidden = true;
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  /* =========================================================================
     5. REVEAL OBSERVER & STATS COUNT-UP
     ========================================================================= */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  revealEls.forEach((el) => {
    const delay = el.getAttribute('data-reveal-delay');
    if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`);
  });

  if (reduceMotion) {
    revealEls.forEach((el) => el.setAttribute('data-visible', 'true'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute('data-visible', 'true');
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -2% 0px' },
    );

    const revealVisibleNow = () => {
      const limit = window.innerHeight * 0.98;
      revealEls.forEach((el) => {
        if (el.getAttribute('data-visible') === 'true') return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= limit) {
          el.setAttribute('data-visible', 'true');
          revealObserver.unobserve(el);
        }
      });
    };

    revealEls.forEach((el) => revealObserver.observe(el));
    window.addEventListener('hashchange', () => window.setTimeout(revealVisibleNow, 80));
    window.setTimeout(revealVisibleNow, 120);
  }

  const countUps = Array.from(document.querySelectorAll('[data-countup]'));
  if (!reduceMotion && countUps.length) {
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          countObserver.unobserve(el);
          const target = Number(el.dataset.countup || 0);
          const decimals = Number(el.dataset.decimals || 0);
          const duration = 1500;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 4);
            el.textContent = (target * eased).toFixed(decimals);
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.6 },
    );
    countUps.forEach((el) => countObserver.observe(el));
  }

  /* =========================================================================
     6. HARDWARE 3D TILT + SPECULAR GLARE
     ========================================================================= */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('.tilt').forEach((tiltEl) => {
      const max = Number(tiltEl.dataset.tiltMax || 8);
      let frame = 0;

      tiltEl.addEventListener('pointermove', (event) => {
        if (event.pointerType !== 'mouse') return;
        const rect = tiltEl.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          tiltEl.style.setProperty('--tilt-x', `${(0.5 - y) * max}deg`);
          tiltEl.style.setProperty('--tilt-y', `${(x - 0.5) * max}deg`);
          tiltEl.style.setProperty('--glare-x', `${x * 100}%`);
          tiltEl.style.setProperty('--glare-y', `${y * 100}%`);
        });
      });

      tiltEl.addEventListener('pointerleave', () => {
        cancelAnimationFrame(frame);
        tiltEl.style.setProperty('--tilt-x', '0deg');
        tiltEl.style.setProperty('--tilt-y', '0deg');
      });
    });
  }

  /* =========================================================================
     7. DISCIPLINE TABS
     ========================================================================= */
  const tabBtns = Array.from(document.querySelectorAll('.discipline-tab'));
  const tabPanel = document.getElementById('discipline-panel');
  const tabCounter = document.getElementById('discipline-counter');
  let selectedTab = 0;

  function renderDiscipline(index) {
    selectedTab = ((index % DISCIPLINES.length) + DISCIPLINES.length) % DISCIPLINES.length;
    const active = DISCIPLINES[selectedTab];
    const external = active.link.href.startsWith('http');

    tabBtns.forEach((btn, idx) => {
      const isSelected = idx === selectedTab;
      btn.setAttribute('aria-selected', String(isSelected));
      btn.setAttribute('tabindex', isSelected ? '0' : '-1');
    });

    if (tabCounter) tabCounter.textContent = `0${selectedTab + 1} / 0${DISCIPLINES.length}`;

    if (tabPanel) {
      tabPanel.setAttribute('aria-labelledby', `discipline-tab-${active.id}`);
      tabPanel.style.animation = 'none';
      void tabPanel.offsetWidth;
      tabPanel.style.animation = '';

      tabPanel.replaceChildren();

      const eyebrow = document.createElement('p');
      eyebrow.className = 'discipline-eyebrow';
      eyebrow.textContent = active.eyebrow;

      const title = document.createElement('h3');
      title.className = 'discipline-title';
      title.textContent = active.title;

      const body = document.createElement('p');
      body.className = 'discipline-copy';
      body.textContent = active.body;

      const tags = document.createElement('ul');
      tags.className = 'tag-list';
      active.strengths.forEach((s) => {
        const li = document.createElement('li');
        li.className = 'tag-chip';
        li.textContent = s;
        tags.append(li);
      });

      const link = document.createElement('a');
      link.className = 'inline-link';
      link.href = active.link.href;
      if (external) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      link.textContent = active.link.label + ' ';
      link.insertAdjacentHTML(
        'beforeend',
        '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      );

      tabPanel.append(eyebrow, title, body, tags, link);
    }
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      renderDiscipline(Number(btn.dataset.disciplineIndex || 0));
    });
  });

  const tabListEl = document.querySelector('.discipline-tabs');
  if (tabListEl) {
    tabListEl.addEventListener('keydown', (event) => {
      const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      event.preventDefault();
      renderDiscipline(selectedTab + step);
      tabBtns[selectedTab]?.focus();
    });
  }

  /* =========================================================================
     8. WORK CATEGORY FILTER & PROJECT INSPECTOR MODAL
     ========================================================================= */
  const filterBtns = Array.from(document.querySelectorAll('.filter-pill[data-filter]'));
  const featuredCards = Array.from(document.querySelectorAll('.featured-project[data-category]'));
  const compactCards = Array.from(document.querySelectorAll('.compact-card[data-category]'));
  const compactWrap = document.getElementById('compact-wrap');
  const workCount = document.getElementById('work-count');

  function applyFilter(category) {
    filterBtns.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.filter === category));
    let visibleCount = 0;
    let featuredIndex = 0;

    featuredCards.forEach((cardEl) => {
      const match = category === 'all' || cardEl.dataset.category === category;
      cardEl.hidden = !match;
      if (match) {
        cardEl.classList.toggle('is-reversed', featuredIndex % 2 === 1);
        featuredIndex++;
        visibleCount++;
        cardEl.querySelectorAll('.reveal').forEach((r) => r.setAttribute('data-visible', 'true'));
      }
    });

    let visibleCompact = 0;
    compactCards.forEach((cardEl) => {
      const match = category === 'all' || cardEl.dataset.category === category;
      cardEl.hidden = !match;
      if (match) {
        visibleCompact++;
        visibleCount++;
        cardEl.setAttribute('data-visible', 'true');
      }
    });

    if (compactWrap) compactWrap.hidden = visibleCompact === 0;
    if (workCount) {
      workCount.textContent = `Showing ${two(visibleCount)} of ${two(PROJECTS.length)} projects`;
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter || 'all'));
  });

  const modalBackdrop = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalKicker = document.getElementById('modal-kicker');
  const modalGalleryTabs = document.getElementById('modal-gallery-tabs');
  const modalImage = document.getElementById('modal-image');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalTags = document.getElementById('modal-tags');
  const modalArch = document.getElementById('modal-arch');
  const modalArchLabel = document.getElementById('modal-arch-label');
  const modalArchText = document.getElementById('modal-arch-text');
  const modalActions = document.getElementById('modal-actions');
  let lastTriggerEl = null;

  function openProjectModal(slug, triggerEl) {
    const project = PROJECTS.find((p) => p.slug === slug);
    if (!project || !modalBackdrop) return;
    lastTriggerEl = triggerEl || null;

    modalKicker.textContent = `${project.number} · ${project.eyebrow}`;
    modalTitle.textContent = project.subtitle ? `${project.title} — ${project.subtitle}` : project.title;
    modalDesc.textContent = project.description;

    modalGalleryTabs.replaceChildren();
    if (project.screens.length > 1) {
      modalGalleryTabs.hidden = false;
      project.screens.forEach((screen, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `modal-gallery-tab${idx === 0 ? ' is-active' : ''}`;
        btn.textContent = screen.label;
        btn.addEventListener('click', () => {
          modalGalleryTabs.querySelectorAll('.modal-gallery-tab').forEach((t) => t.classList.remove('is-active'));
          btn.classList.add('is-active');
          modalImage.src = screen.src;
          modalImage.alt = screen.alt;
        });
        modalGalleryTabs.append(btn);
      });
    } else {
      modalGalleryTabs.hidden = true;
    }

    modalImage.src = project.screens[0].src;
    modalImage.alt = project.screens[0].alt;

    modalTags.replaceChildren();
    project.tags.forEach((tag) => {
      const li = document.createElement('li');
      li.className = 'tag-chip';
      li.textContent = tag;
      modalTags.append(li);
    });

    if (project.deepDive) {
      modalArch.hidden = false;
      modalArchLabel.textContent = project.deepDive.summary;
      modalArchText.textContent = project.deepDive.body;
    } else {
      modalArch.hidden = true;
    }

    modalActions.replaceChildren();
    const liveLink = document.createElement('a');
    liveLink.href = project.url;
    liveLink.target = '_blank';
    liveLink.rel = 'noopener noreferrer';
    liveLink.className = 'pill-btn';
    liveLink.innerHTML =
      'Open live site <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    modalActions.append(liveLink);

    if (project.repo) {
      const repoLink = document.createElement('a');
      repoLink.href = project.repo;
      repoLink.target = '_blank';
      repoLink.rel = 'noopener noreferrer';
      repoLink.className = 'pill-btn pill-btn--outline';
      repoLink.innerHTML =
        'GitHub repository <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      modalActions.append(repoLink);
    }

    modalBackdrop.hidden = false;
    requestAnimationFrame(() => modalBackdrop.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
    modalCloseBtn?.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.classList.remove('is-open');
    document.body.style.overflow = '';
    window.setTimeout(() => {
      modalBackdrop.hidden = true;
      lastTriggerEl?.focus();
    }, 180);
  }

  document.querySelectorAll('[data-inspect]').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.dataset.inspect, btn));
  });

  modalCloseBtn?.addEventListener('click', closeProjectModal);
  modalBackdrop?.addEventListener('click', (event) => {
    if (event.target === modalBackdrop) closeProjectModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeProjectModal();
      if (mobileMenu && !mobileMenu.hidden) {
        mobileMenu.hidden = true;
        navToggle?.setAttribute('aria-expanded', 'false');
      }
    }
  });

  /* =========================================================================
     9. SCROLL-DRIVEN JOURNEY TIMELINE
     ========================================================================= */
  const journeyTrack = document.getElementById('journey-track');
  const journeyList = document.getElementById('journey-list');
  const journeyStepNum = document.getElementById('journey-step-num');
  const journeyStepYear = document.getElementById('journey-step-year');

  if (journeyTrack && journeyList) {
    const items = Array.from(journeyList.children);
    let jFrame = 0;

    const updateJourney = () => {
      jFrame = 0;
      const rect = journeyTrack.getBoundingClientRect();
      if (rect.height <= 0) return;
      const progress = Math.min(Math.max((window.innerHeight * 0.6 - rect.top) / rect.height, 0), 1);
      journeyTrack.style.setProperty('--journey-progress', progress.toFixed(4));

      const reachedPx = progress * rect.height;
      let activeIdx = -1;
      items.forEach((item, index) => {
        if (item.offsetTop + 8 <= reachedPx) activeIdx = index;
      });

      items.forEach((item, index) => {
        const isReached = index <= activeIdx;
        item.setAttribute('data-reached', String(isReached));
        if (index === activeIdx) item.setAttribute('aria-current', 'step');
        else item.removeAttribute('aria-current');
      });

      const displayIdx = Math.max(activeIdx, 0);
      if (journeyStepNum) journeyStepNum.textContent = two(displayIdx + 1);
      if (journeyStepYear && items[displayIdx]) {
        journeyStepYear.textContent = items[displayIdx].dataset.year || '';
      }
    };

    const scheduleJourney = () => {
      if (!jFrame) jFrame = requestAnimationFrame(updateJourney);
    };
    scheduleJourney();
    window.addEventListener('scroll', scheduleJourney, { passive: true });
    window.addEventListener('resize', scheduleJourney, { passive: true });
  }

  /* =========================================================================
     10. INTERACTIVE SIMULATED TERMINAL (yogi@atelier:~$)
     ========================================================================= */
  const terminalShell = document.getElementById('terminal-shell');
  const terminalOutput = document.getElementById('terminal-output');
  const terminalCaret = document.getElementById('terminal-caret');
  const terminalForm = document.getElementById('terminal-form');
  const terminalInput = document.getElementById('terminal-input');
  const jumpToTerminal = document.getElementById('jump-to-terminal');

  const PROMPT = 'yogi@atelier:~$';
  const LINE_DELAY = 48;
  const HELP = [
    ['whoami', 'who is behind this shell'],
    ['cat skills.json', 'print the full skills matrix'],
    ['ls projects/', 'list all 7 shipped projects'],
    ['open <project>', 'open live link (e.g. open zenda, open meridian)'],
    ['git log --oneline', 'the journey so far, as commits'],
    ['contact', 'email, GitHub and LinkedIn'],
    ['sudo hire-intern yogi', 'start the offer sequence'],
    ['brew coffee', 'refuel'],
    ['clear', 'clear the screen'],
  ];

  const ALL_COMMANDS = [
    'help',
    'whoami',
    'cat skills.json',
    'ls projects/',
    'git log --oneline',
    'contact',
    'sudo hire-intern yogi',
    'brew coffee',
    'clear',
    ...PROJECTS.map((p) => `open ${p.slug}`),
  ];

  const plain = (text) => ({ tone: 'plain', text });
  const muted = (text) => ({ tone: 'muted', text });
  const accent = (text, href) => ({ tone: 'accent', text, href });

  function resolveCommand(raw) {
    const command = raw.trim().replace(/\s+/g, ' ');
    const lower = command.toLowerCase();

    if (lower === 'clear') return 'clear';

    if (lower === 'help') {
      return [
        muted('Available commands'),
        ...HELP.map(([name, about]) => plain(`  ${name.padEnd(24)}${about}`)),
      ];
    }

    if (lower === 'whoami') {
      return [
        accent(PROFILE.name),
        plain(PROFILE.role),
        plain(`BCA candidate · ${PROFILE.location}`),
        muted('Status: open to full-time software internships, immediate start'),
      ];
    }

    if (lower === 'cat skills.json') {
      return JSON.stringify(SKILL_GROUPS, null, 2).split('\n').map(plain);
    }

    if (lower === 'ls' || lower === 'ls projects' || lower === 'ls projects/') {
      return [
        muted(`total ${PROJECTS.length}`),
        ...PROJECTS.map((p) => accent(`${p.slug.padEnd(16)}${p.displayUrl}`, p.url)),
      ];
    }

    if (lower.startsWith('open ')) {
      const slug = lower.slice(5).replace(/\/$/, '').trim();
      const project = PROJECTS.find((p) => p.slug === slug);
      if (!project) {
        return [
          plain(`open: no project named "${slug}"`),
          muted('Run `ls projects/` to see available slugs.'),
        ];
      }
      return [
        plain(`${project.title} is live:`),
        accent(project.url, project.url),
      ];
    }

    if (lower === 'git log' || lower === 'git log --oneline') {
      return [...JOURNEY_COMMITS]
        .reverse()
        .map((c, idx) => plain(`${c.hash} ${idx === 0 ? '(HEAD -> main) ' : ''}${c.commit}`));
    }

    if (lower === 'contact') {
      return [
        accent(`email     ${PROFILE.email}`, `mailto:${PROFILE.email}`),
        accent(`github    ${PROFILE.github}`, PROFILE.github),
        accent(`linkedin  ${PROFILE.linkedin}`, PROFILE.linkedin),
      ];
    }

    if (lower === 'sudo hire-intern yogi') {
      return [
        muted('[sudo] password for recruiter: ********'),
        plain('Access granted. Initiating offer sequence...'),
        plain('Checking availability... immediate.'),
        accent(`Send the offer to ${PROFILE.email}`, `mailto:${PROFILE.email}`),
      ];
    }

    if (lower.startsWith('sudo')) {
      return [plain('Nice try. Only `sudo hire-intern yogi` is in the sudoers file.')];
    }

    if (lower === 'brew coffee') {
      return [
        muted('==> Pouring masala-chai--1.0.bottle'),
        plain('Fuel level: 100%. Ready to ship.'),
      ];
    }

    return [
      plain(`command not found: ${command}`),
      muted('Type `help` to list commands.'),
    ];
  }

  let terminalBusy = false;
  const termHistory = [];
  let termHistoryIndex = 0;

  function appendLine(line) {
    if (!terminalOutput || !terminalCaret) return;
    const div = document.createElement('div');
    div.className = `term-line term-line--${line.tone}`;

    if (line.tone === 'command') {
      const promptSpan = document.createElement('span');
      promptSpan.className = 'terminal-prompt';
      promptSpan.textContent = `${PROMPT} `;
      div.append(promptSpan);
    }

    if (line.href) {
      const a = document.createElement('a');
      a.href = line.href;
      if (line.href.startsWith('http')) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      a.textContent = line.text;
      div.append(a);
    } else {
      div.append(line.text);
    }

    terminalOutput.insertBefore(div, terminalCaret);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function runTerminal(raw) {
    const command = raw.trim();
    if (!command || terminalBusy) return;

    termHistory.push(command);
    termHistoryIndex = termHistory.length;

    const result = resolveCommand(command);
    if (result === 'clear') {
      Array.from(terminalOutput.querySelectorAll('.term-line')).forEach((n) => n.remove());
      return;
    }

    appendLine({ tone: 'command', text: command });

    if (reduceMotion) {
      result.forEach(appendLine);
      return;
    }

    terminalBusy = true;
    result.forEach((line, index) => {
      window.setTimeout(() => {
        appendLine(line);
        if (index === result.length - 1) terminalBusy = false;
      }, LINE_DELAY * (index + 1));
    });
  }

  if (terminalShell) {
    const termObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        termObserver.disconnect();
        runTerminal('whoami');
      },
      { threshold: 0.35 },
    );
    termObserver.observe(terminalShell);
  }

  document.querySelectorAll('.quick-cmd[data-cmd]').forEach((btn) => {
    btn.addEventListener('click', () => {
      runTerminal(btn.dataset.cmd || '');
    });
  });

  if (terminalForm && terminalInput) {
    terminalForm.addEventListener('submit', (event) => {
      event.preventDefault();
      runTerminal(terminalInput.value);
      terminalInput.value = '';
    });

    terminalInput.addEventListener('keydown', (event) => {
      if (event.isComposing || event.keyCode === 229) return;

      if (event.key === 'Tab') {
        event.preventDefault();
        const current = terminalInput.value.trimStart().toLowerCase();
        if (!current) return;
        const match = ALL_COMMANDS.find((cmd) => cmd.startsWith(current));
        if (match) terminalInput.value = match;
        return;
      }

      if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        event.preventDefault();
        const step = event.key === 'ArrowUp' ? -1 : 1;
        const next = Math.min(Math.max(termHistoryIndex + step, 0), termHistory.length);
        termHistoryIndex = next;
        terminalInput.value = termHistory[next] ?? '';
      }
    });
  }

  if (jumpToTerminal && terminalInput) {
    jumpToTerminal.addEventListener('click', () => {
      window.setTimeout(() => {
        terminalInput.focus({ preventScroll: true });
      }, 450);
    });
  }

  /* =========================================================================
     11. COPY EMAIL BUTTON
     ========================================================================= */
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-email-label');
  const copyIcon = document.getElementById('copy-email-icon');
  const copyStatus = document.getElementById('copy-email-status');
  let copyTimer = 0;

  if (copyBtn && copyLabel) {
    const originalIcon = copyIcon ? copyIcon.innerHTML : '';
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || PROFILE.email;
      try {
        await navigator.clipboard.writeText(email);
        copyLabel.textContent = 'Copied to clipboard';
        if (copyIcon) {
          copyIcon.innerHTML =
            '<path d="M3.5 8.5 6.5 11.5 12.5 4.5" stroke-linecap="round" stroke-linejoin="round"/>';
          copyIcon.style.color = 'var(--primary)';
        }
        if (copyStatus) copyStatus.textContent = 'Email address copied to clipboard';

        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(() => {
          copyLabel.textContent = email;
          if (copyIcon) {
            copyIcon.innerHTML = originalIcon;
            copyIcon.style.color = '';
          }
          if (copyStatus) copyStatus.textContent = '';
        }, 2200);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }
})();
