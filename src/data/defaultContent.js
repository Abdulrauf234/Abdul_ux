export const DEFAULT_CONTENT = {
  siteSettings: {
    brandShort: 'ABDUL_DX',
    fullName: 'Abdulrauf Shittu Saleh',
    seoTitle: 'Abdulrauf Shittu Saleh | Developer, Designer & Creative Thinker',
    seoDescription:
      'Explore the portfolio of Abdulrauf Shittu Saleh — showcasing web development, application development, graphic design, creative projects, AI exploration and digital experiences.',
    theme: 'classic-white', // 'classic-white' | 'warm-paper' | 'crisp-editorial'
    accentColor: '#C8102E',
    accentHover: '#A60D26',
    borderRadiusScale: 'balanced', // 'sharp' | 'balanced' | 'soft'
    cardElevation: 'restrained', // 'flat' | 'restrained' | 'elevated'
    animations: {
      loadingScreen: true,
      heroFloatingShapes: true,
      rubiksCube: true,
      scrollReveals: true,
    },
    sectionsEnabled: {
      work: true,
      projects: true,
      insights: true,
      about: true,
      knowHow: true,
      ongoing: true,
      workstations: true,
      contact: true,
      thankYou: true,
    },
    navigation: [
      { id: 'home', label: 'Home', enabled: true },
      { id: 'work', label: 'Work', enabled: true },
      { id: 'projects', label: 'Projects', enabled: true },
      { id: 'insights', label: 'Insights', enabled: true },
      { id: 'about', label: 'About', enabled: true },
      { id: 'contact', label: 'Contact', enabled: true },
    ],
  },

  hero: {
    availabilityText: 'Available for select projects & creative collaborations',
    availabilityActive: true,
    headline: 'Building ideas into digital experiences.',
    intro:
      "I'm Abdulrauf Shittu Saleh — a developer, graphic designer, application creator, AI enthusiast and creative thinker exploring the intersection of technology, design and innovation.",
    primaryCtaLabel: 'Explore My Work',
    secondaryCtaLabel: "Let's Connect",
  },

  workAreas: [
    {
      id: 'work-web',
      title: 'Web Development',
      description:
        'Crafting fast, responsive interfaces and full-stack web experiences with clean architecture and purposeful motion.',
      icon: 'Code2',
      tag: 'Frontend & Systems',
    },
    {
      id: 'work-graphic',
      title: 'Graphic Design',
      description:
        'Designing sharp visual identities, typographic posters, brand marks, and clean digital layouts that communicate effortlessly.',
      icon: 'PenTool',
      tag: 'Visual Identity',
    },
    {
      id: 'work-app',
      title: 'Application Development',
      description:
        'Building cross-platform mobile and web applications with React and Expo focused on usability and clarity.',
      icon: 'Smartphone',
      tag: 'React & Expo',
    },
    {
      id: 'work-ai',
      title: 'AI Exploration & Tools',
      description:
        'Experimenting with modern AI workflows, prompt engineering, and intelligent developer tooling to accelerate creation.',
      icon: 'Sparkles',
      tag: 'Intelligent Systems',
    },
    {
      id: 'work-video',
      title: 'Video Editing',
      description:
        'Shaping pacing, rhythm, motion cuts, and visual storytelling for crisp short-form and showcase edits.',
      icon: 'Film',
      tag: 'Motion & Cut',
    },
    {
      id: 'work-creative',
      title: 'Creative Thinking',
      description:
        'Connecting concepts across disciplines — blending aesthetic taste, curiosity, and structured exploration.',
      icon: 'Compass',
      tag: 'Concept Direction',
    },
    {
      id: 'work-problem',
      title: 'Problem Solving',
      description:
        'Breaking down complex technical or UX bottlenecks into simple, resilient, human-centered solutions.',
      icon: 'Layers',
      tag: 'Architecture',
    },
    {
      id: 'work-collab',
      title: 'Digital Assistance & Collaboration',
      description:
        'Partnering with founders, creators, and teams to prototype, refine, and ship thoughtful digital products.',
      icon: 'Handshake',
      tag: 'Partnership',
    },
  ],

  projects: [
    {
      id: 'proj-ecode-library',
      title: 'E-Code Library',
      category: 'Web Platform / EdTech',
      shortDescription:
        'A digital coding resource and learning platform built to organize snippets, structured guides, and practical developer references in one clean interface.',
      technologies: ['React', 'JavaScript', 'CSS', 'Firebase'],
      imageUrl: '',
      artworkTheme: 'code-library',
      liveUrl: '',
      sourceUrl: '',
      status: 'Published',
      stageNote: 'Portfolio Showcase',
      featured: true,
      order: 1,
      highlights: [
        'Structured topic taxonomy for fast code lookup',
        'Clean reading experience with distraction-free contrast',
        'Modular component library architecture',
      ],
    },
    {
      id: 'proj-estore',
      title: 'E-Store',
      category: 'E-Commerce Experience',
      shortDescription:
        'An e-commerce website featuring intuitive product discovery, dynamic filtering, cart state management, and streamlined shopping flows.',
      technologies: ['React', 'JavaScript', 'CSS', 'Responsive UI'],
      imageUrl: '',
      artworkTheme: 'e-store',
      liveUrl: '',
      sourceUrl: '',
      status: 'Published',
      stageNote: 'Portfolio Showcase',
      featured: true,
      order: 2,
      highlights: [
        'Fast product discovery & category filtering',
        'Persistent shopping cart & checkout flow structure',
        'Mobile-first tactile product cards',
      ],
    },
    {
      id: 'proj-modern-modest',
      title: 'Modern & Modest',
      category: 'Fashion & Brand Web',
      shortDescription:
        'A modern fashion and clothing brand website blending editorial lookbook aesthetics, restrained luxury typography, and clean collection browsing.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Graphic Design'],
      imageUrl: '',
      artworkTheme: 'modern-modest',
      liveUrl: '',
      sourceUrl: '',
      status: 'Published',
      stageNote: 'Portfolio Showcase',
      featured: true,
      order: 3,
      highlights: [
        'Editorial lookbook pacing & brand storytelling',
        'High-contrast neutral palette with crisp garment focus',
        'Responsive collection grid built for visual clarity',
      ],
    },
    {
      id: 'proj-ux-portfolio',
      title: 'UX Portfolio',
      category: 'UI/UX Case Studies',
      shortDescription:
        'A curated showcase of UI/UX design studies, layout systems, wireframes, and interactive digital product explorations.',
      technologies: ['UI/UX', 'CorelDRAW', 'Canva', 'React'],
      imageUrl: '',
      artworkTheme: 'ux-portfolio',
      liveUrl: '',
      sourceUrl: '',
      status: 'Published',
      stageNote: 'Portfolio Showcase',
      featured: true,
      order: 4,
      highlights: [
        'Grid systems, hierarchy studies & typographic rhythm',
        'Interactive layout prototypes and visual explorations',
        'Focused on clarity, accessibility & micro-interactions',
      ],
    },
  ],

  insights: [
    {
      id: 'ins-1',
      title: 'Restraint as a Design Superpower in Modern Web Interfaces',
      category: 'Design Inspiration',
      source: 'Personal Observation',
      date: '2026-12-02',
      excerpt:
        'Why removing decorative noise, letting pure whitespace breathe, and reserving one deliberate accent color creates stronger authority than crowded visuals.',
      externalUrl: '',
      imageUrl: '',
      accentTone: 'crimson',
      featured: true,
    },
    {
      id: 'ins-2',
      title: 'Swiss Grid Typography & Kinetic Editorial Layouts',
      category: 'Dribbble Discovery',
      source: 'Dribbble',
      date: '2026-11-26',
      excerpt:
        'Exploring asymmetric Swiss grid compositions where crisp hairline borders and bold geometric sans-serif headings carry the entire visual hierarchy.',
      externalUrl: 'https://dribbble.com',
      imageUrl: '',
      accentTone: 'charcoal',
      featured: false,
    },
    {
      id: 'ins-3',
      title: 'Tactile Minimalism: Packaging, Mono Type & Brand Marks',
      category: 'Pinterest Board',
      source: 'Pinterest',
      date: '2026-11-18',
      excerpt:
        'Collecting physical packaging systems, industrial grid labels, and monochrome visual identities that translate cleanly into digital UI tokens.',
      externalUrl: 'https://pinterest.com',
      imageUrl: '',
      accentTone: 'neutral',
      featured: false,
    },
    {
      id: 'ins-4',
      title: 'Pairing AI Assistants with Disciplined Frontend Architecture',
      category: 'Interesting Tech',
      source: 'Dev Notes',
      date: '2026-11-10',
      excerpt:
        'Using ChatGPT and Grok as rapid ideation and debugging partners while maintaining strict component structure, clean state flow, and human taste.',
      externalUrl: '',
      imageUrl: '',
      accentTone: 'crimson',
      featured: false,
    },
    {
      id: 'ins-5',
      title: 'CSS 3D Transforms Without Heavy WebGL Payloads',
      category: 'Dev Resource',
      source: 'Daily Discovery',
      date: '2026-11-01',
      excerpt:
        'Building crisp perspective depth, hardware-accelerated rotations, and wireframe geometry directly in CSS for instant mobile performance.',
      externalUrl: '',
      imageUrl: '',
      accentTone: 'charcoal',
      featured: false,
    },
  ],

  about: {
    eyebrow: 'About Abdulrauf Shittu Saleh',
    headline: 'Curious mind. Structured builder. Multidisciplinary creator.',
    storyParagraphs: [
      "I'm Abdulrauf Shittu Saleh — a digital creator driven by curiosity about how thoughtful engineering and clean visual design come together to shape memorable experiences.",
      'Whether I am structuring React components, experimenting with Expo mobile workflows, composing graphic layouts in CorelDRAW, or editing motion sequences in CapCut, I believe great work feels effortless on the surface because every detail underneath was intentional.',
      'Outside of building interfaces, my perspective is shaped by strategy, visual storytelling, and play — from analyzing chess positions and exploring new technology to diving into competitive gaming, cinema, and anime.',
    ],
    philosophyQuote:
      'Simplicity is not the absence of depth — it is the discipline of keeping only what makes the experience stronger.',
    philosophyAuthor: 'Abdulrauf Shittu Saleh',
    interests: [
      {
        id: 'int-code',
        label: 'Programming & Development',
        note: 'Architecting clean, responsive systems and learning modern web & mobile patterns.',
      },
      {
        id: 'int-chess',
        label: 'Chess & Strategic Thinking',
        note: 'Pattern recognition, foresight, and thinking two steps ahead under pressure.',
      },
      {
        id: 'int-gaming',
        label: 'Gaming',
        note: 'Studying interactive feedback loops, HUD minimalism, and world-building.',
      },
      {
        id: 'int-cinema',
        label: 'Movies & Anime',
        note: 'Drawing pacing, framing, color contrast, and visual direction from great storytelling.',
      },
      {
        id: 'int-tech',
        label: 'Technology & Innovation',
        note: 'Tracking AI shifts, developer tools, and emerging human-computer interfaces.',
      },
      {
        id: 'int-exp',
        label: 'Creative Experimentation',
        note: 'Testing layout systems, micro-interactions, and fresh graphic compositions.',
      },
    ],
  },

  knowHow: [
    {
      category: 'Development',
      description: 'Core languages, UI frameworks, and environments for web and mobile builds.',
      items: [
        { id: 'kh-html', name: 'HTML', iconKey: 'html' },
        { id: 'kh-css', name: 'CSS', iconKey: 'css' },
        { id: 'kh-js', name: 'JavaScript', iconKey: 'javascript' },
        { id: 'kh-react', name: 'React', iconKey: 'react' },
        { id: 'kh-expo', name: 'Expo', iconKey: 'expo' },
        { id: 'kh-vscode', name: 'Visual Studio Code', iconKey: 'vscode' },
      ],
    },
    {
      category: 'AI',
      description: 'Intelligent workflows that amplify research, prototyping, and engineering speed.',
      items: [
        { id: 'kh-chatgpt', name: 'ChatGPT', iconKey: 'chatgpt' },
        { id: 'kh-grok', name: 'Grok', iconKey: 'grok' },
        { id: 'kh-ai-dev', name: 'AI-Assisted Dev Tools', iconKey: 'aidev' },
      ],
    },
    {
      category: 'Design',
      description: 'Vector craftsmanship, brand identity, typography, and digital composition.',
      items: [
        { id: 'kh-corel', name: 'CorelDRAW', iconKey: 'coreldraw' },
        { id: 'kh-canva', name: 'Canva', iconKey: 'canva' },
      ],
    },
    {
      category: 'Video',
      description: 'Cutting, pacing, rhythm, and visual storytelling for digital media.',
      items: [{ id: 'kh-capcut', name: 'CapCut', iconKey: 'capcut' }],
    },
  ],

  ongoingProjects: [
    {
      id: 'ong-1',
      name: 'ABDUL_DX Design System & Component Kit',
      description:
        'A modular collection of accessible, minimal UI primitives, motion tokens, and editorial card layouts tailored for rapid React & Expo prototyping.',
      status: 'In Development', // 'Planning' | 'In Development' | 'Testing' | 'Completed'
      stack: ['React', 'CSS Tokens', 'Framer Motion'],
      lastUpdated: '2026-12-08',
      showProgress: true,
      progress: 72,
      previewLabel: 'UI KIT v0.7',
    },
    {
      id: 'ong-2',
      name: 'E-Code Library — Interactive Snippet Engine',
      description:
        'Expanding the E-Code Library platform with instant client-side search, categorized learning paths, and clean copy-ready architecture.',
      status: 'Testing',
      stack: ['React', 'JavaScript', 'Firestore'],
      lastUpdated: '2026-12-05',
      showProgress: true,
      progress: 85,
      previewLabel: 'ECL BUILD',
    },
    {
      id: 'ong-3',
      name: 'Expo Mobile Companion Concept',
      description:
        'Exploring a lightweight cross-platform utility app with tactile gestures, offline-first notes, and AI-assisted daily capture.',
      status: 'Planning',
      stack: ['Expo', 'React Native', 'AI Tools'],
      lastUpdated: '2026-11-29',
      showProgress: true,
      progress: 30,
      previewLabel: 'MOBILE LAB',
    },
  ],

  workstations: [
    {
      id: 'ws-vscode',
      name: 'VS Code',
      role: 'Primary Engineering Workspace',
      description: 'Where every line of code is structured, refactored, debugged, and shipped.',
      iconKey: 'vscode',
    },
    {
      id: 'ws-react',
      name: 'React',
      role: 'Interface Architecture',
      description: 'Drives component-based web experiences with predictable state and crisp responsiveness.',
      iconKey: 'react',
    },
    {
      id: 'ws-expo',
      name: 'Expo',
      role: 'Mobile Application Builds',
      description: 'Powers fast cross-platform iOS and Android development from a unified codebase.',
      iconKey: 'expo',
    },
    {
      id: 'ws-htmlcss',
      name: 'HTML / CSS',
      role: 'Web Foundation & Layout',
      description: 'Semantic markup, precision grid systems, fluid typography, and pure CSS 3D motion.',
      iconKey: 'html',
    },
    {
      id: 'ws-chatgpt',
      name: 'ChatGPT',
      role: 'Ideation & Technical Partner',
      description: 'Assists with architecture brainstorming, edge-case checks, and rapid exploration.',
      iconKey: 'chatgpt',
    },
    {
      id: 'ws-grok',
      name: 'Grok',
      role: 'Research & Perspective',
      description: 'Used for fast synthesis, creative framing, and keeping pulse on emerging tech trends.',
      iconKey: 'grok',
    },
    {
      id: 'ws-corel',
      name: 'CorelDRAW',
      role: 'Precision Vector Design',
      description: 'Shapes brand marks, crisp geometric icons, print layouts, and custom graphics.',
      iconKey: 'coreldraw',
    },
    {
      id: 'ws-canva',
      name: 'Canva',
      role: 'Rapid Visual Compositions',
      description: 'Accelerates presentation decks, social visuals, and clean editorial mockups.',
      iconKey: 'canva',
    },
    {
      id: 'ws-capcut',
      name: 'CapCut',
      role: 'Video & Motion Cuts',
      description: 'Brings product demos and visual stories to life with tight pacing and clean transitions.',
      iconKey: 'capcut',
    },
  ],

  contact: {
    headline: "Have an idea? Let's make it happen.",
    subtext:
      'Have a project in mind, a creative collaboration, or simply want to connect? Send a message directly using the form below.',
    email: '', // Intentionally blank until configured by Abdulrauf in Admin
    location: '', // Intentionally blank until configured by Abdulrauf in Admin
    socials: [
      { id: 'soc-github', platform: 'GitHub', url: '', enabled: true },
      { id: 'soc-linkedin', platform: 'LinkedIn', url: '', enabled: true },
      { id: 'soc-x', platform: 'X (Twitter)', url: '', enabled: true },
      { id: 'soc-dribbble', platform: 'Dribbble', url: '', enabled: true },
      { id: 'soc-pinterest', platform: 'Pinterest', url: '', enabled: true },
      { id: 'soc-instagram', platform: 'Instagram', url: '', enabled: true },
    ],
  },

  policies: {
    privacyPolicy: `Privacy Policy — Abdulrauf Shittu Saleh (ABDUL_DX)

1. Information Collected
When you submit the contact form on this website, we collect only the details you voluntarily provide: your name, email address, subject, and message content.

2. How Information Is Used
Your submitted contact information is used solely to respond to your inquiry or discuss potential collaborations. We do not sell, rent, or trade your personal information with third parties.

3. Storage & Security
Messages and website content are stored securely using Google Firebase infrastructure with restricted administrative access.

4. Your Rights
You may request access to, correction of, or deletion of any inquiry data you have submitted by reaching out through the contact form.

5. Updates
This policy may be updated directly through the site administration interface as features evolve.`,
    cookiePolicy: `Cookie Policy — Abdulrauf Shittu Saleh (ABDUL_DX)

1. What Are Cookies & Local Storage?
This website uses minimal browser storage and optional cookies to remember your preferences (such as cookie consent choices and site interface state).

2. Categories Used
• Necessary: Essential for basic site navigation, security, and saving your privacy preferences.
• Analytics: Optional performance and usage insights when enabled and consented to.
• Optional: Enhanced personalization preferences when enabled.

3. Managing Preferences
You can update or withdraw your cookie preferences at any time via the "Cookie Preferences" link in the website footer.`,
    cookieConfig: {
      bannerEnabled: true,
      bannerTitle: 'Cookie & Privacy Preferences',
      bannerMessage:
        'This site uses essential storage to keep things running smoothly and optional categories only with your consent.',
      categories: {
        necessary: {
          label: 'Necessary',
          description: 'Required for core site functionality, security, and saving your consent choices.',
          locked: true,
          enabledByDefault: true,
        },
        analytics: {
          label: 'Analytics',
          description: 'Helps understand overall site performance without invasive tracking.',
          locked: false,
          enabledByDefault: false,
        },
        optional: {
          label: 'Optional',
          description: 'Remembers enhanced visual and interactive preferences across visits.',
          locked: false,
          enabledByDefault: false,
        },
      },
    },
  },
};
