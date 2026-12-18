/* ==========================================================================
   Eng Jing Ting — Multi-Role Software & QA Engineering Portfolio
   Edit SITE_CONFIG below to plug in your GitHub, LinkedIn, Resume PDF & images.
   ========================================================================== */

const SITE_CONFIG = {
  email: "jting0311@gmail.com",
  phone: "+60 10 9635299",
  location: "Malaysia · Open to Full-Time IT Opportunities",
  githubUrl: "https://github.com/jting0311",
  linkedinUrl: "https://www.linkedin.com/in/jing-ting-eng-b2a100354/",
  resumePdfUrl: "./assets/Eng_Jing_Ting_Resume.pdf",
  qaRepoUrl: "https://github.com/jting0311/qa-automation-portfolio"
};

const ROLE_LENSES = {
  all: {
    label: "All Roles",
    headline:
      "Information Systems Engineering graduate with <strong>First Class Honours</strong>, combining full-stack development experience, AI integration, software validation, and business logic implementation.",
    summary:
      "A Software Development graduate from Universiti Tunku Abdul Rahman (UTAR), with hands-on industry experience developing application features, integrating AI APIs, troubleshooting software issues, and working with rule-driven business logic.",
    focusTag: "Multi-Role Fresh Graduate Profile",
    focusText:
      "Prepared for junior roles across Software Engineering, Full-Stack Development, QA Engineering, and Business / IT Analysis — backed by real industry experience and verified academic/personal builds."
  },
  dev: {
    label: "SE / Developer",
    headline:
      "Software & Full-Stack Developer focused on <strong>frontend &amp; backend implementation</strong>, <strong>API integration</strong>, and <strong>maintainable application logic</strong>.",
    summary:
      "Industry experience as a Full-Stack Developer Intern and Part-Time Developer at Asterisk Digital (Nyxhub), complemented by a Kotlin + Firebase + Gemini API Android FYP, reinforcement learning, and Unity AR projects.",
    focusTag: "Software Engineer / Developer Lens",
    focusText:
      "Emphasizes full-stack feature development, REST APIs, database integration (MySQL, Firebase / Firestore), Kotlin/Android development, JavaScript/React/Node.js, and structured debugging."
  },
  qa: {
    label: "QA Engineer",
    headline:
      "Detail-oriented graduate combining <strong>developer-side troubleshooting</strong> with an <strong>independent Playwright UI &amp; API QA Automation Portfolio</strong>.",
    summary:
      "My industry roles were in software development—where I investigated defects, validated business logic, and supported issue resolution. Independently, I built a JavaScript + Playwright QA Automation project (34 automated UI & API tests, 44 documented cases, GitHub Actions CI).",
    focusTag: "QA Engineer Lens (QA Portfolio Prioritized Below)",
    focusText:
      "Highlights Playwright UI & API automation, Page Object Model, manual test design, edge-case validation, and transparent execution reporting—clearly distinguishing independent QA practice from prior developer employment."
  },
  ba: {
    label: "Business Analyst",
    headline:
      "Information Systems Engineering graduate experienced in <strong>translating business requirements</strong> into <strong>structured rules, workflows, and validated data</strong>.",
    summary:
      "While my formal titles have been in software development, my work regularly involved interpreting business requirements, modeling ownership/hierarchy workflows, and implementing rule-based logic.",
    focusTag: "Business Analyst / IT Analyst Lens",
    focusText:
      "Emphasizes requirement understanding, business rule modeling (e.g., adaptive learning thresholds, ownership & leave workflows), SQL data literacy, and clear trilingual communication (EN · CN · BM)."
  }
};

const EXPERIENCES = [
  {
    title: "Part-Time Developer",
    company: "Asterisk Digital (Nyxhub)",
    period: "Oct 2025 – Jul 2026",
    badge: "Part-Time · Continued from Internship",
    bullets: [
      "Developed application features involving business requirements and structured data processing.",
      "Contributed to application logic and ownership management features.",
      "Worked with frontend and backend components across ongoing feature delivery.",
      "Investigated software issues, performed troubleshooting, and supported issue resolution."
    ],
    lensNotes: {
      all: "Continued from internship into a part-time developer role, contributing to frontend/backend modules, business logic, and issue resolution.",
      dev: "Worked across frontend and backend components to implement structured data processing and application logic aligned with business requirements.",
      qa: "Performed developer-side issue investigation, root-cause troubleshooting, and validation of business logic behavior to support defect resolution.",
      ba: "Translated business requirements into application logic and ownership management workflows while verifying expected data behavior."
    }
  },
  {
    title: "Full-Stack Developer Intern",
    company: "Asterisk Digital (Nyxhub)",
    period: "Jun 2025 – Oct 2025",
    badge: "Internship",
    bullets: [
      "Developed frontend and backend application features based on business requirements.",
      "Integrated AI APIs into application features.",
      "Contributed to ownership management and organizational hierarchy-related functionality.",
      "Investigated software issues and supported troubleshooting and resolution."
    ],
    lensNotes: {
      all: "Built practical full-stack features, integrated AI APIs, and supported organizational hierarchy and troubleshooting tasks.",
      dev: "Implemented frontend/backend features, integrated AI APIs, and contributed to ownership and hierarchy functionality.",
      qa: "Investigated reported software issues across layers, reproduced problems, and supported timely troubleshooting and fixes.",
      ba: "Worked with organizational hierarchy and ownership requirements to ensure application workflows reflected business structures."
    }
  }
];

