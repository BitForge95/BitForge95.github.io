// Single verified data source for Charan Sai Guttula's portfolio.
// Every date, URL, metric, coursework item, and hardware/software component here
// is strictly locked to verified repo artifacts, profile_facts.json, public/resume.pdf,
// or explicit user specifications.
//
// TODO items for missing optional/pending external URLs:
// - TODO: Add standalone GitHub repo URL for `resume-studio` if extracted out of `Multi-agent-Job-applying-Agent-`.
// - TODO: Add public repository or IPR filing reference URL for `smart-crop-protection` once disclosed.
// - TODO: Add public GitHub repository URLs for `ascon-aead128`, `medicinal-plant-classification`, and `fusion-6-dept` when public.

export const PORTFOLIO = {
  identity: {
    name: "Charan Sai Guttula",
    shortName: "Charan Sai",
    monogram: "CSG",
    affiliation: "B.Tech CSE, IIITDM Jabalpur · Class of 2028",
    status: "Open to 2027 SWE / Systems / AI Internships",
    positioning:
      "Systems and AI engineer building serverless backends, local-first developer tooling, and low-level security & data pipelines.",
    subPositioning:
      "Open-source core contributor in the INCF & Neurobagel ecosystems. Focused on clear failure boundaries, deterministic verification, and measurable runtime behavior.",
    email: "guttulacharansai@gmail.com",
    links: {
      resume: `${process.env.PUBLIC_URL || ""}/resume.pdf`,
      github: "https://github.com/BitForge95",
      linkedin: "https://www.linkedin.com/in/charansai-guttula-764547324/",
      // Optional social links (e.g. X/Twitter) omitted until verified.
    },
  },

  flagshipProjects: [
    {
      index: "01",
      slug: "sledge",
      title: "Sledge",
      subtitle: "Serverless Gift-Exchange Engine & Repair Solver",
      period: "2026",
      summary:
        "Serverless exchange application enforcing room seat capacity, mutual exclusions, postcard acknowledgements, and isolated publisher settlement.",
      stack: ["TypeScript", "Python 3.14", "AWS SAM", "DynamoDB", "KMS / SSM"],
      outcome:
        "Verified via DynamoDB Local parity checks, signed multi-role HTTP/browser tests, and automated axe + layout overflow suites.",
      links: {
        github: "https://github.com/LightCreator1007/Sledge",
        live: null,
      },
      caseStudy: {
        role: "Systems & Serverless Architecture",
        environment: "AWS SAM (ap-south-1) · DynamoDB · Lambda · KMS · SSM",
        problem:
          "Group gift exchanges break when a participant withdraws after names are drawn: naive redraws invalidate earlier reservations and risk duplicate purchases, while naive data models expose private pairings or allow stale client writes to corrupt room state.",
        diagramId: "sledge",
        decisions: [
          {
            title: "Scoped ap-south-1 IAM, KMS, and SSM Boundaries",
            body: "Enforced SeparateExecutionRoles in SAM so the API Lambda, maintenance cleanup Lambda, and settlement publisher run under distinct least-privilege roles. kms:Decrypt is bound by kms:ViaService (ssm.ap-south-1.amazonaws.com) and kms:EncryptionContext:PARAMETER_ARN to read only the invite MAC SecureString, while Lambda entrypoints reject local endpoint overrides at runtime.",
          },
          {
            title: "Single-Table DynamoDB + Sparse DueIndex Fencing",
            body: "Stored rooms, seats, assignments, and settlement records in a single DynamoDB table (PK/SK) with a KEYS_ONLY sparse DueIndex for pending jobs. Handlers re-read authoritative base items before mutating state so index projections never act as an authorization source.",
          },
          {
            title: "Minimal-Disruption Repair & Local Parity Harness",
            body: "Built a deterministic solver that repairs withdrawals by reassigning the fewest surviving givers while preserving protected reservations and placing rooms on hold below four seats. DynamoDB Local and SAM local replays reproduce cloud ConditionalCheckFailed fences without live AWS writes.",
          },
          {
            title: "Multi-Role E2E, Accessibility, and Overflow Checks",
            body: "Automated Playwright multi-role journeys (Host and Guest sessions), signed HTTP C12 regressions, and axe-core / vitest-axe + responsive layout overflow verification across release builds.",
          },
        ],
        verification: [
          "Signed HTTP C12 regression and 10-member withdrawal replay preserve 7 of 9 surviving assignments, keep both protected gifts intact, reject stale reservations with HTTP 409, and verify 4-to-3 hold behavior.",
          "SAM local + DynamoDB Local replay demonstrates ConditionalCheckFailed rejection on competing reservations and isolated publisher settlement (with two separately recorded Solana Devnet memo proofs; no hosted endpoint is claimed in the release build).",
        ],
      },
    },
    {
      index: "02",
      slug: "job-agent",
      title: "Job Agent",
      subtitle: "Local-First Internship Discovery & Apply Copilot",
      period: "2026",
      summary:
        "Asynchronous ATS/VC board discovery, multi-provider LLM eligibility scoring, and human-in-the-loop application copilot.",
      stack: ["Python", "asyncio", "curl_cffi", "SQLite", "Gemini / Groq / Ollama"],
      outcome:
        "Separates transient timeouts from permanent 404 board closures with two-phase scheduling, two-speed Greenhouse hydration, and profile_facts.json locking.",
      links: {
        github: "https://github.com/BitForge95/Multi-agent-Job-applying-Agent-",
        live: null,
      },
      caseStudy: {
        role: "Backend & Agent Systems",
        environment: "Python · asyncio · httpx · curl_cffi · SQLite · FastAPI",
        problem:
          "Aggregator scrapers stall behind bot walls and stale links, while flat concurrent polling triggers Workday WAF 429 bursts and misclassifies transient network timeouts as dead job boards. Downstream LLM scoring also risks fabricating candidate qualifications if prompts are unconstrained.",
        diagramId: "job-agent",
        decisions: [
          {
            title: "Two-Phase Discovery Scheduler",
            body: "Splits ingestion into fast startup/VC feeds (Consider, Getro, YC, SmartRecruiters) and rate-sensitive Workday GCC tenants with bounded wall-clock caps so slow tenants cancel cleanly without blocking already-fetched matches.",
          },
          {
            title: "TLS Impersonation & Per-Shard Pacing",
            body: "Uses curl_cffi alongside httpx with per-shard round-robin interleaving and circuit breakers that trip a single shard after consecutive HTTP 429 responses while leaving healthy shards active.",
          },
          {
            title: "Transient Timeout vs. Permanent 404 Separation",
            body: "Distinguishes transient 403/429/timeout failures from deterministic HTTP 404/410 responses or Workday generic search redirects so healthy boards stay active. Greenhouse postings hydrate via direct JSON board APIs first before falling back to HTML/SPA parsing.",
          },
          {
            title: "Fact-Locked Scoring & Multi-LLM Fallback",
            body: "Grounds eligibility scoring and form drafting strictly in profile_facts.json, routing across Gemini, Groq (with cooldown persistence and prompt-budget trimming), and local Ollama inside a FastAPI + SQLite dashboard.",
          },
        ],
        verification: [
          "Verified via PyTest regression suites covering direct ATS URL canonicalization, dead-page 404/redirect gating, multi-provider LLM cooldown/fallback behavior, and SQLite state persistence on Linux.",
        ],
      },
    },
    {
      index: "03",
      slug: "resume-studio",
      title: "Resume Studio",
      subtitle: "Deterministic Tailoring & Multi-Parser ATS Auditor",
      period: "2026",
      summary:
        "Local resume tailoring engine compiling single-page deterministic PDFs and auditing extracted text layers against a verified project bank.",
      stack: ["Python", "SQLite", "HTML/CSS → PDF", "PyMuPDF", "FastAPI"],
      outcome:
        "Guarantees single-page, single-column deterministic PDF output with automated PyMuPDF ATS parsing audits and zero unverified claims.",
      links: {
        // TODO: Add standalone GitHub repo URL if Resume Studio is split out of Multi-agent-Job-applying-Agent-.
        github: null,
        live: null,
      },
      caseStudy: {
        role: "Document Pipeline & Verification Tooling",
        environment: "Python · SQLite · Local Web UI · PyMuPDF",
        problem:
          "Multi-column resume templates frequently scramble reading order across ATS parsers, while free-form LLM tailoring introduces unverified skills or causes unpredictable two-page overflows.",
        diagramId: "resume-studio",
        decisions: [
          {
            title: "Zero-Hallucination Verified Bank Locking",
            body: "Selects and reorders bullets exclusively from a structured verified project and experience bank (profile_facts.json) scored against a target JD rubric. _close_verified_ats_gaps injects only verbatim verified terms and rejects unverified skills.",
          },
          {
            title: "Deterministic Single-Page, Single-Column PDF Pipeline",
            body: "Renders clean single-column HTML/CSS into a deterministic single-page A4 PDF so visual hierarchy and extracted text order remain identical across parsers.",
          },
          {
            title: "Multi-Parser PyMuPDF Extraction Auditing",
            body: "Runs audit_compiled_pdf_ats over the compiled PDF using PyMuPDF (fitz) to verify actual extracted text fidelity, section visibility, and single-page bounds before exposing the build in the split-pane studio UI.",
          },
        ],
        verification: [
          "Verified through automated PyTest suites (test_resume_studio_and_ats_audit.py and test_resume_tailoring_guardrails.py) confirming unverified-skill rejection, real PyMuPDF text-layer extraction audits, and studio API state transitions.",
        ],
      },
    },
    {
      index: "04",
      slug: "smart-crop-protection",
      title: "Smart Crop Protection System",
      subtitle: "Autonomous Solar Agricultural Bird-Deterrent Prototype",
      period: "Nov 2026",
      summary:
        "Field-oriented solar deterrent prototype integrating embedded sensing, electromechanical actuation, and acoustic/optical deterrence.",
      stack: [
        "BeagleBoard-AI",
        "PIR + USB Cam",
        "NEMA 17 Stepper",
        "USB-to-DAC Audio",
        "20W Solar + Li-ion",
      ],
      outcome:
        "2 submitted IPR applications (methodology & design, Nov 2026) with a multidisciplinary CSE, Mechanical, ECE, and Design team.",
      links: {
        // TODO: Add public repository or IPR publication link when publicly available.
        github: null,
        live: null,
      },
      caseStudy: {
        role: "Embedded Compute & Systems Integration (Multidisciplinary Team: CSE, ME, ECE, Design)",
        environment: "BeagleBoard-AI · 20W Solar Panel · 5000 mAh Li-ion · NEMA 17 · DAC Audio",
        problem:
          "Single-modality farm deterrents lose effectiveness as birds habituate, yet off-grid agricultural plots impose tight solar power budgets and require weather-resistant, non-lethal mechanical and acoustic hardware.",
        diagramId: "smart-crop-protection",
        decisions: [
          {
            title: "PIR-Gated Event Wake on BeagleBoard-AI",
            body: "Top-mounted PIR sensors wake and gate USB camera inspection and deterrent actuation only upon motion events instead of running continuous high-draw compute and motor cycles.",
          },
          {
            title: "20W Solar + 5000 mAh Li-ion Power Envelope",
            body: "Paired a 20W solar panel with a 5000 mAh Li-ion battery pack to sustain standby sensing while buffering peak current pulses from the stepper driver, audio amplifier, and strobe.",
          },
          {
            title: "Multi-Modal Non-Lethal Deterrence",
            body: "Coordinated a NEMA 17 stepper motor and driver actuating a Reflect-a-Bird unit, a USB-to-DAC audio amplifier driving a waterproof speaker, and an optional light strobe to counter habituation.",
          },
          {
            title: "Cross-Disciplinary Mechanical, ECE, and Design Co-Design",
            body: "Collaborated across CSE, Mechanical, ECE, and Design contributors to align embedded control logic with weatherproof housing, sensor placement, and motor-mount tolerances.",
          },
        ],
        verification: [
          "Integrated end-to-end solar, sensing, compute, and multi-actuator prototype across disciplines.",
          "Submitted 2 IPR applications covering methodology and design in November 2026.",
        ],
      },
    },
  ],

  indexFilters: ["All", "Systems", "AI / ML", "Hardware", "Security"],

  engineeringIndex: [
    {
      id: "ascon-aead128",
      name: "NIST SP 800-232 Ascon-AEAD128",
      category: "Security",
      tags: ["Security", "Systems"],
      year: "2026",
      stack: "C",
      summary:
        "Standards-aligned C implementation of the NIST SP 800-232 Ascon-AEAD128 lightweight authenticated encryption algorithm.",
      github: null,
      live: null,
    },
    {
      id: "medicinal-plant",
      name: "Indian Medicinal Plant Classification",
      category: "AI / ML",
      tags: ["AI / ML"],
      year: "2026",
      stack: "Python · Keras",
      summary:
        "Deep learning image classification pipeline for identifying Indian medicinal plant species.",
      github: null,
      live: null,
    },
    {
      id: "fusion-6-dept",
      name: "Fusion ERP — Department Module (6-DEPT)",
      category: "Systems",
      tags: ["Systems"],
      year: "2026",
      stack: "Django · DRF · SQL",
      summary:
        "Role- and program-scoped department announcements and HOD-approved inventory stock request and movement logging.",
      github: null,
      live: null,
    },
    {
      id: "neuroalign",
      name: "NeuroAlign",
      category: "Systems",
      tags: ["Systems", "AI / ML"],
      year: "2026",
      stack: "Python · C++ · PyTorch",
      summary:
        "Out-of-core zero-copy numpy.memmap & nibabel pipeline aligning 50GB+ Neuropixels, 60 FPS video, and BIDS fMRI into HDF5 within ~50MB RAM in <200ms.",
      github: "https://github.com/BitForge95/High-Performance-Neuro-Data-Pipeline",
      live: "https://pypi.org/project/neuro-align/",
      liveLabel: "PyPI",
    },
    {
      id: "aegis-ast",
      name: "Aegis-AST",
      category: "Security",
      tags: ["Security", "Systems"],
      year: "2026",
      stack: "TypeScript · Node.js · Babel AST",
      summary:
        "Zero-trust npm supply-chain scanner with /tmp sandboxing, Shannon Entropy heuristics, MongoDB Atlas telemetry, and <2s clean-package overhead.",
      github: "https://github.com/BitForge95/Aegis",
      live: "https://www.npmjs.com/package/aegis-ast",
      liveLabel: "npm",
    },
    {
      id: "sentinel",
      name: "Sentinel SOC Platform",
      category: "Security",
      tags: ["Security", "Systems"],
      year: "2026",
      stack: "React · Node.js · BullMQ · Docker",
      summary:
        "Containerized Security Operations Center dashboard with Socket.io alert streaming and Redis/BullMQ threat-ingestion queues.",
      github: "https://github.com/BitForge95/Sentinel",
      live: null,
    },
    {
      id: "oauth-compass",
      name: "OAuth Compass",
      category: "AI / ML",
      tags: ["AI / ML", "Systems"],
      year: "2026",
      stack: "Next.js · TypeScript · Gemini 2.5 Flash",
      summary:
        "Stateless OAuth setup guide generator pairing Promise.any parallel doc scraping with URL-safe Base64 playbook serialization.",
      github: "https://github.com/BitForge95",
      live: "https://oauth-compass-one.vercel.app",
      liveLabel: "Live",
    },
    {
      id: "gard",
      name: "GARD Parameter Server",
      category: "AI / ML",
      tags: ["AI / ML", "Security"],
      year: "2026",
      stack: "Go · Python · PyTorch",
      summary:
        "Concurrent zero-trust Federated Learning parameter server isolating poisoned asynchronous client gradient updates.",
      github: null,
      live: null,
    },
    {
      id: "jtorrent",
      name: "JTorrent Protocol Client",
      category: "Systems",
      tags: ["Systems"],
      year: "2026",
      stack: "Java · TCP/UDP · Bencode",
      summary:
        "Concurrent BitTorrent peer wire protocol client over raw sockets with custom Bencode parsing and SHA-1 piece verification.",
      github: null,
      live: null,
    },
    {
      id: "chain-lens",
      name: "Chain Lens",
      category: "Systems",
      tags: ["Systems", "Security"],
      year: "2026",
      stack: "Rust · Node.js",
      summary:
        "Binary Bitcoin block and transaction wire-format parser supporting Legacy, SegWit, and Taproot serialization.",
      github: null,
      live: null,
    },
    {
      id: "land-registry",
      name: "Decentralized Land Registry",
      category: "Systems",
      tags: ["Systems"],
      year: "2026",
      stack: "Hyperledger Fabric · Java 17 · IPFS",
      summary:
        "Permissioned ULPIN land registry using Spring Boot services, CouchDB world-state queries, and IPFS deed storage.",
      github: null,
      live: null,
    },
    {
      id: "clustify",
      name: "Clustify Mail Cleanup",
      category: "Systems",
      tags: ["Systems"],
      year: "2025",
      stack: "JavaScript · Chrome API · OAuth 2.0",
      summary:
        "Chrome extension processing 1,000+ emails per session using automated keyword filtering and OAuth 2.0.",
      github: null,
      live: null,
    },
    {
      id: "smart-crop-index",
      name: "Smart Crop Protection System",
      category: "Hardware",
      tags: ["Hardware"],
      year: "2026",
      stack: "BeagleBoard-AI · Solar · NEMA 17",
      summary:
        "Autonomous solar-powered bird-deterrent prototype with PIR-gated vision, stepper, and DAC audio (2 IPR applications, Nov 2026).",
      caseStudySlug: "smart-crop-protection",
      github: null,
      live: null,
    },
    {
      id: "robo-rush",
      name: "Robo Rush Autonomous Robot",
      category: "Hardware",
      tags: ["Hardware"],
      year: "2025",
      stack: "Embedded · Robotics",
      summary:
        "Designed, built, and tuned a competitive robot to 6th place in Robo Rush.",
      github: null,
      live: null,
    },
  ],

  ledger: [
    {
      period: "Nov 2026",
      title: "2 Submitted IPR Applications — Methodology & Design",
      detail:
        "Filed two intellectual property applications for the Smart Crop Protection System developed with a multidisciplinary CSE, Mechanical, ECE, and Design team.",
    },
    {
      period: "Sep 2026",
      title: "National Semi-Finalist — Flipkart GRiD 8.0",
      detail: "Advanced to national semi-finals in Flipkart Early Careers engineering track.",
    },
    {
      period: "May – Jun 2026",
      title: "Co-Maintainer & Lead Developer — Splitt",
      detail:
        "Guided architecture and TypeScript/Node pull-request reviews for a campus sharing platform (React 18, Vite, TanStack Query, Express, Prisma, PostgreSQL).",
    },
    {
      period: "Mar 2026 – Present",
      title: "Contributor — experanto (INCF) & Neurobagel (bagel-cli)",
      detail:
        "Authored MagicMock PyTest suites for experiment data routing in experanto and strict JSON-LD validation tests in bagel-cli (PR #656).",
      link: "https://github.com/sensorium-competition/experanto/issues?q=is%3Apr%20author%3ABitForge95",
      linkLabel: "experanto PRs",
    },
    {
      period: "Mar 2026",
      title: "3rd Place at MLH HackByte 4.0 & phys2bids Contributor",
      detail:
        "Placed 3rd with Aegis-AST (zero-trust npm supply chain CLI); improved CLI usability and pad-option documentation upstream in physiopy/phys2bids.",
      link: "https://github.com/physiopy/phys2bids/issues?q=is%3Apr+author%3ABitForge95",
      linkLabel: "phys2bids PRs",
    },
    {
      period: "Dec 2025 – Present",
      title: "Core Contributor — bids-validator (INCF)",
      detail:
        "Engineered recursive validation logic for derivative BIDS datasets, OSC-8 terminal Markdown formatting, and esbuild code-splitting.",
      link: "https://github.com/bids-standard/bids-validator/issues?q=is%3Apr%20author%3ABitForge95",
      linkLabel: "bids-validator PRs",
    },
    {
      period: "2025 – 2026",
      title: "Competitive Programming & Systems Hackathon",
      detail:
        "1st Place in 24-Hour Systems Hackathon (IIITDM Jabalpur); LeetCode 1666 Rating (300+ DSA problems); CodeChef Global Rank 926 in Starters 216 (1297, 2-Star).",
    },
    {
      period: "Feb 2025",
      title: "Technical Volunteer — HackByte 3.0",
      detail:
        "Resolved runtime, environment, and integration bottlenecks in real time for 200+ hackathon participants.",
    },
    {
      period: "2024 – 2028",
      title: "B.Tech CSE — IIITDM Jabalpur",
      detail:
        "8.2 / 10.0 CGPA · Coursework: Data Structures & Algorithms, Operating Systems, DBMS, Computer Networks, Computer Organization & Architecture, Cryptography & Network Security, AI, Software Engineering.",
    },
  ],

  stackTable: [
    {
      category: "Languages",
      items: "C, C++, Python, TypeScript, JavaScript, Java, Go, Rust, SQL",
    },
    {
      category: "Systems & Cloud",
      items:
        "AWS SAM, DynamoDB, Lambda, KMS, SSM, Docker, Linux, FastAPI, Django, Node.js, PostgreSQL, SQLite, Redis",
    },
    {
      category: "AI & Data",
      items:
        "PyTorch, Keras, NumPy, Pandas, SciPy, Scikit-learn, PyMuPDF, Multi-LLM Routing (Gemini, Groq, Ollama)",
    },
    {
      category: "Hardware & Tooling",
      items:
        "BeagleBoard-AI, PIR / USB Camera / Stepper & DAC Audio Interfacing, 20W Solar + Li-ion Budgeting, Git, PyTest, Playwright, axe-core",
    },
  ],
};

export function getFlagshipBySlug(slug) {
  return PORTFOLIO.flagshipProjects.find((p) => p.slug === slug) || null;
}
