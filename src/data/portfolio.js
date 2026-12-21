// Single verified data source for Charan Sai Guttula's portfolio.
// Every date, URL, metric, coursework item, and technical detail is locked to
// public/resume.pdf, profile_facts.json, and verified public GitHub repositories.
//
// Remaining TODOs for unlinked entries in Other Work:
// - TODO: Add public GitHub repository URL for `Indian Medicinal Plant Classification` when published.

export const PORTFOLIO = {
  identity: {
    name: "Charan Sai Guttula",
    location: "Jabalpur",
    email: "guttulacharansai@gmail.com",
    links: {
      resume: `${process.env.PUBLIC_URL || ""}/resume.pdf`,
      github: "https://github.com/BitForge95",
      linkedin: "https://www.linkedin.com/in/charansai-guttula-764547324/",
    },
    introParagraphs: [
      "I am a B.Tech Computer Science & Engineering student at IIITDM Jabalpur (Class of 2028) building backend systems, security tooling, and high-throughput data pipelines. I am seeking Summer 2027 SWE, Systems, or AI engineering internships.",
      "I also contribute upstream across the INCF and Neurobagel open-source ecosystems, primarily on BIDS dataset validation, Python test isolation, and reproducible data workflows.",
    ],
  },

  flagshipProjects: [
    {
      slug: "neuroalign",
      title: "NeuroAlign",
      marker: "Feb 2026 · PyPI: neuro-align",
      summary:
        "Out-of-core zero-copy Python/C++ pipeline aligning 50GB+ 30kHz Neuropixels, 60 FPS video, and BIDS fMRI into PyTorch-ready HDF5 within ~50MB RAM.",
      caseStudy: {
        date: "February 2026",
        scope: "Out-of-Core Data Pipeline & Memory-Mapped Synchronization",
        repoUrl: "https://github.com/BitForge95/High-Performance-Neuro-Data-Pipeline",
        repoLabel: "github.com/BitForge95/High-Performance-Neuro-Data-Pipeline",
        repoNote: null,
        figure: null,
        problem: [
          {
            text: "Loading 50GB+ 30kHz Neuropixels recordings alongside 60 FPS behavioral video and sparse BIDS fMRI volumes via standard in-memory array loaders (such as numpy.fromfile or np.load) exhausts host memory and crashes 16GB workstations with MemoryError.",
            sidenote: {
              n: 1,
              text: "Stack: Python 3.9+, C++ memory-mapped extensions, numpy.memmap, nibabel proxy objects, HDF5, and PyTorch. Published on PyPI as neuro-align.",
            },
          },
          {
            text: "Researchers also face severe clock-rate mismatch when aligning 30,000 Hz neural probes with 60 FPS video frames and multi-second BIDS Repetition Time (TR) scans without duplicating intermediate arrays on disk.",
            sidenote: {
              n: 2,
              text: "Parses BIDS JSON sidecars automatically for Repetition Times (TR) and sparse acquisition paradigms.",
            },
          },
        ],
        artifact: {
          title: "Primary Artifact: Out-of-Core Alignment Benchmark (README.md)",
          caption:
            "Measured on standard consumer hardware (16GB RAM, NVMe SSD) comparing standard in-memory loading against NeuroAlign memory-mapped alignment.",
          type: "table",
          columns: ["Method", "Dataset Size", "RAM Consumed", "Time to Slice & Align", "Status"],
          rows: [
            [
              "Standard np.load()",
              "50 GB",
              "> 50 GB",
              "N/A",
              "OOM Crash",
            ],
            [
              "NeuroAlign (mmap)",
              "50 GB",
              "~50 MB",
              "< 200 ms",
              "Success",
            ],
          ],
        },
        tradeoffs: [
          {
            title: "OS-level memory mapping (numpy.memmap & nibabel proxies) over eager batch reading",
            body: "Mapping binary .dat recordings and NIfTI proxy objects keeps OS page caches lazy so only sliced temporal windows touch physical RAM. The trade-off is careful stride and thread-safety discipline in the PyTorch Dataset loader, which cuts multimodal preprocessing latency by 30% compared to unmapped pipelines.",
            sidenote: {
              n: 3,
              text: "Includes a thread-safe .npy and PyTorch Dataset loader exporting directly to synchronized .h5 files.",
            },
          },
          {
            title: "Pre-sync dynamic string filtering over post-alignment HDF5 pruning",
            body: "Using object composition to evaluate conditional filter expressions (e.g., signal thresholds) directly against out-of-core arrays drops irrelevant slices prior to synchronization rather than materializing and trimming a dense HDF5 output.",
            sidenote: null,
          },
        ],
        verification: [
          "Published and packaged on PyPI (neuro-align) and tested against 50GB+ multimodal Neuropixels, 60 FPS video, and BIDS fMRI workloads on 16GB RAM hardware.",
          "Demonstrated ~50MB peak RAM footprint and <200ms slice-and-align turnaround on 50GB datasets, plus a 30% preprocessing latency reduction in the PyTorch Dataset loader.",
        ],
        nextChange:
          "Add asynchronous HDF5 chunk-prefetching behind the PyTorch DataLoader workers so random-access training epochs over compressed .h5 shards saturate NVMe queue depth without stalling GPU steps.",
      },
    },
    {
      slug: "aegis-ast",
      title: "Aegis-AST",
      marker: "2026 · 3rd Place HackByte 4.0",
      summary:
        "Zero-trust npm supply-chain security CLI that quarantines tarballs in /tmp, detects phantom dependencies via Babel AST, and keeps clean-package overhead under 2s.",
      caseStudy: {
        date: "2026",
        scope: "Static AST Analysis & Supply-Chain Security CLI",
        repoUrl: "https://github.com/BitForge95/Aegis",
        repoLabel: "github.com/BitForge95/Aegis",
        repoNote: null,
        figure: null,
        problem: [
          {
            text: "Standard npm installs execute arbitrary preinstall and postinstall lifecycle hooks before auditing whether declared dependencies are ever referenced in source code. Supply-chain compromises frequently inject unimported phantom packages solely to run malicious install scripts.",
            sidenote: {
              n: 1,
              text: "Stack: TypeScript, Node.js, Babel AST parser, Shannon Entropy scanner, MongoDB Atlas, and conditional Groq AI. Published on npm as aegis-ast.",
            },
          },
          {
            text: "Blocking developers on slow remote cloud scans leads to tool abandonment, so static verification must isolate tarballs safely and pass clean packages with minimal terminal latency.",
            sidenote: {
              n: 2,
              text: "CLI commands: ags scan <pkg> (audit without install), ags install <pkg> (gate before install), and ags history <pkg>.",
            },
          },
        ],
        artifact: {
          title: "Primary Artifact: Multi-Layer Supply-Chain Threat Matrix (src/scanner)",
          caption:
            "Static and heuristic detection stages executed inside isolated /tmp tarball sandboxes prior to package installation.",
          type: "table",
          columns: ["Detection Layer", "Mechanism", "Target Threat"],
          rows: [
            [
              "Tarball Quarantine",
              "Isolated /tmp extraction prior to npm lifecycle hooks",
              "Prevents arbitrary preinstall / postinstall execution during audit",
            ],
            [
              "Phantom Dependency Audit",
              "Babel AST traversal cross-referenced against package.json",
              "Declared packages never imported or required in source files",
            ],
            [
              "Typosquatting Check",
              "Levenshtein distance + conditional Groq AI classification",
              "Lookalike package names (slopsquatting / maintainer hijack clones)",
            ],
            [
              "Heuristic & Entropy Scanners",
              "6 parallel static scanners + Shannon Entropy scoring",
              "child_process/exec, eval/vm.runInContext, .ssh/.env reads, obfuscated payloads",
            ],
          ],
        },
        tradeoffs: [
          {
            title: "Fast local Babel AST + heuristics before conditional Groq AI escalation",
            body: "Running LLM classification on every source file blows past token budgets and adds multi-second latency to clean installs. Executing deterministic AST and entropy checks locally first, then invoking Groq AI only on flagged findings to filter false positives (such as eval strings in documentation), keeps clean-package overhead under 2 seconds.",
            sidenote: {
              n: 3,
              text: "Scan telemetry and audit outcomes persist to MongoDB Atlas for ags history queries.",
            },
          },
          {
            title: "Static AST import graph inspection over runtime container sandboxing",
            body: "Spinning up full Linux containers per npm install adds operational weight on developer laptops. Inspecting unpacked tarballs statically in /tmp catches phantom dependencies and hook vectors before any script runs, though dynamic require() expressions require heuristic flagging.",
            sidenote: null,
          },
        ],
        verification: [
          "Awarded 3rd Place at MLH HackByte 4.0.",
          "Published as aegis-ast on npm with <2s measured overhead on clean packages and full scan telemetry stored in MongoDB Atlas.",
        ],
        nextChange:
          "Resolve transitive dependency lockfiles recursively inside the /tmp sandbox so phantom-dependency and lifecycle-hook checks cover nested dependencies rather than only direct manifest declarations.",
      },
    },
    {
      slug: "jtorrent",
      title: "JTorrent",
      marker: "Jan 2026 · Java Sockets",
      summary:
        "Multi-threaded BitTorrent client implemented from scratch in Java over raw TCP sockets with custom Bencode parsing and SHA-1 piece verification.",
      caseStudy: {
        date: "January 2026",
        scope: "Network Protocol Client & Concurrent Swarm Engine",
        repoUrl: "https://github.com/BitForge95/p2p-transfer",
        repoLabel: "github.com/BitForge95/p2p-transfer",
        repoNote: null,
        figure: null,
        problem: [
          {
            text: "Implementing the BitTorrent Peer Wire Protocol without third-party networking libraries requires managing strict binary framing, partial TCP reads, and peer state transitions (Choked, Unchoked, Interested) across unreliable swarm peers.",
            sidenote: {
              n: 1,
              text: "Built strictly with standard JDK 17+ packages: java.net, java.nio, java.io, java.security, and java.util.concurrent.",
            },
          },
          {
            text: "Concurrent workers requesting 16KB blocks across 50+ simultaneous peers risk race conditions, duplicate block downloads, and silent data corruption unless piece state and cryptographic verification are synchronized.",
            sidenote: {
              n: 2,
              text: "Listed on resume.pdf as Java BitTorrent Client supporting 50+ concurrent peer connections and 100MB+ files.",
            },
          },
        ],
        artifact: {
          title: "Primary Artifact: Peer Wire Protocol & Integrity Pipeline (p2p-transfer)",
          caption:
            "Protocol sequence and native Java concurrency boundaries from .torrent metadata decoding through final file assembly.",
          type: "table",
          columns: ["Layer", "Protocol / Implementation Detail", "Guarantee"],
          rows: [
            [
              "Metadata & Tracker",
              "Custom recursive Bencode decoder; SHA-1 info_hash HTTP tracker requests",
              "Decodes nested dictionaries/lists and compact binary peer lists",
            ],
            [
              "Peer Wire Handshake",
              "Raw TCP Socket + 68-byte binary BitTorrent handshake & BITFIELD/HAVE parsing",
              "Tracks per-peer piece bitmasks and Choked/Unchoked state machine",
            ],
            [
              "Swarm Concurrency",
              "ExecutorService thread pool + synchronized piece state locks; 16KB block requests",
              "50+ concurrent peer connections without duplicate piece assignments",
            ],
            [
              "Zero-Trust Verification",
              "Per-piece SHA-1 digest check vs. torrent signature; resume scan + Stitcher",
              "Drops corrupted/malicious peers; safe pause/resume for 100MB+ transfers",
            ],
          ],
        },
        tradeoffs: [
          {
            title: "Per-piece SHA-1 verification before disk commit over optimistic streaming writes",
            body: "Buffering 16KB blocks and verifying the full piece SHA-1 digest against the torrent metadata before marking a piece complete prevents poisoned peers from corrupting assembled files, at the cost of holding one piece buffer in memory per active worker.",
            sidenote: {
              n: 3,
              text: "On restart, existing local chunks are re-hashed to resume verified pieces cleanly.",
            },
          },
          {
            title: "Blocking TCP sockets on ExecutorService over custom NIO selector loops",
            body: "Assigning peer connections to a bounded ExecutorService thread pool keeps the 68-byte handshake and length-prefixed frame reader readable and predictable for 50+ peers, while trading off the upper scalability ceiling of non-blocking epoll/NIO channels.",
            sidenote: null,
          },
        ],
        verification: [
          "Verified multi-threaded swarm transfers across 50+ concurrent TCP peer connections and 100MB+ files with pause/resume piece re-hashing and automated final chunk stitching.",
        ],
        nextChange:
          "Add rarest-first piece selection and an endgame-mode duplicate request pass for the final few blocks so slow tail peers cannot stall transfer completion.",
      },
    },
    {
      slug: "sentinel",
      title: "Sentinel",
      marker: "2026 · Node / BullMQ / Docker",
      summary:
        "Containerized Security Operations Center dashboard offloading heavy anomaly analysis to Redis/BullMQ workers while streaming WebSocket alerts.",
      caseStudy: {
        date: "2026",
        scope: "Containerized Full-Stack Telemetry & Async Queue Architecture",
        repoUrl: "https://github.com/BitForge95/Sentinel",
        repoLabel: "github.com/BitForge95/Sentinel",
        repoNote: null,
        figure: null,
        problem: [
          {
            text: "Running anomaly scoring synchronously inside HTTP ingestion handlers blocks the Node.js event loop under bursty transaction traffic, delaying live WebSocket dashboard updates and analyst incident triage.",
            sidenote: {
              n: 1,
              text: "Stack: React.js, Tailwind CSS, Recharts, Socket.io, Node.js, Express.js, MongoDB, Redis, BullMQ, and Docker Compose.",
            },
          },
          {
            text: "Security dashboards also require strict boundary controls so unauthenticated callers cannot query transaction logs or resolve incidents across analyst roles.",
            sidenote: {
              n: 2,
              text: "Containerized via Docker Compose isolating frontend, backend API/workers, MongoDB, and Redis.",
            },
          },
        ],
        artifact: {
          title: "Primary Artifact: Containerized Service & Security Boundaries (Sentinel)",
          caption:
            "Decoupled ingestion, worker queueing, real-time streaming, and access-control layers across Docker Compose services.",
          type: "table",
          columns: ["Service / Layer", "Technology", "Responsibility"],
          rows: [
            [
              "Analyst UI",
              "React.js · Recharts · Socket.io Client",
              "Live transaction volume charting, alert feeds, server-side log search",
            ],
            [
              "API & Auth Edge",
              "Express.js · Helmet · express-rate-limit · HttpOnly JWT",
              "Header hardening, DDoS rate limiting, Admin RBAC for incident resolution",
            ],
            [
              "Async Queue & Workers",
              "BullMQ · Redis",
              "Offloads heavy AI/heuristic anomaly scoring off the API event loop",
            ],
            [
              "Log Store",
              "MongoDB (Mongoose indexed $regex controllers)",
              "Persists transaction payloads and supports case-insensitive analyst search",
            ],
          ],
        },
        tradeoffs: [
          {
            title: "BullMQ + Redis worker decoupling over inline Express anomaly evaluation",
            body: "Accepting payloads at the HTTP edge and pushing scoring jobs onto Redis-backed BullMQ queues protects Socket.io heartbeats and API latency during traffic spikes, introducing eventual consistency between ingestion and alert broadcast.",
            sidenote: {
              n: 3,
              text: "Workers emit completion events back through Socket.io once scoring finishes.",
            },
          },
          {
            title: "HttpOnly JWT cookies + server-side RBAC over localStorage bearer tokens",
            body: "Storing session tokens in HttpOnly cookies paired with Helmet headers and role checks on incident-resolution endpoints limits XSS token theft while requiring explicit CORS/cookie configuration across container origins.",
            sidenote: null,
          },
        ],
        verification: [
          "Packaged as a reproducible multi-container Docker Compose stack covering frontend, backend API, MongoDB, and Redis.",
        ],
        nextChange:
          "Replace $regex log filtering with MongoDB text/compound time-range indexes and cursor pagination so multi-million-row analyst queries stay bounded in scan cost.",
      },
    },
  ],

  openSource: [
    {
      period: "Dec 2025–now",
      repos: [
        {
          name: "bids-validator",
          url: "https://github.com/bids-standard/bids-validator/pulls?q=is%3Apr+state%3Aclosed+author%3ABitForge95",
        },
      ],
      role: "Core Contributor (INCF)",
      detail:
        "recursive derivative validation, OSC-8 terminal Markdown formatting, and esbuild splitting.",
    },
    {
      period: "May–Jun 2026",
      repos: [
        {
          name: "Splitt",
          url: "https://github.com/bsoc-bitbyte/Splitt",
        },
      ],
      role: "Co-Maintainer & Lead Developer",
      detail: "React 18, TypeScript, Express.js, Prisma, and PostgreSQL.",
    },
    {
      period: "Mar 2026–now",
      repos: [
        {
          name: "experanto",
          url: "https://github.com/sensorium-competition/experanto/pull/113",
        },
        {
          name: "bagel-cli",
          url: "https://github.com/neurobagel/bagel-cli/pull/656",
        },
      ],
      role: "Upstream Contributor (INCF & Neurobagel)",
      detail: "MagicMock PyTest isolation suites and JSON-LD validation.",
    },
    {
      period: "Mar 2026",
      repos: [
        {
          name: "phys2bids",
          url: "https://github.com/physiopy/phys2bids/pull/488",
        },
      ],
      role: "Upstream Contributor (physiopy)",
      detail:
        "CLI usability and documentation improvements for the pad option in physiological data formatting.",
    },
  ],

  otherWork: [
    {
      year: "2026",
      name: "G.A.R.D.",
      url: "https://github.com/BitForge95/G.A.R.D.",
      note: "Concurrent zero-trust Federated Learning parameter server in Go, Python, and PyTorch isolating poisoned asynchronous client gradient updates.",
    },
    {
      year: "2026",
      name: "Fusion ERP: Department Module (6-DEPT)",
      url: "https://github.com/FusionIIIT/Fusion-Integrated/pull/482",
      note: "Django/DRF module (PR #482) for role- and program-scoped department announcements, HOD stock-request approvals, and atomic movement logging.",
    },
    {
      year: "2026",
      name: "OAuth Compass",
      url: "https://oauth-compass-one.vercel.app",
      note: "Stateless Next.js and TypeScript integration guide generator pairing Promise.any parallel doc scraping with URL-safe Base64 playbook serialization.",
    },
    {
      year: "2026",
      name: "Decentralized Land Registration",
      url: "https://github.com/BitForge95/Land-Registration-Using-Blockchain",
      note: "Permissioned Hyperledger Fabric v2.5 land registry with Java 17 chaincode, Spring Boot REST APIs, CouchDB world-state, and IPFS deed storage.",
    },
    {
      year: "2026",
      name: "Indian Medicinal Plant Classification",
      url: null,
      note: "Deep learning image classification pipeline in Python and Keras for identifying Indian medicinal plant species.",
    },
    {
      year: "2025",
      name: "Clustify",
      url: "https://github.com/BitForge95/Clustify-Chromium",
      note: "Chrome extension processing 1,000+ emails per session via automated keyword filtering and persistent OAuth 2.0 sessions.",
    },
  ],

  background: [
    {
      period: "Sep 2026",
      title: "Flipkart GRiD 8.0",
      detail: "National Semi-Finalist (Early Careers engineering track).",
      caseStudySlug: null,
    },
    {
      period: "Mar 2026",
      title: "MLH HackByte 4.0",
      detailPrefix: "3rd Place overall for ",
      caseStudySlug: "aegis-ast",
      caseStudyLabel: "Aegis-AST",
      detailSuffix: ".",
    },
    {
      period: "2025–2026",
      title: "24-Hour Systems Hackathon (IIITDM Jabalpur)",
      detail: "1st Place.",
      caseStudySlug: null,
    },
    {
      period: "2024–2028",
      title: "B.Tech CSE, IIITDM Jabalpur",
      detail:
        "8.2 / 10.0 CGPA. Coursework: DSA, Operating Systems, DBMS, Computer Networks, COA, Cryptography & Network Security, AI, Software Engineering.",
      caseStudySlug: null,
    },
  ],
};

export function getFlagshipBySlug(slug) {
  return PORTFOLIO.flagshipProjects.find((p) => p.slug === slug) || null;
}