const FEATURED_PROJECTS = [
  {
    id: "learning-path-fyp",
    number: "PROJECT 01",
    category: "ANDROID DEVELOPMENT & AI INTEGRATION",
    title: "Personalized Learning Path Recommendation System",
    period: "Oct 2025 – Oct 2026 · Final Year Project (UTAR)",
    shortDesc:
      "Android learning app built with Kotlin, Firebase Auth, Cloud Firestore, and Gemini API — featuring AI-generated summaries/quizzes with a fallback question bank and transparent rule-based level recommendations.",
    tech: ["Kotlin", "Jetpack Compose", "Firebase Auth", "Cloud Firestore", "Gemini API", "Rule-Based Logic"],
    image: "./assets/fyp/dashboard.png",
    gallery: [
      {
        src: "./assets/fyp/dashboard.png",
        label: "Dashboard",
        title: "Learner Dashboard & Course Hub",
        desc: "Jetpack Compose home screen with Continue Learning progress, daily streak tracker, course search, and status filters.",
        type: "mobile"
      },
      {
        src: "./assets/fyp/personalized-path.png",
        label: "Personalized Path",
        title: "Adaptive Personalized Learning Path",
        desc: "Rule-based difficulty progression adapting chapters dynamically (Easy → Medium) based on quiz performance and mastery metrics.",
        type: "mobile"
      },
      {
        src: "./assets/fyp/ai-summary.png",
        label: "AI Summary",
        title: "Gemini API — AI Key Points Summary",
        desc: "AI-generated chapter key ideas via Google Gemini API presented as structured review cards with cached and fallback resilience.",
        type: "mobile"
      },
      {
        src: "./assets/fyp/quiz-result.png",
        label: "Quiz Result",
        title: "Chapter Quiz Evaluation & Targeted Support",
        desc: "Official quiz results tracking attempts (1 of 3), score percentage, next-chapter unlock, and optional targeted practice recommendations.",
        type: "mobile"
      },
      {
        src: "./assets/fyp/course-analysis.png",
        label: "Course Analytics",
        title: "Course Mastery & Topic Analytics",
        desc: "Topic-level mastery breakdown (Needs Practice, Developing, Strong) highlighting weak topics for focused revision.",
        type: "mobile"
      },
      {
        src: "./assets/fyp/system-architecture.png",
        label: "Architecture",
        title: "4-Layer System Architecture",
        desc: "MVVM + Repository architecture connecting Jetpack Compose UI, Personalization & Analytics Business Logic, Firebase Auth/Firestore, and Google Gemini API.",
        type: "diagram"
      }
    ],
    archNodes: ["Kotlin Android App", "Firebase Auth + Firestore", "Gemini API (+ Fallback Bank)", "Rule Engine (<40 / 40–69 / 70+)"],
    visualCaption: "System Workflow Overview",
    githubUrl: "https://github.com/jting0311/PersonalizedLearningPath",
    demoUrl: "",
    details: {
      overview:
        "Honours Final Year Project developing an Android learning application that adapts difficulty levels using quiz performance, learning progress, and attempt history.",
      problem:
        "Static learning apps present the same material to every student regardless of mastery, while purely AI-driven apps risk service failures or unpredictable difficulty jumps.",
      architecture:
        "Native Kotlin Android client backed by Firebase Authentication and Cloud Firestore for user profiles, progress, quiz records, and points, integrated with the Gemini API for dynamic summaries/quizzes and a local/predefined fallback question bank.",
      features: [
        "User authentication and persistent profile/progress management via Firebase Auth & Cloud Firestore.",
        "Quiz functionality with points tracking and attempt history logging.",
        "AI-generated learning summaries and quizzes via Gemini API, protected by a fallback question bank.",
        "Transparent weighted rule-based recommendation algorithm (Quiz 70%, Practice 20%, Attempts 10%) classifying learners into Easy (<40), Medium (40–69), and Hard (≥70)."
      ],
      contributions:
        "Sole developer for the Honours Final Year Project: designed the Firestore data structure, Kotlin UI/logic, Gemini API integration with fallback handling, and rule-based recommendation thresholds.",
      challenges:
        "External AI API responses can fail, time out, or return inconsistent formats. Solved by implementing a deterministic fallback question bank so quizzes remain functional without interruption.",
      testing:
        "Verified authentication flows, Firestore read/write persistence, score-threshold transitions (<40, 40–69, ≥70), and fallback behavior when AI generation is unavailable."
    },
    lenses: {
      dev: [
        "Developed native Android modules in Kotlin using Android Studio, Firebase Authentication, and Cloud Firestore.",
        "Integrated the Gemini API to generate learning summaries and quiz questions dynamically.",
        "Implemented a transparent, deterministic rule-based recommendation engine (not Machine Learning) mapping scores to Easy (<40), Medium (40–69), and Hard (≥70)."
      ],
      qa: [
        "Designed a fallback question bank to guarantee graceful degradation when the Gemini API fails or times out.",
        "Validated boundary values around recommendation thresholds (39 vs. 40, 69 vs. 70) to confirm accurate level transitions.",
        "Checked state consistency across quiz attempts, points accumulation, and Firestore progress updates."
      ],
      ba: [
        "Defined transparent, explainable progression rules (<40 Easy, 40–69 Medium, ≥70 Hard) aligned with learner performance and attempt history.",
        "Structured progress, points, and attempt data so learners can clearly see why a specific difficulty path was recommended.",
        "Balanced AI content generation with predictable rule-based guardrails."
      ]
    }
  },
  {
    id: "double-dqn-game",
    number: "PROJECT 02",
    category: "ARTIFICIAL INTELLIGENCE / REINFORCEMENT LEARNING",
    title: "Double Deep Q-Network (Double DQN) Platform Game",
    period: "Jun 2026 – Sep 2026 · Academic Project",
    shortDesc:
      "Applied the Double DQN reinforcement learning algorithm in Python to a 2D platform game environment to study autonomous agent decision-making.",
    tech: ["Python", "PyTorch", "Double DQN", "Reinforcement Learning"],
    image: "",
    archNodes: ["2D Game State", "Online Q-Network (Action Selection)", "Target Q-Network (Evaluation)", "Agent Policy Update"],
    visualCaption: "Reinforcement Learning Loop Overview (No fabricated metrics shown)",
    githubUrl: "",
    demoUrl: "",
    details: {
      overview:
        "Academic AI project applying the Double Deep Q-Network (Double DQN) algorithm to a 2D platform game to investigate reinforcement learning and autonomous agent decision-making.",
      problem:
        "Standard DQN can overestimate Q-values by using the same network to both select and evaluate the highest-value action, leading to unstable policies in discrete game environments.",
      architecture:
        "Python-based reinforcement learning loop interacting with a 2D platform game environment, decoupling action selection (online network) from action evaluation (target network).",
      features: [
        "Double DQN update mechanism to reduce Q-value overestimation bias.",
        "Episode-based training loop balancing exploration and exploitation.",
        "Autonomous agent navigating platform states and action choices."
      ],
      contributions:
        "Implemented the Double DQN integration with the 2D platform environment and observed agent decision-making across training episodes.",
      challenges:
        "Reinforcement learning agents are sensitive to reward design and exploration schedules; required iterative observation of episode behavior rather than assuming immediate convergence.",
      testing:
        "Observed agent behavior across repeated episodes to evaluate decision consistency. Quantitative training charts are omitted here until verified logs are exported."
    },
    lenses: {
      dev: [
        "Applied Double DQN in Python to decouple action selection and target Q-value evaluation in a 2D platform game.",
        "Structured state-action transitions and episodic training updates for autonomous agent decision-making."
      ],
      qa: [
        "Evaluated repeated agent runs to spot unstable behaviors, boundary edge cases, and policy regressions.",
        "Maintained strict reporting integrity by presenting observed behavior without fabricating benchmark scores."
      ],
      ba: [
        "Translated game objectives into structured state inputs, discrete actions, and reward feedback.",
        "Analyzed trade-offs between exploration and stable policy execution."
      ]
    }
  },
  {
    id: "marker-based-ar",
    number: "PROJECT 03",
    category: "EXTENDED REALITY / UNITY",
    title: "Marker-Based Augmented Reality Experience",
    period: "Jun 2026 – Sep 2026 · Academic Project",
    shortDesc:
      "Built a marker-based Augmented Reality experience in Unity that detects physical markers to overlay interactive 3D objects and animations onto real-world environments.",
    tech: ["Unity", "C#", "Marker-Based AR", "3D Animation"],
    image: "",
    archNodes: ["Camera Feed", "Physical Marker Detection", "Unity AR Tracking", "3D Object & Animation Overlay"],
    visualCaption: "Marker-Based AR Pipeline Overview",
    githubUrl: "",
    demoUrl: "",
    details: {
      overview:
        "Extended Reality coursework project developed in Unity to overlay interactive 3D digital content onto a real-world scene using marker-based tracking.",
      problem:
        "Creating stable, engaging physical-to-digital overlays requires reliable marker detection paired with responsive 3D asset placement and animation playback.",
      architecture:
        "Unity AR scene capturing live camera input, identifying target image markers, anchoring 3D models in real-time space, and triggering animations.",
      features: [
        "Marker-based detection anchoring 3D content onto physical surfaces.",
        "Integrated 3D assets and animations enhancing interactive presentation.",
        "Real-time visual overlay tested across physical camera viewpoints."
      ],
      contributions:
        "Built the Unity marker-based AR scene, configured marker tracking targets, and integrated 3D assets and animations.",
      challenges:
        "Maintaining tracking stability when camera angles or ambient lighting shift; addressed through practical marker testing and positioning adjustments.",
      testing:
        "Tested marker detection responsiveness, 3D alignment, and animation playback across different viewing angles and distances."
    },
    lenses: {
      dev: [
        "Developed a marker-based AR scene in Unity linking physical marker recognition to interactive 3D digital overlays.",
        "Integrated 3D assets and animations to deliver responsive visual interactions."
      ],
      qa: [
        "Tested tracking reliability under varied lighting, viewing angles, and distances to verify alignment stability.",
        "Verified animation triggers and visual behavior when markers enter and exit camera view."
      ],
      ba: [
        "Mapped user interaction steps from scanning a physical marker to viewing animated 3D content.",
        "Scoped 3D assets and animations to meet smooth real-time viewing expectations."
      ]
    }
  }
];

