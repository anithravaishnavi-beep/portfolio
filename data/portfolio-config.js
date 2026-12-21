/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION — K. ANITHRA VAISHNAVI
 * ============================================================================
 * This file is the single source of truth for your entire portfolio website.
 * Update any field below as your skills, projects, education, and links grow.
 *
 * NOTE ON PERSONAL PRIVACY & HONESTY:
 * - Age is intentionally excluded and should not be displayed publicly.
 * - Do not add unverified stats or placeholder URLs as live links.
 * - Leave `profileUrl` blank ("") until you paste your exact GitHub URL.
 *
 * You can also edit skills, education, GitHub URL, and contact details live
 * inside the website's built-in "Update Profile" editors, then export the
 * updated JSON and paste/merge it here to make it permanent.
 */

window.PORTFOLIO_CONFIG = {
  profile: {
    // Always rendered in uppercase as requested.
    fullName: "K. ANITHRA VAISHNAVI",
    monogram: "AV",
    identityLine:
      "Aspiring Software Developer  |  B.Tech Information Technology Student  |  Technology Enthusiast",
    rolePillars: [
      "Aspiring Software Developer",
      "B.Tech Information Technology Student",
      "Technology Enthusiast"
    ],
    degree: "Bachelor of Technology (B.Tech)",
    department: "Information Technology",
    academicYear: "Second Year Undergraduate",
    location: "Tamil Nadu, India",
    heroLead:
      "Exploring the intersection of technology, creativity, and innovation — building strong engineering foundations one thoughtful line of code at a time.",
    objective: [
      "I am an ambitious Information Technology student interested in exploring the intersection of technology, creativity, and innovation.",
      "I am continuously developing my technical abilities, strengthening my problem-solving skills, and exploring emerging technologies.",
      "My goal is to become a highly skilled technology professional capable of building meaningful products, solving real-world problems, and contributing to technological innovation."
    ]
  },

  /**
   * GITHUB INTEGRATION
   * --------------------------------------------------------------------------
   * Paste your exact GitHub profile URL into `profileUrl` once ready, e.g.:
   *   profileUrl: "https://github.com/anithravaishnavi-beep"
   * Leaving `profileUrl` empty keeps buttons honestly labeled as pending
   * rather than pretending a link is active.
   *
   * `enableLiveApi`: Queries GitHub's public REST API for `username` to show
   * real public repositories (never fabricated statistics or contributions).
   */
  github: {
    username: "anithravaishnavi-beep",
    profileUrl: "",
    enableLiveApi: true,
    maxReposToDisplay: 9
  },

  /**
   * CONTACT & SOCIAL PROFILES
   * --------------------------------------------------------------------------
   * Leave fields empty ("") until you are ready to publish them.
   * Empty entries are gracefully displayed as "To be added" — never dead links.
   */
  contact: {
    email: "",
    linkedinUrl: "",
    otherProfiles: [
      // Example:
      // { label: "Portfolio Blog", url: "https://...", note: "Technical notes" }
    ],
    availabilityNote:
      "Open to learning collaborations, mentorship, student tech communities, and future internship conversations."
  },

  /**
   * ABOUT ME
   * Authentic, composed, confident — zero exaggerated claims.
   */
  about: {
    headline: "Curiosity grounded in discipline, shaped for what comes next.",
    paragraphs: [
      "I am a Second Year undergraduate pursuing a Bachelor of Technology in Information Technology in Tamil Nadu, India. Drawn to how software translates abstract ideas into dependable systems, I am building my foundation across programming fundamentals, web technologies, and structured problem solving.",
      "My interests extend across software development, web engineering, Artificial Intelligence, and Machine Learning — not simply as tools to use, but as complex technological systems worth understanding deeply from first principles.",
      "Alongside technical study, I value creative thinking, innovation, and entrepreneurship. I invest intentionally in clear communication, professional English, and collaborative teamwork, working toward becoming an independent and innovative technology professional who builds thoughtful, real-world solutions."
    ],
    highlights: [
      {
        label: "Academic Focus",
        value: "B.Tech — Information Technology (Second Year)"
      },
      {
        label: "Core Exploration",
        value: "Programming, Web Development, AI & Machine Learning"
      },
      {
        label: "Thinking Approach",
        value: "Systems curiosity, creativity, innovation & entrepreneurship"
      },
      {
        label: "Growth Ethos",
        value: "Continuous learning, clear communication & collaboration"
      }
    ],
    principles: [
      {
        index: "01",
        title: "First-Principles Curiosity",
        text: "Understanding how complex technological systems work beneath the surface rather than stopping at surface-level usage."
      },
      {
        index: "02",
        title: "Honest Progression",
        text: "Representing current abilities transparently while steadily compounding skill through deliberate practice and coursework."
      },
      {
        index: "03",
        title: "Communication & Collaboration",
        text: "Pairing technical growth with professional English, thoughtful articulation, and respectful team collaboration."
      },
      {
        index: "04",
        title: "Purposeful Innovation",
        text: "Bridging engineering discipline with creative thinking and entrepreneurial perspective to solve meaningful problems."
      }
    ]
  },

  /**
   * TECHNICAL SKILLS
   * --------------------------------------------------------------------------
   * Honest qualitative stages (never inflated percentages):
   *   1 = "Exploring"
   *   2 = "Beginner"
   *   3 = "Basic"
   *   4 = "Learning"
   *   5 = "Academic"
   *   6 = "Developing"
   *   7 = "Active Practice"
   *   8 = "Foundational Strength"
   */
  skillStageScale: [
    { key: "exploring", label: "Exploring", rank: 1, tone: "silver" },
    { key: "beginner", label: "Beginner", rank: 2, tone: "lavender" },
    { key: "basic", label: "Basic", rank: 3, tone: "lavender" },
    { key: "learning", label: "Learning", rank: 4, tone: "purple" },
    { key: "academic", label: "Academic", rank: 5, tone: "purple" },
    { key: "developing", label: "Developing", rank: 6, tone: "navy" },
    { key: "active", label: "Active Practice", rank: 7, tone: "navy" },
    { key: "comfortable", label: "Comfortable", rank: 8, tone: "emerald" }
  ],

  skills: [
    {
      id: "programming",
      category: "Programming Languages",
      subtitle: "Core syntax, logic, and structured problem solving",
      items: [
        {
          id: "python",
          name: "Python",
          stage: "basic",
          statusText: "Basic knowledge — currently developing skills",
          note: "Building comfort with core syntax, control flow, functions, and clean scripting habits."
        },
        {
          id: "cpp",
          name: "C++",
          stage: "academic",
          statusText: "Academic programming knowledge",
          note: "Practiced through undergraduate coursework covering core language fundamentals and structured logic."
        },
        {
          id: "javascript",
          name: "JavaScript",
          stage: "beginner",
          statusText: "Beginner",
          note: "Starting with language fundamentals, DOM concepts, and interactive browser behavior."
        }
      ]
    },
    {
      id: "web",
      category: "Web Technologies",
      subtitle: "Foundations of the modern, accessible web",
      items: [
        {
          id: "html",
          name: "HTML",
          stage: "basic",
          statusText: "Basic",
          note: "Structuring clean, semantic web documents with accessibility in mind."
        },
        {
          id: "css",
          name: "CSS",
          stage: "basic",
          statusText: "Basic",
          note: "Styling typography, spacing, layout grids, and clear visual hierarchy."
        },
        {
          id: "rwd",
          name: "Responsive Web Development",
          stage: "learning",
          statusText: "Learning",
          note: "Exploring mobile-first layouts, flexible CSS Grid/Flexbox patterns, and cross-device clarity."
        }
      ]
    },
    {
      id: "tools",
      category: "Development Tools",
      subtitle: "Daily environment and version control workflow",
      items: [
        {
          id: "vscode",
          name: "Visual Studio Code",
          stage: "active",
          statusText: "Primary code editor",
          note: "Writing, organizing, and exploring code within a clean VS Code workflow."
        },
        {
          id: "git-github",
          name: "Git & GitHub",
          stage: "learning",
          statusText: "Learning",
          note: "Learning repository workflows, commits, branches, and open-source collaboration habits."
        }
      ]
    },
    {
      id: "foundations",
      category: "Core & Analytical Areas",
      subtitle: "Transferable habits behind effective engineering",
      items: [
        {
          id: "problem-solving",
          name: "Problem Solving",
          stage: "developing",
          statusText: "Developing through practice",
          note: "Breaking unfamiliar problems into clear, testable steps before writing code."
        },
        {
          id: "logical-thinking",
          name: "Logical Thinking",
          stage: "developing",
          statusText: "Developing through coursework",
          note: "Approaching algorithms and system behavior with structured reasoning."
        },
        {
          id: "programming-fundamentals",
          name: "Programming Fundamentals",
          stage: "academic",
          statusText: "Academic foundation",
          note: "Core concepts including variables, control structures, functions, and modular thinking."
        },
        {
          id: "tech-research",
          name: "Technology Research",
          stage: "active",
          statusText: "Active curiosity",
          note: "Reading documentation, studying emerging domains, and synthesizing new concepts clearly."
        }
      ]
    }
  ],

  /**
   * AREAS OF INTEREST (10 interactive cards)
   */
  interests: [
    {
      id: "ai",
      index: "01",
      title: "Artificial Intelligence",
      domain: "Intelligent Systems",
      summary:
        "Exploring how machines reason, perceive, and augment human decision-making across everyday software.",
      focusNote:
        "Drawn to both the conceptual foundations of intelligent systems and their thoughtful, responsible integration into practical tools.",
      icon: "spark"
    },
    {
      id: "ml",
      index: "02",
      title: "Machine Learning",
      domain: "Data-Driven Modeling",
      summary:
        "Curious about how algorithms uncover patterns from data and improve performance through structured training.",
      focusNote:
        "Looking forward to building Python and mathematical foundations that connect classroom theory to real datasets.",
      icon: "nodes"
    },
    {
      id: "web-dev",
      index: "03",
      title: "Web Development",
      domain: "Digital Products",
      summary:
        "Designing and coding responsive, accessible websites that communicate clearly across devices.",
      focusNote:
        "Currently sharpening HTML, CSS, JavaScript, and responsive layout skills as an immediate creative engineering canvas.",
      icon: "window"
    },
    {
      id: "software-eng",
      index: "04",
      title: "Software Engineering",
      domain: "Systems Craft",
      summary:
        "Understanding how clean architecture, maintainable code, and disciplined workflows turn ideas into reliable software.",
      focusNote:
        "Focused on cultivating strong programming habits, version control discipline, and modular problem decomposition.",
      icon: "layers"
    },
    {
      id: "data-analytics",
      index: "05",
      title: "Data Analytics",
      domain: "Evidence & Insight",
      summary:
        "Translating raw information into structured clarity that guides smarter technical and business decisions.",
      focusNote:
        "Interested in pairing analytical reasoning with clear visual storytelling.",
      icon: "bars"
    },
    {
      id: "hci",
      index: "06",
      title: "Human-Computer Interaction",
      domain: "People & Technology",
      summary:
        "Studying how people think, navigate, and collaborate with digital interfaces in natural, intuitive ways.",
      focusNote:
        "Fascinated by the bridge between cognitive clarity and thoughtful software design.",
      icon: "link"
    },
    {
      id: "ui-ux",
      index: "07",
      title: "UI/UX Design",
      domain: "Visual Craft",
      summary:
        "Combining editorial typography, hierarchy, and empathy to craft calm, usable digital experiences.",
      focusNote:
        "Believes technical excellence shines brightest when interfaces feel effortless and intentional.",
      icon: "compass"
    },
    {
      id: "robotics-iot",
      index: "08",
      title: "Robotics & Internet of Things",
      domain: "Connected Hardware",
      summary:
        "Exploring how software interacts with sensors, embedded systems, and physical environments.",
      focusNote:
        "Curious about the convergence of automation, connected devices, and intelligent control.",
      icon: "cpu"
    },
    {
      id: "space-tech",
      index: "09",
      title: "Space Technology & Scientific Innovation",
      domain: "Frontier Science",
      summary:
        "Inspired by aerospace systems, scientific computing, and breakthroughs that expand human understanding.",
      focusNote:
        "Follows how rigorous engineering and cross-disciplinary research unlock bold, long-horizon discoveries.",
      icon: "orbit"
    },
    {
      id: "entrepreneurship",
      index: "10",
      title: "Entrepreneurship & Business Innovation",
      domain: "Value Creation",
      summary:
        "Learning how technology moves from promising prototypes into sustainable products that serve real needs.",
      focusNote:
        "Interested in strategic thinking, product discovery, and building impactful ventures.",
      icon: "arrow"
    }
  ],

  /**
   * PROJECTS & DEVELOPMENT JOURNEY
   * --------------------------------------------------------------------------
   * IMPORTANT: Do NOT invent completed projects.
   * When `projects` is empty, the site displays an elegant
   * "Currently Building Something New" showcase plus track roadmap cards.
   *
   * To add a project later, append an object following this template:
   * {
   *   title: "Project Name",
   *   category: "web" | "python" | "cpp" | "experiments" | "ai-ml",
   *   status: "In Progress" | "Completed",
   *   description: "Concise description of what it does and what you learned.",
   *   technologies: ["HTML", "CSS", "JavaScript"],
   *   image: "assets/project-screenshot.png", // optional
   *   githubUrl: "https://github.com/anithravaishnavi-beep/repo-name",
   *   liveUrl: "https://..." // optional
   * }
   */
  projectCategories: [
    { id: "all", label: "All Tracks" },
    { id: "web", label: "Web Development" },
    { id: "python", label: "Python" },
    { id: "cpp", label: "C++" },
    { id: "experiments", label: "Personal Experiments" },
    { id: "ai-ml", label: "Future AI / ML" }
  ],

  projectTracks: [
    {
      category: "web",
      code: "TRK-01",
      title: "Web Development Projects",
      stage: "Active Focus",
      description:
        "Clean, responsive, semantic web interfaces and interactive frontend builds created with HTML, CSS, and JavaScript."
    },
    {
      category: "python",
      code: "TRK-02",
      title: "Python Programming Projects",
      stage: "Developing",
      description:
        "Foundational scripts, problem-solving utilities, and structured mini-applications strengthening core Python fluency."
    },
    {
      category: "cpp",
      code: "TRK-03",
      title: "C++ Programming Projects",
      stage: "Academic Track",
      description:
        "Coursework-aligned exercises and algorithmic implementations exploring logic, efficiency, and memory fundamentals."
    },
    {
      category: "experiments",
      code: "TRK-04",
      title: "Personal Experiments",
      stage: "Open Canvas",
      description:
        "Curiosity-led explorations testing UI concepts, technical ideas, and small creative engineering prototypes."
    },
    {
      category: "ai-ml",
      code: "TRK-05",
      title: "Future AI / ML Projects",
      stage: "Horizon Goal",
      description:
        "Upcoming data exploration and applied machine learning builds planned as mathematical and Python foundations mature."
    }
  ],

  projects: [],

  /**
   * EDUCATION TIMELINE
   * Leave editable fields empty ("") to keep them honestly labeled for update.
   */
  education: {
    entries: [
      {
        id: "btech-it",
        period: "Current  —  Second Year Undergraduate",
        degree: "Bachelor of Technology (B.Tech)",
        department: "Information Technology",
        location: "Tamil Nadu, India",
        institution: "",
        summary:
          "Pursuing an undergraduate foundation in computing, software fundamentals, structured programming, and information systems while actively building self-directed web and technology skills."
      }
    ],
    editableRecords: [
      {
        id: "achievements",
        title: "Academic Achievements",
        placeholder: "Add honors, GPA milestones, or departmental recognitions when ready.",
        items: []
      },
      {
        id: "coursework",
        title: "Relevant Coursework",
        placeholder: "List key subjects such as C++ Programming, Data Structures, or DBMS as you complete them.",
        items: []
      },
      {
        id: "certifications",
        title: "Certifications",
        placeholder: "Add verified online courses or technical certifications here.",
        items: []
      },
      {
        id: "workshops",
        title: "Workshops & Seminars",
        placeholder: "Document technical workshops, hackathons, or symposiums attended.",
        items: []
      },
      {
        id: "internships",
        title: "Internships",
        placeholder: "Record future internship experiences, roles, and practical learnings.",
        items: []
      }
    ]
  },

  /**
   * MY VISION — Professional Goals
   */
  vision: {
    statement:
      "To grow from a curious undergraduate into a principled, creative, and independent technology professional whose work solves real problems with clarity and lasting value.",
    aspirations: [
      {
        index: "01",
        title: "Highly Skilled Software Developer",
        description:
          "Cultivate the engineering depth, craftsmanship, and architectural judgment required to build dependable software."
      },
      {
        index: "02",
        title: "Strong Programming & Problem Solving",
        description:
          "Sharpen analytical rigor across languages and data structures so complex problems feel structured and solvable."
      },
      {
        index: "03",
        title: "Artificial Intelligence & Emerging Tech",
        description:
          "Explore AI, Machine Learning, and frontier technologies with genuine technical understanding and curiosity."
      },
      {
        index: "04",
        title: "Practical & Innovative Products",
        description:
          "Move beyond theory by designing and shipping useful software products that address meaningful human needs."
      },
      {
        index: "05",
        title: "Industry Exposure Through Internships",
        description:
          "Learn alongside experienced engineers in real-world environments to bridge academic knowledge with production craft."
      },
      {
        index: "06",
        title: "Meaningful Technology Contributions",
        description:
          "Contribute thoughtfully to collaborative teams, open-source initiatives, and projects with positive impact."
      },
      {
        index: "07",
        title: "Entrepreneurial Thinking",
        description:
          "Develop strategic product sense — understanding users, sustainability, and how innovation creates lasting value."
      },
      {
        index: "08",
        title: "Distinct Professional Identity",
        description:
          "Establish a credible, authentic presence in the technology industry grounded in integrity, growth, and curiosity."
      }
    ]
  },

  /**
   * BEYOND TECHNOLOGY
   */
  beyondTech: [
    {
      index: "I",
      title: "Creativity & Design",
      description:
        "An appreciation for visual harmony, editorial composition, and turning abstract ideas into calm, expressive forms."
    },
    {
      index: "II",
      title: "Communication & English",
      description:
        "Actively refining articulate writing, spoken clarity, and professional English to express complex thoughts persuasively."
    },
    {
      index: "III",
      title: "Global Cultures & Countries",
      description:
        "Curious about diverse histories, perspectives, and ways of living around the world — widening empathy and worldview."
    },
    {
      index: "IV",
      title: "Entrepreneurship",
      description:
        "Fascinated by how thoughtful ideas, disciplined execution, and business clarity converge into enduring ventures."
    },
    {
      index: "V",
      title: "Research & Innovation",
      description:
        "Enjoying deep inquiry, asking better questions, and exploring how scientific breakthroughs reshape daily life."
    },
    {
      index: "VI",
      title: "Continuous Learning",
      description:
        "Treating curiosity as a lifelong habit — reading broadly, reflecting honestly, and staying intellectually agile."
    },
    {
      index: "VII",
      title: "Personal Development",
      description:
        "Building consistency, self-awareness, and intentional routines that support steady long-term growth."
    }
  ]
};