const INDUSTRY_CASE_STUDY = {
  title: "Enterprise Feature Delivery, Ownership Logic & Troubleshooting",
  company: "Asterisk Digital (Nyxhub) · Jun 2025 – Jul 2026",
  disclaimer:
    "NDA-Safe Summary: Focuses strictly on areas I personally contributed to. Confidential company details, customer data, proprietary code, and internal screenshots are excluded.",
  pillars: [
    {
      title: "Ownership & Organizational Hierarchy",
      body: "Contributed to ownership management and hierarchy-related functionality across frontend and backend layers so application behavior reflected organizational structures."
    },
    {
      title: "Business Rule Validation & Leave-Related Logic",
      body: "Contributed to structured data processing, application logic, and validation around business requirements—including supporting leave management-related calculations and rule checks as part of the team."
    },
    {
      title: "AI API Integration & Issue Resolution",
      body: "Integrated AI APIs into application features and supported ongoing software maintenance by investigating issues, troubleshooting root causes, and assisting with defect resolution."
    }
  ],
  lensHighlight: {
    all: "Demonstrates real-world collaboration on production features, API integration, and systematic troubleshooting.",
    dev: "Hands-on contribution across frontend/backend components, AI API integration, and structured application logic.",
    qa: "Practical experience investigating reported issues, tracing unexpected behavior in business rules, and verifying fixes.",
    ba: "Direct exposure to turning business rules and organizational hierarchies into clear, validated application workflows."
  }
};

const ACADEMIC_PROJECTS = [
  {
    title: "Mini Market Management System",
    tech: ["C++"],
    summary: "Console-based academic project covering transaction processing and customer credit tracking.",
    note: "Historical academic coursework · Source archive no longer retained"
  },
  {
    title: "Food Ordering System",
    tech: ["Inistate Low-Code Platform"],
    summary: "Academic workflow application built on the Inistate low-code platform for structured food ordering.",
    note: "Historical academic coursework · Source archive no longer retained"
  },
  {
    title: "E-Library Management System",
    tech: ["MySQL", "Relational DB Design"],
    summary: "Relational database coursework focused on schema design for book catalog and borrowing management.",
    note: "Historical academic coursework · Source archive no longer retained"
  }
];

/* --------------------------------------------------------------------------
   Independent QA Automation Portfolio (SauceDemo UI + DummyJSON API)
   All execution metrics below reflect the real Playwright run on 2026-12-08:
   `npm test` -> 34 passed (12.5s), 0 failed, 0 flaky. 10 manual-only cases Not Run.
   -------------------------------------------------------------------------- */
const QA_PORTFOLIO = {
  executionDate: "2026-12-08",
  durationSeconds: "12.5s",
  environment: "Node.js · Playwright (@playwright/test) · Desktop Chromium",
  metrics: {
    totalTestCases: 44,
    manualOnlyTestCases: 10,
    automatedTestCases: 34, // 21 UI + 13 API
    uiAutomated: 21,
    apiAutomated: 13,
    passed: 34,
    failed: 0,
    blocked: 0,
    notRun: 10
  },
  strategy: {
    objective:
      "Demonstrate practical manual test design and automated UI/API testing for e-commerce workflows using JavaScript, Playwright, Page Object Model, and GitHub Actions CI.",
    scopeIn: [
      "UI Authentication (valid login, invalid username/password, empty fields, locked_out_user, logout)",
      "UI Products Catalog (visibility, sorting A–Z / Z–A / Price Low–High / High–Low, details navigation)",
      "UI Shopping Cart (add single/multiple, remove, cart badge sync, Continue Shopping)",
      "UI Checkout Flow (required field validation, subtotal/tax/total math, order confirmation)",
      "UI Navigation & Route Guard (sidebar menu, logout, blocked direct /inventory.html access)",
      "REST API (DummyJSON Products GET/Search/Simulated POST/PUT/DELETE, Users GET/404, Auth login & /auth/me)"
    ],
    scopeOut: [
      "Performance, load, or stress testing (never claimed)",
      "Security penetration testing (never claimed)",
      "Persistent server-side mutation checks on DummyJSON (documented as simulated responses)"
    ],
    entryCriteria: "Target sites (saucedemo.com & dummyjson.com) reachable; Playwright & Chromium installed; test cases reviewed.",
    exitCriteria: "All automated suites pass cleanly with 0 flakiness, real evidence screenshots captured, and unexecuted manual cases accurately marked Not Run."
  },
  suites: [
    { type: "UI", name: "Authentication", file: "tests/ui/login.spec.js", total: 7, passed: 7, failed: 0, notes: "Valid, invalid, empty, locked_out_user, logout" },
    { type: "UI", name: "Products Catalog", file: "tests/ui/products.spec.js", total: 5, passed: 5, failed: 0, notes: "Visibility, 4 sort orders, product detail navigation" },
    { type: "UI", name: "Shopping Cart", file: "tests/ui/cart.spec.js", total: 4, passed: 4, failed: 0, notes: "Add 1/multiple, remove, badge count, continue shopping" },
    { type: "UI", name: "Checkout Flow", file: "tests/ui/checkout.spec.js", total: 3, passed: 3, failed: 0, notes: "Required fields, subtotal/tax/total math, completion" },
    { type: "UI", name: "Navigation & Session", file: "tests/ui/navigation.spec.js", total: 2, passed: 2, failed: 0, notes: "Sidebar logout & protected route redirect" },
    { type: "API", name: "Products API (DummyJSON)", file: "tests/api/products-api.spec.js", total: 7, passed: 7, failed: 0, notes: "GET, 404, search, simulated POST/PUT/DELETE" },
    { type: "API", name: "Users API (DummyJSON)", file: "tests/api/users-api.spec.js", total: 3, passed: 3, failed: 0, notes: "GET all, GET by ID, invalid ID 404" },
    { type: "API", name: "Auth API (DummyJSON)", file: "tests/api/auth-api.spec.js", total: 3, passed: 3, failed: 0, notes: "Valid login JWT, invalid 400, Bearer /auth/me" }
  ],
  manualCasesSample: [
    { id: "TC-001", module: "Authentication", title: "Successful login with standard_user", script: "login.spec.js (UI-AUTH-01)", status: "Passed" },
    { id: "TC-002", module: "Authentication", title: "Reject invalid username", script: "login.spec.js (UI-AUTH-02)", status: "Passed" },
    { id: "TC-006", module: "Authentication", title: "Block locked_out_user with error banner", script: "login.spec.js (UI-AUTH-06)", status: "Passed" },
    { id: "TC-009", module: "Authentication", title: "Dismiss login error banner with close icon", script: "Manual only", status: "Not Run" },
    { id: "TC-011", module: "Products", title: "Product list displays visible names and prices", script: "products.spec.js (UI-PROD-01)", status: "Passed" },
    { id: "TC-012", module: "Products", title: "Sort products by Price (low to high)", script: "products.spec.js (UI-PROD-02)", status: "Passed" },
    { id: "TC-016", module: "Products", title: "Verify product thumbnails load without broken images", script: "Manual only", status: "Not Run" },
    { id: "TC-019", module: "Shopping Cart", title: "Add multiple products and verify cart badge & list", script: "cart.spec.js (UI-CART-02)", status: "Passed" },
    { id: "TC-023", module: "Shopping Cart", title: "Cart contents persist after browser refresh", script: "Manual only", status: "Not Run" },
    { id: "TC-024", module: "Checkout", title: "Validate required First Name, Last Name, Postal Code", script: "checkout.spec.js (UI-CHK-01)", status: "Passed" },
    { id: "TC-025", module: "Checkout", title: "Verify order overview subtotal + tax = total", script: "checkout.spec.js (UI-CHK-02)", status: "Passed" },
    { id: "TC-026", module: "Checkout", title: "Complete order and display confirmation header", script: "checkout.spec.js (UI-CHK-03)", status: "Passed" },
    { id: "TC-030", module: "Navigation", title: "Direct access to /inventory.html blocked after logout", script: "navigation.spec.js (UI-NAV-02)", status: "Passed" },
    { id: "TC-032", module: "API", title: "GET /products returns 200 and valid schema", script: "products-api.spec.js (API-PROD-01)", status: "Passed" },
    { id: "TC-036", module: "API", title: "POST /products/add returns simulated created object", script: "products-api.spec.js (API-PROD-05)", status: "Passed" },
    { id: "TC-044", module: "API", title: "GET /auth/me validates Bearer accessToken", script: "auth-api.spec.js (API-AUTH-03)", status: "Passed" }
  ],
  evidence: {
    login: [
      { src: "./assets/qa/login-success.png", title: "UI-AUTH-01: Successful Login", desc: "Real Playwright capture after standard_user authentication on /inventory.html." },
      { src: "./assets/qa/login-locked-user.png", title: "UI-AUTH-06: Locked-Out User Error", desc: "Real Playwright capture verifying locked_out_user error banner." }
    ],
    products: [
      { src: "./assets/qa/products-sort-lohi.png", title: "UI-PROD-02: Price Low-to-High Sort", desc: "Real Playwright capture confirming ascending price order ($7.99 to $49.99)." }
    ],
    cart: [
      { src: "./assets/qa/cart-multiple-items.png", title: "UI-CART-02: Multiple Items in Cart", desc: "Real Playwright capture verifying cart badge count (2) and item list on /cart.html." }
    ],
    checkout: [
      { src: "./assets/qa/checkout-overview.png", title: "UI-CHK-02: Checkout Overview & Totals", desc: "Real Playwright capture verifying Item Total + Tax = Total calculation." },
      { src: "./assets/qa/checkout-complete.png", title: "UI-CHK-03: Order Completion", desc: "Real Playwright capture confirming 'Thank you for your order!' screen." }
    ]
  }
};

const SKILL_GROUPS = [
  {
    title: "Programming Languages",
    roles: ["dev", "qa"],
    items: ["JavaScript", "TypeScript", "Java", "Kotlin", "Python", "C#", "C++", "PHP", "SQL"]
  },
  {
    title: "Web Development",
    roles: ["dev"],
    items: ["React", "Node.js", "REST APIs", "HTML", "CSS", "Frontend Development", "Backend Development"]
  },
  {
    title: "Mobile Development",
    roles: ["dev"],
    items: ["Android Studio", "Kotlin", "Firebase Authentication", "Cloud Firestore"]
  },
  {
    title: "AI Integration",
    roles: ["dev", "ba"],
    items: ["Gemini API", "AI API Integration", "Rule-Based Recommendation Logic", "Double DQN / Reinforcement Learning"]
  },
  {
    title: "Database",
    roles: ["dev", "ba", "qa"],
    items: ["MySQL", "Firebase / Firestore"]
  },
  {
    title: "QA & Test Automation",
    roles: ["qa", "dev"],
    items: [
      "Playwright (UI & API Testing)",
      "Page Object Model (POM)",
      "Functional Testing",
      "Test Case Design",
      "Input Validation",
      "Edge-Case Analysis",
      "Troubleshooting & Bug Reporting"
    ]
  },
  {
    title: "Business Analysis",
    roles: ["ba"],
    items: ["Business Rule Modeling", "Requirement Understanding", "Workflow Analysis", "Analytical Thinking"]
  },
  {
    title: "Tools & CI/CD",
    roles: ["dev", "qa", "ba"],
    items: ["Git", "GitHub", "GitHub Actions", "Android Studio", "Unity", "Microsoft Office"]
  }
];

/* --------------------------------------------------------------------------
   State & DOM Helpers
   -------------------------------------------------------------------------- */
let currentRole = "all";
let currentQaTab = "overview";
let currentQaFilter = "all";
let activeModalProject = null;
let activeModalLens = "dev";
let activeModalGalleryIdx = 0;

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

/* --------------------------------------------------------------------------
   Initialization
   -------------------------------------------------------------------------- */
function init() {
  initTheme();
  applySiteConfig();
  bindEvents();
  renderAll();
  renderQaDashboard();
  renderQaTab();

  const yearEl = $("#yearNow");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

function initTheme() {
  const saved = localStorage.getItem("portfolio_theme");
  const theme = saved === "light" || saved === "dark" ? saved : "dark";
  setTheme(theme);
}

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("portfolio_theme", theme);
  const icon = $("#themeIcon");
  if (icon) icon.textContent = theme === "dark" ? "☀️" : "🌙";
}

function applySiteConfig() {
  const locEl = $("#metaLocation");
  if (locEl) locEl.textContent = SITE_CONFIG.location;

  configureOptionalLink(
    $("#heroGithubBtn"),
    SITE_CONFIG.githubUrl,
    "GitHub ↗",
    "GitHub (Configure)",
    "Set SITE_CONFIG.githubUrl in app.js to enable your GitHub profile link."
  );
  configureOptionalLink(
    $("#heroLinkedinBtn"),
    SITE_CONFIG.linkedinUrl,
    "LinkedIn ↗",
    "LinkedIn (Configure)",
    "Set SITE_CONFIG.linkedinUrl in app.js to enable your LinkedIn profile link."
  );
  configureOptionalLink(
    $("#contactGithubLink"),
    SITE_CONFIG.githubUrl,
    "GitHub Profile ↗",
    "GitHub (Configure in app.js)",
    "Set SITE_CONFIG.githubUrl in app.js to link your GitHub profile."
  );
  configureOptionalLink(
    $("#contactLinkedinLink"),
    SITE_CONFIG.linkedinUrl,
    "LinkedIn Profile ↗",
    "LinkedIn (Configure in app.js)",
    "Set SITE_CONFIG.linkedinUrl in app.js to link your LinkedIn profile."
  );

  const resumeBtns = [$("#navResumeBtn"), $("#contactResumeBtn")];
  resumeBtns.forEach((btn) => {
    if (!btn) return;
    if (SITE_CONFIG.resumePdfUrl) {
      btn.setAttribute("href", SITE_CONFIG.resumePdfUrl);
      btn.setAttribute("target", "_blank");
      btn.setAttribute("rel", "noopener noreferrer");
      btn.setAttribute("download", "");
    } else {
      btn.setAttribute("href", "#contact");
      btn.addEventListener("click", (e) => {
        if (!SITE_CONFIG.resumePdfUrl) {
          e.preventDefault();
          showToast("Resume PDF not linked yet: place your PDF in assets/ and set SITE_CONFIG.resumePdfUrl in app.js.");
          $("#contact").scrollIntoView({ behavior: "smooth" });
        }
      });
    }
  });
}

function configureOptionalLink(el, url, activeText, placeholderText, toastMessage) {
  if (!el) return;
  if (url) {
    el.style.display = "";
    el.href = url;
    el.textContent = activeText;
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  } else {
    el.style.display = "none";
  }
}

/* --------------------------------------------------------------------------
   Render Functions
   -------------------------------------------------------------------------- */
function renderAll() {
  renderHeroLens();
  renderExperiences();
  renderFeaturedProjects();
  renderIndustryCaseStudy();
  renderAcademicProjects();
  renderSkills();
}

function renderHeroLens() {
  const lens = ROLE_LENSES[currentRole];
  document.body.dataset.roleLens = currentRole;
  $("#heroRoleHeadline").innerHTML = lens.headline;
  $("#heroRoleSummary").textContent = lens.summary;
  $("#lensFocusTag").textContent = lens.focusTag;
  $("#lensFocusText").textContent = lens.focusText;
  $("#projectsLensLabel").textContent = lens.label;

  $$(".role-tab").forEach((tab) => {
    const isActive = tab.dataset.role === currentRole;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });
}

function renderExperiences() {
  const container = $("#experienceList");
  const lensLabel = ROLE_LENSES[currentRole].label;

  container.innerHTML = EXPERIENCES.map((exp) => {
    const bulletsHtml = exp.bullets.map((b) => `<li>${b}</li>`).join("");
    const callout = exp.lensNotes[currentRole];
    return `
      <article class="card exp-card">
        <div class="exp-top">
          <div>
            <h3>${exp.title}</h3>
            <p class="org">${exp.company} · <span class="mono-label">${exp.badge}</span></p>
          </div>
          <span class="date-badge">${exp.period}</span>
        </div>
        <ul class="bullet-list">${bulletsHtml}</ul>
        <div class="role-callout">
          <strong>${lensLabel} Perspective:</strong>${callout}
        </div>
      </article>
    `;
  }).join("");
}

function renderFeaturedProjects() {
  const container = $("#projectsGrid");
  const previewLensKey = currentRole === "all" ? "dev" : currentRole;
  const previewLensTitle =
    previewLensKey === "dev"
      ? "SE / Developer Highlight"
      : previewLensKey === "qa"
        ? "QA & Validation Highlight"
        : "BA & Business Logic Highlight";

  container.innerHTML = FEATURED_PROJECTS.map((proj) => {
    const mobileScreens = (proj.gallery || []).filter((g) => g.type === "mobile").slice(0, 3);
    const visualHtml =
      mobileScreens.length >= 3
        ? `<div class="thumb-showcase" aria-hidden="true">
             ${mobileScreens
               .map(
                 (item, i) => `
               <div class="phone-frame ${i === 1 ? "phone-frame-center" : ""}">
                 <img src="${item.src}" alt="${item.title}" loading="lazy" />
               </div>`
               )
               .join("")}
           </div>
           <div class="thumb-showcase-meta">
             <span class="thumb-badge">${proj.gallery.length} Visuals · App UI + Architecture</span>
             <span class="thumb-hint">Click to inspect gallery</span>
           </div>`
        : proj.image
          ? `<img src="${proj.image}" alt="${proj.title} screenshot" loading="lazy" />`
          : `<span class="thumb-badge">${proj.number} · ARCHITECTURE SUMMARY</span>
             <div class="arch-flow">${proj.archNodes
               .map((node, idx) =>
                 idx < proj.archNodes.length - 1
                   ? `<span class="arch-node">${node}</span><span class="arch-arrow">→</span>`
                   : `<span class="arch-node">${node}</span>`
               )
               .join("")}</div>
             <p class="thumb-hint">${proj.visualCaption}</p>`;

    const chipsHtml = proj.tech.map((t) => `<span class="chip">${t}</span>`).join("");
    const highlightLine = proj.lenses[previewLensKey][0];

    return `
      <article class="card project-card" data-project-id="${proj.id}" tabindex="0" role="button" aria-label="Open case study for ${proj.title}">
        <div class="project-thumb">${visualHtml}</div>
        <div class="project-header">
          <span class="mono-label">${proj.number} · ${proj.category}</span>
          <h3>${proj.title}</h3>
        </div>
        <p class="project-summary">${proj.shortDesc}</p>
        <div class="project-lens-box">
          <span class="lens-pill">${previewLensTitle}</span>
          <div>${highlightLine}</div>
        </div>
        <div class="chip-row">${chipsHtml}</div>
        <div class="project-footer">
          <span class="muted-text" style="margin:0;font-size:0.78rem;">${proj.period}</span>
          <span class="link-action">Inspect Case Study →</span>
        </div>
      </article>
    `;
  }).join("");

  $$(".project-card").forEach((card) => {
    const open = () => openProjectModal(card.dataset.projectId);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

function renderIndustryCaseStudy() {
  const container = $("#industryCaseStudyContainer");
  const cs = INDUSTRY_CASE_STUDY;
  const lensLabel = ROLE_LENSES[currentRole].label;

  container.innerHTML = `
    <article class="card industry-card">
      <div class="exp-top" style="margin-bottom:0;">
        <div>
          <h4 style="margin:0;font-size:1.1rem;">${cs.title}</h4>
          <p class="org">${cs.company}</p>
        </div>
        <span class="date-badge">NDA-Safe Overview</span>
      </div>
      <p class="muted-text" style="margin:0;">${cs.disclaimer}</p>
      <div class="industry-pillars">
        ${cs.pillars
          .map(
            (p) => `
          <div class="pillar-box">
            <h4>${p.title}</h4>
            <p>${p.body}</p>
          </div>`
          )
          .join("")}
      </div>
      <div class="role-callout" style="margin-top:0;">
        <strong>${lensLabel} Relevance:</strong>${cs.lensHighlight[currentRole]}
      </div>
    </article>
  `;
}

function renderAcademicProjects() {
  const container = $("#academicProjectsGrid");
  container.innerHTML = ACADEMIC_PROJECTS.map(
    (proj) => `
    <article class="card academic-card">
      <h4>${proj.title}</h4>
      <div class="chip-row">
        ${proj.tech.map((t) => `<span class="chip">${t}</span>`).join("")}
      </div>
      <p>${proj.summary}</p>
      <div class="archive-note">${proj.note}</div>
    </article>`
  ).join("");
}

function renderSkills() {
  const container = $("#skillsGrid");
  container.innerHTML = SKILL_GROUPS.map((group) => {
    const emphasized = currentRole !== "all" && group.roles.includes(currentRole);
    const chipsHtml = group.items.map((item) => `<span class="chip">${item}</span>`).join("");
    return `
      <article class="card skill-card ${emphasized ? "emphasized" : ""}">
        <div class="skill-card-head">
          <h3>${group.title}</h3>
          ${emphasized ? `<span class="relevance-tag">Key for ${ROLE_LENSES[currentRole].label}</span>` : ""}
        </div>
        <div class="chip-row">${chipsHtml}</div>
      </article>
    `;
  }).join("");
}

/* --------------------------------------------------------------------------
   QA Automation Dashboard & 10-Tab Workspace Renderer
   -------------------------------------------------------------------------- */
function renderQaDashboard() {
  const m = QA_PORTFOLIO.metrics;
  const executed = m.passed + m.failed + m.blocked;
  const passRate = executed > 0 ? ((m.passed / executed) * 100).toFixed(1) + "%" : "Pending";
  const automationCoverage = ((m.automatedTestCases / m.totalTestCases) * 100).toFixed(1) + "%";

  const statusEl = $("#qaOverallStatus");
  if (statusEl) {
    statusEl.textContent = `Verified Run (${QA_PORTFOLIO.executionDate}): ${m.passed} / ${executed} Automated Passed`;
  }

  const dash = $("#qaDashboard");
  if (!dash) return;
  dash.innerHTML = `
    <div class="qa-metric-card">
      <span class="qa-metric-num">${m.totalTestCases}</span>
      <span class="qa-metric-label">Total Designed Test Cases</span>
      <span class="qa-metric-sub">${m.automatedTestCases} Automated · ${m.manualOnlyTestCases} Manual-Only</span>
    </div>
    <div class="qa-metric-card">
      <span class="qa-metric-num">${m.automatedTestCases}</span>
      <span class="qa-metric-label">Automated Test Cases</span>
      <span class="qa-metric-sub">${m.uiAutomated} UI (SauceDemo) + ${m.apiAutomated} API (DummyJSON)</span>
    </div>
    <div class="qa-metric-card metric-accent">
      <span class="qa-metric-num">${automationCoverage}</span>
      <span class="qa-metric-label">Automation Coverage</span>
      <span class="qa-metric-sub">${m.automatedTestCases} automated / ${m.totalTestCases} total designed</span>
    </div>
    <div class="qa-metric-card metric-success">
      <span class="qa-metric-num">${m.passed}</span>
      <span class="qa-metric-label">Passed (Actual Run)</span>
      <span class="qa-metric-sub">0 flaky · ${QA_PORTFOLIO.durationSeconds} total runtime</span>
    </div>
    <div class="qa-metric-card">
      <span class="qa-metric-num">${m.failed} / ${m.blocked} / ${m.notRun}</span>
      <span class="qa-metric-label">Failed / Blocked / Not Run</span>
      <span class="qa-metric-sub">${m.notRun} manual-only cases pending manual run</span>
    </div>
    <div class="qa-metric-card metric-success">
      <span class="qa-metric-num">${passRate}</span>
      <span class="qa-metric-label">Pass Rate (Executed)</span>
      <span class="qa-metric-sub">${m.passed} passed / ${executed} executed tests</span>
    </div>
  `;
}

function renderQaTab() {
  $$(".qa-tab").forEach((tab) => {
    const active = tab.dataset.qaTab === currentQaTab;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  const panel = $("#qaPanel");
  const m = QA_PORTFOLIO.metrics;

  if (currentQaTab === "overview") {
    panel.innerHTML = `
      <div class="qa-grid-2">
        <div class="qa-box">
          <h4>30-Second Recruiter Summary</h4>
          <ul>
            <li><strong>What I Tested:</strong> E-commerce UI flows on <code>saucedemo.com</code> (Auth, Products, Cart, Checkout, Session) and REST API endpoints on <code>dummyjson.com</code> (Products, Users, Auth).</li>
            <li><strong>Tech Stack:</strong> JavaScript, Node.js, Playwright Test Runner, Playwright APIRequestContext, Page Object Model (POM), GitHub Actions CI.</li>
            <li><strong>What I Automated:</strong> 34 automated tests (21 UI + 13 API) covering 77.3% of the 44 designed test cases.</li>
            <li><strong>Testing Types Performed:</strong> Manual test case design, functional UI automation, negative/edge-case validation, REST API schema &amp; status testing, CI regression execution.</li>
          </ul>
        </div>
        <div class="qa-box">
          <h4>Framework Architecture</h4>
          <pre class="code-block">qa-automation-portfolio/
├── .github/workflows/playwright.yml
├── pages/        (LoginPage, ProductsPage, CartPage, CheckoutPage)
├── tests/ui/     (login, products, cart, checkout, navigation)
├── tests/api/    (products-api, users-api, auth-api)
├── test-data/    (users.js)
├── docs/         (test-plan, scenarios, 44 cases, bugs, summary)
└── evidence/     (real Playwright execution screenshots)</pre>
        </div>
      </div>
    `;
    return;
  }

  if (currentQaTab === "strategy") {
    panel.innerHTML = `
      <div class="qa-notice">
        <strong>Transparency Note:</strong> This is an independent QA Automation project—separate from my software developer internship/part-time work. Performance and security penetration testing are explicitly out of scope and never claimed.
      </div>
      <div class="qa-grid-2">
        <div class="qa-box">
          <h4>Objectives &amp; Criteria</h4>
          <p>${QA_PORTFOLIO.strategy.objective}</p>
          <h4 style="margin-top:0.9rem;">Entry &amp; Exit Criteria</h4>
          <ul>
            <li><strong>Entry:</strong> ${QA_PORTFOLIO.strategy.entryCriteria}</li>
            <li><strong>Exit:</strong> ${QA_PORTFOLIO.strategy.exitCriteria}</li>
          </ul>
        </div>
        <div class="qa-box">
          <h4>In Scope</h4>
          <ul>${QA_PORTFOLIO.strategy.scopeIn.map((i) => `<li>${i}</li>`).join("")}</ul>
          <h4 style="margin-top:0.9rem;">Out of Scope &amp; Limitations</h4>
          <ul>${QA_PORTFOLIO.strategy.scopeOut.map((i) => `<li>${i}</li>`).join("")}</ul>
        </div>
      </div>
    `;
    return;
  }

  if (currentQaTab === "manual") {
    const filtered =
      currentQaFilter === "all"
        ? QA_PORTFOLIO.manualCasesSample
        : QA_PORTFOLIO.manualCasesSample.filter((tc) => tc.status === currentQaFilter);

    panel.innerHTML = `
      <p class="muted-text" style="margin:0 0 0.8rem;">
        Showing key sample cases from the <strong>44 documented test cases</strong> in <code>qa-automation-portfolio/docs/test-cases.md</code>. Only tests executed via Playwright are marked Passed; unexecuted manual-only cases remain Not Run.
      </p>
      <div class="qa-filter-bar">
        <button type="button" class="qa-filter-btn ${currentQaFilter === "all" ? "active" : ""}" data-qa-filter="all">All Samples (${QA_PORTFOLIO.manualCasesSample.length})</button>
        <button type="button" class="qa-filter-btn ${currentQaFilter === "Passed" ? "active" : ""}" data-qa-filter="Passed">Passed (Automated)</button>
        <button type="button" class="qa-filter-btn ${currentQaFilter === "Not Run" ? "active" : ""}" data-qa-filter="Not Run">Not Run (Manual Only)</button>
      </div>
      <div class="qa-table-wrap">
        <table class="qa-table">
          <thead>
            <tr>
              <th>TC ID</th>
              <th>Module</th>
              <th>Test Title</th>
              <th>Automation Mapping</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${filtered
              .map(
                (tc) => `
              <tr>
                <td><code>${tc.id}</code></td>
                <td>${tc.module}</td>
                <td>${tc.title}</td>
                <td><code>${tc.script}</code></td>
                <td><span class="status-badge ${tc.status === "Passed" ? "status-pass" : "status-pending"}">${tc.status}</span></td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;

    $$(".qa-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentQaFilter = btn.dataset.qaFilter;
        renderQaTab();
      });
    });
    return;
  }

  if (currentQaTab === "ui") {
    panel.innerHTML = `
      <div class="qa-grid-2">
        <div class="qa-box">
          <h4>Page Object Model (POM) — LoginPage.js</h4>
          <p class="muted-text">Stable <code>data-test</code> selectors separated from test assertions.</p>
          <pre class="code-block">class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorBanner = page.locator('[data-test="error"]');
  }

  async login(username, password) {
    if (username !== '') await this.usernameInput.fill(username);
    if (password !== '') await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}</pre>
        </div>
        <div class="qa-box">
          <h4>Checkout Verification — checkout.spec.js</h4>
          <p class="muted-text">Verifies subtotal sum and tax + subtotal = grand total.</p>
          <pre class="code-block">test('UI-CHK-02: Verifies order overview and item total', async ({ page }) =&gt; {
  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.fillCustomerInfo(CHECKOUT_CUSTOMER.valid);
  await checkoutPage.continueToOverview();

  const expectedSum = await checkoutPage.getOverviewItemPriceSum();
  const subtotal = await checkoutPage.getDisplayedSubtotal();
  const tax = await checkoutPage.getDisplayedTax();
  const total = await checkoutPage.getDisplayedTotal();

  expect(subtotal).toBeCloseTo(expectedSum, 2);
  expect(total).toBeCloseTo(subtotal + tax, 2);
});</pre>
        </div>
      </div>
      <div class="qa-box" style="margin-top:1rem;">
        <h4>Real Flakiness Fix Applied During Execution</h4>
        <p>During the initial run, <code>UI-PROD-01</code> flaked once because <code>locator.count()</code> does not auto-wait while product cards mount. Adding <code>await expect(productsPage.inventoryItems.first()).toBeVisible()</code> eliminated the race condition (34/34 passed, 0 flaky on re-run).</p>
      </div>
    `;
    return;
  }

  if (currentQaTab === "api") {
    panel.innerHTML = `
      <div class="qa-notice">
        <strong>DummyJSON API Behavior Note:</strong> Per DummyJSON documentation, write endpoints (<code>POST /products/add</code>, <code>PUT /products/1</code>, <code>DELETE /products/1</code>) return simulated JSON responses and do not permanently persist changes server-side.
      </div>
      <div class="qa-grid-2">
        <div class="qa-box">
          <h4>Covered Endpoints (13 Automated Tests)</h4>
          <ul>
            <li><code>GET /products</code>, <code>GET /products/1</code>, <code>GET /products/999999</code> (404), <code>GET /products/search?q=phone</code></li>
            <li><code>POST /products/add</code>, <code>PUT /products/1</code>, <code>DELETE /products/1</code> (simulated CRUD payload validation)</li>
            <li><code>GET /users</code>, <code>GET /users/1</code>, <code>GET /users/999999</code> (404)</li>
            <li><code>POST /auth/login</code> (valid JWT &amp; invalid 400), <code>GET /auth/me</code> (Bearer token validation)</li>
          </ul>
        </div>
        <div class="qa-box">
          <h4>Auth Token Flow — auth-api.spec.js</h4>
          <pre class="code-block">test('API-AUTH-03: /auth/me validates bearer token', async ({ request }) =&gt; {
  const loginRes = await request.post(\`\${BASE_URL}/auth/login\`, {
    data: DUMMYJSON_CONFIG.validAuth,
  });
  expect(loginRes.status()).toBe(200);
  const { accessToken } = await loginRes.json();

  const meRes = await request.get(\`\${BASE_URL}/auth/me\`, {
    headers: { Authorization: \`Bearer \${accessToken}\` },
  });
  expect(meRes.status()).toBe(200);
});</pre>
        </div>
      </div>
    `;
    return;
  }

  if (currentQaTab === "execution") {
    panel.innerHTML = `
      <div class="qa-table-wrap">
        <table class="qa-table">
          <thead>
            <tr>
              <th>Layer</th>
              <th>Suite</th>
              <th>Spec File</th>
              <th>Passed / Total</th>
              <th>Coverage Notes</th>
            </tr>
          </thead>
          <tbody>
            ${QA_PORTFOLIO.suites
              .map(
                (s) => `
              <tr>
                <td><span class="chip">${s.type}</span></td>
                <td><strong>${s.name}</strong></td>
                <td><code>${s.file}</code></td>
                <td><span class="status-badge status-pass">${s.passed} / ${s.total} Passed</span></td>
                <td>${s.notes}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
      <div class="qa-grid-2" style="margin-top:1rem;">
        <div class="qa-box">
          <h4>Commands Verified</h4>
          <pre class="code-block">npm test           # 34 passed (12.5s), 0 failed
npm run test:ui    # 21 UI tests (SauceDemo)
npm run test:api   # 13 API tests (DummyJSON)
npm run report     # Opens Playwright HTML Report</pre>
        </div>
        <div class="qa-box">
          <h4>GitHub Actions CI Workflow</h4>
          <p>Configured in <code>.github/workflows/playwright.yml</code> to run automatically on <code>push</code> and <code>pull_request</code> using Node.js 20, uploading <code>playwright-report/</code>, <code>test-results/</code>, and <code>evidence/</code> as artifacts.</p>
        </div>
      </div>
    `;
    return;
  }

  if (currentQaTab === "bugs") {
    panel.innerHTML = `
      <div class="qa-notice">
        <strong>Defect Log Status — 0 Confirmed Defects:</strong> No unexpected defects were discovered during execution of <code>standard_user</code> flows on SauceDemo or documented endpoints on DummyJSON. No bugs are fabricated.
      </div>
      <div class="qa-box">
        <h4>Structured Bug Report Template (docs/bug-reports.md)</h4>
        <ul>
          <li><strong>Bug ID &amp; Title:</strong> Module-prefixed concise summary of observed failure.</li>
          <li><strong>Environment &amp; Preconditions:</strong> OS, Browser, Viewport, URL, Account.</li>
          <li><strong>Steps to Reproduce:</strong> Deterministic numbered steps.</li>
          <li><strong>Expected vs. Actual Result:</strong> Clear factual comparison.</li>
          <li><strong>Severity, Priority, Status &amp; Evidence:</strong> Attached screenshot, Playwright trace, or API payload.</li>
        </ul>
      </div>
    `;
    return;
  }

  if (currentQaTab === "evidence") {
    const renderCards = (items) =>
      `<div class="evidence-grid">${items
        .map(
          (item) => `
        <figure class="evidence-card" style="margin:0;">
          <img src="${item.src}" alt="${item.title}" loading="lazy" />
          <figcaption class="evidence-caption">
            <strong>${item.title}</strong>
            <span>${item.desc}</span>
          </figcaption>
        </figure>`
        )
        .join("")}</div>`;

    panel.innerHTML = `
      <p class="muted-text" style="margin:0 0 1rem;">
        All screenshots below were genuinely captured during Playwright test execution on <strong>${QA_PORTFOLIO.executionDate}</strong>.
      </p>
      <div class="evidence-group">
        <h4>Login</h4>
        ${renderCards(QA_PORTFOLIO.evidence.login)}
      </div>
      <div class="evidence-group">
        <h4>Products</h4>
        ${renderCards(QA_PORTFOLIO.evidence.products)}
      </div>
      <div class="evidence-group">
        <h4>Shopping Cart</h4>
        ${renderCards(QA_PORTFOLIO.evidence.cart)}
      </div>
      <div class="evidence-group">
        <h4>Checkout</h4>
        ${renderCards(QA_PORTFOLIO.evidence.checkout)}
      </div>
      <div class="qa-grid-2">
        <div class="qa-box">
          <h4>API Testing Evidence</h4>
          <p>13 DummyJSON API tests (Products, Users, Auth) verified via Playwright <code>request</code> fixture and logged in <code>test-results/results.json</code> and Playwright HTML Report (no UI browser screenshot required for headless REST calls).</p>
        </div>
        <div class="qa-box">
          <h4>Failed Test Screenshots</h4>
          <p><strong>0 failed test screenshots</strong> on the verified run (34/34 passed). Playwright is configured with <code>screenshot: 'only-on-failure'</code> and <code>video: 'retain-on-failure'</code> so any future failure automatically captures visual evidence.</p>
        </div>
      </div>
    `;
    return;
  }

  if (currentQaTab === "summary") {
    panel.innerHTML = `
      <div class="qa-grid-2">
        <div class="qa-box">
          <h4>Execution Summary (${QA_PORTFOLIO.executionDate})</h4>
          <ul>
            <li><strong>Total Designed Cases:</strong> ${m.totalTestCases} (${m.automatedTestCases} Automated · ${m.manualOnlyTestCases} Manual-Only)</li>
            <li><strong>Executed / Passed / Failed / Blocked:</strong> 34 / 34 / 0 / 0</li>
            <li><strong>Not Run:</strong> ${m.notRun} manual-only test cases</li>
            <li><strong>Pass Rate (Executed):</strong> 100.0% (34 / 34)</li>
            <li><strong>Automation Coverage:</strong> 77.3% (34 automated / 44 total designed)</li>
            <li><strong>Confirmed Defects:</strong> 0</li>
          </ul>
        </div>
        <div class="qa-box">
          <h4>Limitations &amp; Final Assessment</h4>
          <ul>
            <li>DummyJSON write operations are simulated and non-persistent.</li>
            <li>10 manual-only UI polish checks remain Not Run until manual exploratory sign-off.</li>
            <li>Core e-commerce UI journeys and REST API contracts are stably automated with POM, real evidence, HTML reporting, and GitHub Actions CI.</li>
          </ul>
        </div>
      </div>
    `;
    return;
  }

  if (currentQaTab === "github") {
    const repoBase = SITE_CONFIG.qaRepoUrl ? SITE_CONFIG.qaRepoUrl.replace(/\/$/, "") : "";
    const makeLink = (subpath, label) => {
      if (repoBase) {
        return `<a class="btn btn-secondary btn-sm" href="${repoBase}${subpath}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
      }
      return `<span class="chip">Configure SITE_CONFIG.qaRepoUrl in app.js</span>`;
    };

    panel.innerHTML = `
      <div class="qa-notice">
        <strong>Repository Placeholder Policy:</strong> No repository URL is invented. Once you push <code>C:\\Users\\USER\\qa-automation-portfolio</code> to GitHub, set <code>SITE_CONFIG.qaRepoUrl</code> in <code>app.js</code> to activate all four links below automatically.
      </div>
      <div class="repo-grid">
        <div class="repo-card">
          <h4>QA Project Repository</h4>
          <p>Full Playwright JavaScript project with POM, UI tests, API tests, and CI workflow.</p>
          <div>${makeLink("", "Open Repository")}</div>
        </div>
        <div class="repo-card">
          <h4>README &amp; Setup Guide</h4>
          <p>Beginner-friendly commands for installing dependencies, running tests, and opening HTML reports.</p>
          <div>${makeLink("/blob/main/README.md", "Read README.md")}</div>
        </div>
        <div class="repo-card">
          <h4>Automated Test Source Code</h4>
          <p>Page Objects (<code>pages/</code>), SauceDemo UI specs (<code>tests/ui/</code>), and DummyJSON API specs (<code>tests/api/</code>).</p>
          <div>${makeLink("/tree/main/tests", "Browse tests/")}</div>
        </div>
        <div class="repo-card">
          <h4>QA Documentation &amp; Reports</h4>
          <p>Test Plan, Test Scenarios, 44 Test Cases, Bug Report Template, and Execution Summary (<code>docs/</code>).</p>
          <div>${makeLink("/tree/main/docs", "Browse docs/")}</div>
        </div>
      </div>
    `;
  }
}

/* --------------------------------------------------------------------------
   Project Case Study Modal
   -------------------------------------------------------------------------- */
function openProjectModal(projectId) {
  const proj = FEATURED_PROJECTS.find((p) => p.id === projectId);
  if (!proj) return;

  activeModalProject = proj;
  activeModalLens = currentRole === "all" ? "dev" : currentRole;
  activeModalGalleryIdx = 0;

  $("#modalCategory").textContent = `${proj.number} · ${proj.category}`;
  $("#modalTitle").textContent = proj.title;
  $("#modalPeriod").textContent = proj.period;

  renderModalMedia();

  const d = proj.details;
  $("#modalDetailsGrid").innerHTML = `
    <div class="detail-block full-span">
      <h4>Overview</h4>
      <p>${d.overview}</p>
    </div>
    <div class="detail-block">
      <h4>Problem Statement</h4>
      <p>${d.problem}</p>
    </div>
    <div class="detail-block">
      <h4>System Architecture</h4>
      <p>${d.architecture}</p>
    </div>
    <div class="detail-block full-span">
      <h4>Key Features</h4>
      <ul>${d.features.map((f) => `<li>${f}</li>`).join("")}</ul>
    </div>
    <div class="detail-block">
      <h4>My Contributions</h4>
      <p>${d.contributions}</p>
    </div>
    <div class="detail-block">
      <h4>Challenges &amp; Solutions</h4>
      <p>${d.challenges}</p>
    </div>
    <div class="detail-block full-span">
      <h4>Testing &amp; Validation</h4>
      <p>${d.testing}</p>
    </div>
  `;

  $("#modalTech").innerHTML = proj.tech.map((t) => `<span class="chip">${t}</span>`).join("");

  const links = [];
  if (proj.githubUrl) {
    links.push(
      `<a class="btn btn-secondary btn-sm" href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer">View Source on GitHub ↗</a>`
    );
  } else {
    links.push(`<span class="chip">Academic project · Source available upon request</span>`);
  }
  if (proj.demoUrl) {
    links.push(
      `<a class="btn btn-primary btn-sm" href="${proj.demoUrl}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`
    );
  }
  $("#modalLinks").innerHTML = links.join("");

  renderModalLens();

  const modal = $("#projectModal");
  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function renderModalMedia() {
  const container = $("#modalMedia");
  if (!container || !activeModalProject) return;
  const proj = activeModalProject;

  if (proj.gallery && proj.gallery.length > 0) {
    const total = proj.gallery.length;
    const idx = ((activeModalGalleryIdx % total) + total) % total;
    activeModalGalleryIdx = idx;
    const item = proj.gallery[idx];
    const stageClass = item.type === "diagram" ? "gallery-stage is-diagram" : "gallery-stage is-mobile";

    container.innerHTML = `
      <div class="modal-gallery">
        <div class="${stageClass}">
          <button type="button" class="gallery-nav gallery-prev" aria-label="Previous visual">‹</button>
          <a class="gallery-img-link" href="${item.src}" target="_blank" rel="noopener noreferrer" title="Open full size in new tab">
            <img src="${item.src}" alt="${item.title}" />
          </a>
          <button type="button" class="gallery-nav gallery-next" aria-label="Next visual">›</button>
        </div>
        <div class="gallery-caption-bar">
          <div>
            <div class="gallery-caption-title">
              <span class="mono-label">${idx + 1} / ${total} · ${item.type === "diagram" ? "ARCHITECTURE DIAGRAM" : "APP SCREENSHOT"}</span>
              <strong>${item.title}</strong>
            </div>
            <p class="gallery-caption-desc">${item.desc}</p>
          </div>
          <a class="btn btn-ghost btn-sm" href="${item.src}" target="_blank" rel="noopener noreferrer">Full Size ↗</a>
        </div>
        <div class="gallery-thumbs" role="tablist" aria-label="Project visuals">
          ${proj.gallery
            .map(
              (g, i) => `
            <button type="button" class="gallery-thumb-btn ${i === idx ? "active" : ""}" data-gallery-idx="${i}" role="tab" aria-selected="${i === idx}">
              <span class="gallery-thumb-preview ${g.type === "diagram" ? "is-diagram" : ""}">
                <img src="${g.src}" alt="${g.label}" loading="lazy" />
              </span>
              <span class="gallery-thumb-label">${g.label}</span>
            </button>`
            )
            .join("")}
        </div>
      </div>
    `;

    container.querySelector(".gallery-prev").addEventListener("click", () => {
      activeModalGalleryIdx = (activeModalGalleryIdx - 1 + total) % total;
      renderModalMedia();
    });
    container.querySelector(".gallery-next").addEventListener("click", () => {
      activeModalGalleryIdx = (activeModalGalleryIdx + 1) % total;
      renderModalMedia();
    });
    container.querySelectorAll(".gallery-thumb-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeModalGalleryIdx = Number(btn.dataset.galleryIdx);
        renderModalMedia();
      });
    });
    return;
  }

  container.innerHTML = proj.image
    ? `<img src="${proj.image}" alt="${proj.title} screenshot" />`
    : `<span class="thumb-badge">ARCHITECTURE / WORKFLOW SUMMARY</span>
       <div class="arch-flow">${proj.archNodes
         .map((node, idx) =>
           idx < proj.archNodes.length - 1
             ? `<span class="arch-node">${node}</span><span class="arch-arrow">→</span>`
             : `<span class="arch-node">${node}</span>`
         )
         .join("")}</div>
       <p class="thumb-hint">${proj.visualCaption}</p>`;
}

function renderModalLens() {
  if (!activeModalProject) return;
  $$(".modal-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.modalLens === activeModalLens);
  });
  const bullets = activeModalProject.lenses[activeModalLens] || [];
  $("#modalLensPanel").innerHTML = `<ul>${bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`;
}

function closeProjectModal() {
  const modal = $("#projectModal");
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  activeModalProject = null;
}

/* --------------------------------------------------------------------------
   Event Listeners & Utilities
   -------------------------------------------------------------------------- */
function bindEvents() {
  $("#themeToggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setTheme(next);
  });

  $$(".role-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      currentRole = tab.dataset.role;
      renderAll();
    });
  });

  $$(".qa-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      currentQaTab = tab.dataset.qaTab;
      renderQaTab();
    });
  });

  $$(".modal-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeModalLens = tab.dataset.modalLens;
      renderModalLens();
    });
  });

  $("#closeModalBtn").addEventListener("click", closeProjectModal);
  $("#projectModal").addEventListener("click", (e) => {
    if (e.target === $("#projectModal")) closeProjectModal();
  });

  document.addEventListener("keydown", (e) => {
    if ($("#projectModal").hidden) return;
    if (e.key === "Escape") {
      closeProjectModal();
    } else if (activeModalProject && activeModalProject.gallery && activeModalProject.gallery.length > 1) {
      if (e.key === "ArrowRight") {
        activeModalGalleryIdx = (activeModalGalleryIdx + 1) % activeModalProject.gallery.length;
        renderModalMedia();
      } else if (e.key === "ArrowLeft") {
        activeModalGalleryIdx =
          (activeModalGalleryIdx - 1 + activeModalProject.gallery.length) % activeModalProject.gallery.length;
        renderModalMedia();
      }
    }
  });

  $("#copyEmailBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      showToast(`Copied ${SITE_CONFIG.email} to clipboard.`);
    } catch {
      showToast(`Email: ${SITE_CONFIG.email}`);
    }
  });

  const mobileBtn = $("#mobileMenuBtn");
  const mobileNav = $("#mobileNav");
  mobileBtn.addEventListener("click", () => {
    const isHidden = mobileNav.hidden;
    mobileNav.hidden = !isHidden;
    mobileBtn.setAttribute("aria-expanded", String(isHidden));
  });

  $$("#mobileNav a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      mobileBtn.setAttribute("aria-expanded", "false");
    });
  });
}

let toastTimer = null;
function showToast(message) {
  const el = $("#copyToast");
  if (!el) return;
  el.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.textContent = "";
  }, 5000);
}

document.addEventListener("DOMContentLoaded", init);
