import { portfolioData, type ProjectItem } from "../portfolioData";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  label: string;
  caption: string;
}

export interface ProjectArchitectureItem {
  layer: string;
  summary: string;
}

export interface ProjectChallengeItem {
  challenge: string;
  solution: string;
}

export interface ProjectDetailContent {
  /** Unique URL segment used in /projects/:slug */
  slug: string;
  /** Optional display title override; defaults to portfolioData title */
  tagline: string;
  role: string;
  timeline: string;
  status: string;
  /** Prominent banner/thumbnail image shown at top of the details page */
  thumbnail: ProjectScreenshot;
  /** Additional screenshots displayed in the interactive gallery */
  gallery: ProjectScreenshot[];
  /** Optional tech stack override when homepage metadata needs refinement */
  displayTechnologies?: string[];
  introduction: string;
  theIdea: {
    problem: string;
    whyBuilt: string;
    objectives: string[];
  };
  overview: {
    summary: string;
    highlights: string[];
  };
  technicalImplementation: {
    summary: string;
    architecture: ProjectArchitectureItem[];
    keyFeatures: string[];
    developmentApproach: string;
  };
  challengesAndSolutions: ProjectChallengeItem[];
  conclusion: {
    outcome: string;
    achievements: string[];
    futureImprovements: string[];
  };
}

export interface ResolvedProjectDetail {
  project: ProjectItem;
  detail: ProjectDetailContent;
}

/**
 * Project-specific case-study content kept separate from homepage summary data.
 * To update visuals later, replace the files in `public/projects/` or update the `src` paths below.
 * To add a new project, add its summary entry in `src/portfolioData.ts` and a matching record here keyed by `project.id`.
 */
export const projectDetailsById: Record<string, ProjectDetailContent> = {
  proj1: {
    slug: "chatterbox",
    tagline: "Low-latency real-time messaging with JWT security and live presence.",
    role: "Full-Stack Developer",
    timeline: "Personal Project",
    status: "Live",
    thumbnail: {
      src: "/projects/chatterbox-banner.svg",
      alt: "ChatterBox real-time messaging platform banner preview",
      label: "Hero Overview",
      caption:
        "Concept preview of ChatterBox's real-time messaging experience. Replace with live app screenshots anytime.",
    },
    gallery: [
      {
        src: "/projects/chatterbox-chat-ui.svg",
        alt: "ChatterBox conversation workspace and online presence preview",
        label: "Chat Workspace",
        caption:
          "Split-pane conversation interface highlighting instant messaging, online status indicators, and active chat switching.",
      },
      {
        src: "/projects/chatterbox-architecture.svg",
        alt: "ChatterBox real-time REST and Socket.io architecture diagram",
        label: "System Architecture",
        caption:
          "Hybrid REST and Socket.io event architecture linking React clients, JWT middleware, presence tracking, and MongoDB.",
      },
      {
        src: "/projects/chatterbox-auth.svg",
        alt: "ChatterBox JWT authentication and login flow preview",
        label: "Authentication Flow",
        caption:
          "Token-based sign-in screen gating both REST endpoints and WebSocket handshakes for protected conversations.",
      },
    ],
    introduction:
      "ChatterBox is a full-stack real-time messaging platform designed to deliver the core speed and simplicity of modern chat apps. It brings together secure authentication, instant one-to-one messaging, live online presence, and persistent chat history inside a responsive interface.",
    theIdea: {
      problem:
        "Standard HTTP request-response polling introduces noticeable lag, unnecessary network chatter, and an inconsistent experience for live conversations.",
      whyBuilt:
        "I built ChatterBox to deeply understand bidirectional communication with WebSockets, session security using JWTs, and how stateful real-time events stay synchronized with a persistent database.",
      objectives: [
        "Enable instant, low-latency one-to-one message delivery without manual page refreshes.",
        "Protect user sessions and private conversation histories with JWT authentication.",
        "Display accurate online/offline presence indicators across active client connections.",
        "Deliver a clean, responsive experience across desktop, tablet, and mobile screens.",
      ],
    },
    overview: {
      summary:
        "After signing in, users can browse contacts, see who is currently online, open conversation threads, and exchange messages instantly. Every message is pushed immediately over WebSockets while also being saved to MongoDB so conversation history persists across sessions and devices.",
      highlights: [
        "Instant one-to-one messaging powered by Socket.io events",
        "Secure JWT authentication for REST routes and socket connections",
        "Live user presence indicators synchronized on connect and disconnect",
        "Persistent message storage with MongoDB for reliable chat history",
      ],
    },
    technicalImplementation: {
      summary:
        "ChatterBox separates transactional API operations (authentication, fetching users, loading message history) from real-time event transport (sending messages and broadcasting presence). Both layers share the same Node.js/Express server and JWT verification logic.",
      architecture: [
        {
          layer: "Frontend Client",
          summary:
            "React and TypeScript with Tailwind CSS manage conversation state, responsive layouts, and live Socket.io event subscriptions.",
        },
        {
          layer: "API & Socket Server",
          summary:
            "Node.js and Express expose REST endpoints alongside a Socket.io server that tracks active socket mappings per authenticated user.",
        },
        {
          layer: "Security & Persistence",
          summary:
            "JWT tokens authenticate protected endpoints and socket handshakes, while MongoDB stores user profiles and conversation history.",
        },
      ],
      keyFeatures: [
        "Authenticated user registration and login flow",
        "Bidirectional message events with immediate UI updates",
        "Active user registry for real-time online status badges",
        "Responsive chat layout tailored for mobile and desktop viewports",
      ],
      developmentApproach:
        "Developed iteratively by first building REST authentication and MongoDB schemas, then layering Socket.io event handling and presence synchronization, and finally polishing the responsive UI with TypeScript safety end to end.",
    },
    challengesAndSolutions: [
      {
        challenge:
          "Keeping online presence accurate when users open multiple tabs, refresh, or drop connections unexpectedly.",
        solution:
          "Maintained a server-side mapping between authenticated user IDs and active Socket.io connection IDs, broadcasting updated presence lists cleanly on connect and disconnect events.",
      },
      {
        challenge:
          "Securing WebSocket connections so unauthorized clients cannot spoof or intercept private messages.",
        solution:
          "Applied JWT verification during the connection handshake and validated sender identity on the server before delivering or persisting messages.",
      },
      {
        challenge:
          "Preventing UI flicker and maintaining smooth auto-scroll when switching threads or receiving rapid messages.",
        solution:
          "Centralized message state updates by conversation ID in React and ensured clean event listener registration and teardown inside hooks.",
      },
    ],
    conclusion: {
      outcome:
        "ChatterBox successfully demonstrates a responsive, end-to-end real-time messaging architecture combining WebSockets, JWT security, and persistent cloud storage.",
      achievements: [
        "Built and deployed a live full-stack chat platform on Vercel.",
        "Implemented clean separation between REST persistence and real-time socket transport.",
        "Gained hands-on experience with connection lifecycle management and real-time UI state.",
      ],
      futureImprovements: [
        "Add group chat rooms, typing indicators, and read receipts.",
        "Support encrypted file, image, and voice-note attachments.",
        "Introduce Redis Pub/Sub adapter to scale Socket.io across multiple server instances.",
      ],
    },
  },

  proj2: {
    slug: "chessmaster",
    tagline: "Official chess mechanics brought to life with clean TypeScript logic and smooth animations.",
    role: "Creator & Frontend Engineer",
    timeline: "Personal Project",
    status: "Live",
    thumbnail: {
      src: "/projects/chessmaster-banner.svg",
      alt: "ChessMaster interactive web chess game banner preview",
      label: "Hero Overview",
      caption:
        "Concept preview of ChessMaster's board and gameplay interface. Replace with live app screenshots anytime.",
    },
    gallery: [
      {
        src: "/projects/chessmaster-board.svg",
        alt: "ChessMaster live match board and move history preview",
        label: "Match Board & History",
        caption:
          "Interactive chessboard with highlighted legal moves, turn status, captured pieces tracking, and algebraic move history.",
      },
      {
        src: "/projects/chessmaster-rules.svg",
        alt: "ChessMaster rules and move validation engine diagram",
        label: "Rules Engine",
        caption:
          "Modular validation pipeline handling legal moves, pins, castling, en passant, pawn promotion, check, and stalemate.",
      },
      {
        src: "/projects/chessmaster-mobile.svg",
        alt: "ChessMaster responsive desktop and mobile layout preview",
        label: "Responsive Layout",
        caption:
          "Fluid board scaling keeps gameplay intuitive and readable across wide desktop monitors and handheld mobile devices.",
      },
    ],
    introduction:
      "ChessMaster is an interactive web-based chess game engineered from the ground up with strong emphasis on faithful game rules, clean state modeling, and crisp visual feedback. It delivers a fluid, distraction-free experience for playing chess directly in the browser.",
    theIdea: {
      problem:
        "Building a chess UI is straightforward, but accurately enforcing every edge case of official chess rules—without letting invalid king exposures or special moves slip through—is a rewarding algorithmic challenge.",
      whyBuilt:
        "I created ChessMaster to sharpen my problem-solving and state management skills by implementing a complete, deterministic chess rules engine paired with smooth frontend animations.",
      objectives: [
        "Implement official chess movement rules including castling, en passant, and pawn promotion.",
        "Accurately detect check, checkmate, and stalemate conditions after every turn.",
        "Provide clear visual guidance through move highlights, move history, and captured pieces.",
        "Ensure smooth animations and responsive sizing across desktop and mobile screens.",
      ],
    },
    overview: {
      summary:
        "Players interact with a responsive 8×8 board featuring tactile piece transitions. Selecting a piece surfaces its legal destinations, while game state panels keep track of turn progression, full move history, and captured material with instant reset support.",
      highlights: [
        "Complete legal move validation preventing self-check",
        "Support for castling, en passant captures, and pawn promotion",
        "Automatic detection of check, checkmate, and stalemate states",
        "Move history log, captured pieces tracker, and smooth Framer Motion transitions",
      ],
    },
    technicalImplementation: {
      summary:
        "The application keeps pure TypeScript chess logic strictly decoupled from React presentation components. Every board state transition runs through deterministic validation before updating the UI.",
      architecture: [
        {
          layer: "Rules & State Engine",
          summary:
            "Pure TypeScript functions represent board coordinates, compute pseudo-legal moves, simulate king safety, and evaluate terminal conditions.",
        },
        {
          layer: "Interactive UI Layer",
          summary:
            "React components render the board grid, selected-square indicators, promotion selector, move history, and captured piece trays.",
        },
        {
          layer: "Styling & Motion",
          summary:
            "Tailwind CSS drives responsive board proportions while Framer Motion adds smooth, readable transitions for piece movement and state changes.",
        },
      ],
      keyFeatures: [
        "Pin-aware legal move filtering via simulated board evaluation",
        "Turn-history tracking enabling accurate castling and en passant checks",
        "Pawn promotion workflow with intuitive piece selection",
        "One-click game reset with zero stale state",
      ],
      developmentApproach:
        "Started by modeling board data structures and individual piece movement rules, then layered special rules and end-game detectors before connecting the engine to the React UI and Framer Motion animations.",
    },
    challengesAndSolutions: [
      {
        challenge:
          "Validating moves that leave the current player's king exposed to discovered checks or pins.",
        solution:
          "Simulated each candidate move on an immutable board copy and verified that the moving side's king is not under attack before marking the move legal.",
      },
      {
        challenge:
          "Handling stateful special rules like en passant timing and castling rights across moved kings or rooks.",
        solution:
          "Tracked turn-level flags and the previous move explicitly inside the game state so special moves are only offered when every official condition holds.",
      },
      {
        challenge:
          "Keeping board animations snappy while ensuring the chessboard remains square and playable on narrow screens.",
        solution:
          "Used aspect-ratio constrained Tailwind layouts and lightweight Framer Motion transforms to prevent layout thrashing on mobile viewports.",
      },
    ],
    conclusion: {
      outcome:
        "ChessMaster delivers an engaging, rules-accurate browser chess experience built cleanly with TypeScript, React, and Framer Motion.",
      achievements: [
        "Implemented core and special official chess mechanics from scratch.",
        "Decoupled game logic cleanly from UI rendering for easy extensibility.",
        "Deployed a smooth, responsive web game accessible on any device.",
      ],
      futureImprovements: [
        "Integrate a configurable AI opponent (minimax with alpha-beta pruning).",
        "Add real-time multiplayer rooms with game timers and PGN export.",
        "Support undo/redo move inspection and board theme customization.",
      ],
    },
  },

  proj3: {
    slug: "breast-cancer-detection",
    tagline: "Two-stage deep learning pipeline for thermal image segmentation and classification.",
    role: "ML & Full-Stack Developer",
    timeline: "Academic / Research Project",
    status: "Live",
    displayTechnologies: [
      "U-Net++",
      "EfficientNet-B4",
      "Deep Learning",
      "Transfer Learning",
      "Image Segmentation",
      "Web Interface",
    ],
    thumbnail: {
      src: "/projects/cancer-banner.svg",
      alt: "Breast cancer detection deep learning pipeline banner preview",
      label: "Hero Overview",
      caption:
        "Concept preview of the two-stage thermal imaging pipeline. Replace with real model outputs and web UI screenshots anytime.",
    },
    gallery: [
      {
        src: "/projects/cancer-pipeline.svg",
        alt: "Two-stage inference flow from thermal input to U-Net++ and EfficientNet-B4",
        label: "Inference Pipeline",
        caption:
          "End-to-end architecture showing image preprocessing, U-Net++ segmentation, ROI cropping, and EfficientNet-B4 classification.",
      },
      {
        src: "/projects/cancer-segmentation.svg",
        alt: "U-Net++ breast ROI segmentation conceptual preview",
        label: "ROI Segmentation",
        caption:
          "Conceptual illustration of isolating the breast region of interest to reduce irrelevant background noise prior to classification.",
      },
      {
        src: "/projects/cancer-classifier.svg",
        alt: "Web upload and classification results interface preview",
        label: "Web Classification UI",
        caption:
          "Streamlined upload experience returning real-time Benign, Malignant, and Non-Medical probability feedback for research use.",
      },
    ],
    introduction:
      "This AI-powered medical imaging system explores early breast cancer screening using automated thermal image analysis. It combines deep learning segmentation and classification behind an accessible web interface intended for research, learning, and AI-assisted evaluation.",
    theIdea: {
      problem:
        "Raw thermal images often contain distracting background regions and varying lighting or framing conditions, which can reduce classifier reliability when images are fed directly into a model.",
      whyBuilt:
        "I built this project to explore how pairing a dedicated segmentation stage with a modern transfer-learning classifier improves robustness and makes deep learning research accessible through a practical web app.",
      objectives: [
        "Accurately isolate the breast region of interest (ROI) using U-Net++ before classification.",
        "Classify segmented thermal images into Benign, Malignant, and Non-Medical categories.",
        "Improve model generalization through preprocessing, data augmentation, and transfer learning.",
        "Provide a simple web interface allowing instant image upload and result inspection.",
      ],
    },
    overview: {
      summary:
        "When a user uploads a thermal image, the system preprocesses the input, applies U-Net++ to generate a precise region-of-interest mask, and passes the segmented image into EfficientNet-B4 for multi-class prediction—displaying results cleanly in the browser.",
      highlights: [
        "Two-stage architecture: U-Net++ segmentation + EfficientNet-B4 classification",
        "Three-class prediction including Non-Medical input filtering",
        "Image preprocessing and data augmentation to improve robustness",
        "User-friendly web interface for real-time research and educational testing",
      ],
    },
    technicalImplementation: {
      summary:
        "Rather than relying on a single end-to-end classifier, the pipeline intentionally decouples spatial localization from diagnostic classification so each model focuses on a specialized task.",
      architecture: [
        {
          layer: "Stage 1 — Segmentation (U-Net++)",
          summary:
            "Extracts breast region masks from uploaded thermal images, stripping away non-relevant background context and framing artifacts.",
        },
        {
          layer: "Stage 2 — Classification (EfficientNet-B4)",
          summary:
            "Leverages transfer learning and augmented training data to classify segmented inputs into Benign, Malignant, and Non-Medical classes.",
        },
        {
          layer: "Web Inference Interface",
          summary:
            "Provides a browser-based upload flow that accepts thermal images, runs the inference workflow, and presents predictions clearly.",
        },
      ],
      keyFeatures: [
        "Automated preprocessing and normalization pipeline",
        "Non-Medical class guard to catch unrelated image uploads",
        "Two-stage deep learning workflow emphasizing ROI quality",
        "Clean interface designed for research demonstrations and academic review",
      ],
      developmentApproach:
        "Built sequentially by validating preprocessing and augmentation steps, training and evaluating the U-Net++ segmentation model, feeding segmented outputs into EfficientNet-B4 via transfer learning, and wrapping the workflow inside an approachable web frontend.",
    },
    challengesAndSolutions: [
      {
        challenge:
          "Background noise and inconsistent framing in raw thermal images degrading classification focus.",
        solution:
          "Introduced U-Net++ as a dedicated first stage to segment the breast ROI accurately before passing inputs to EfficientNet-B4.",
      },
      {
        challenge:
          "Limited dataset variety increasing the risk of overfitting on deep vision backbones.",
        solution:
          "Applied data augmentation alongside transfer learning on EfficientNet-B4 to strengthen feature generalization.",
      },
      {
        challenge:
          "Users occasionally uploading invalid or non-medical images into a diagnostic demo interface.",
        solution:
          "Included a dedicated Non-Medical classification category so out-of-domain uploads can be flagged explicitly.",
      },
    ],
    conclusion: {
      outcome:
        "The project delivers a structured, end-to-end two-stage deep learning prototype that demonstrates how segmentation and transfer learning complement each other in medical imaging workflows.",
      achievements: [
        "Integrated U-Net++ segmentation and EfficientNet-B4 classification into one cohesive pipeline.",
        "Built and deployed an accessible web demo for academic and research exploration.",
        "Documented clear boundaries emphasizing educational and decision-support use rather than clinical diagnosis.",
      ],
      futureImprovements: [
        "Add Grad-CAM explainability heatmaps so predictions highlight influential thermal regions.",
        "Expand validation across larger, multi-center thermal imaging datasets.",
        "Export quantized models (ONNX / TensorRT) for faster low-resource inference.",
      ],
    },
  },

  proj4: {
    slug: "janseva",
    tagline: "Structured civic grievance filing, automated routing, and SLA escalation workflows.",
    role: "Full-Stack Developer",
    timeline: "Academic / Full-Stack Project",
    status: "Live",
    thumbnail: {
      src: "/projects/janseva-banner.svg",
      alt: "JanSeva civic grievance portal banner preview",
      label: "Hero Overview",
      caption:
        "Concept preview of JanSeva's civic complaint portal and tracking interface. Replace with live app screenshots anytime.",
    },
    gallery: [
      {
        src: "/projects/janseva-dashboard.svg",
        alt: "JanSeva role-based authority dashboard preview",
        label: "Authority Dashboard",
        caption:
          "Performance metrics and department queue overview built for authorities and administrators managing civic tickets.",
      },
      {
        src: "/projects/janseva-filing.svg",
        alt: "JanSeva citizen complaint filing and evidence upload preview",
        label: "Complaint Filing",
        caption:
          "Guided submission form enabling citizens to report issues with department, location, and supporting evidence.",
      },
      {
        src: "/projects/janseva-workflow.svg",
        alt: "JanSeva automated assignment and escalation workflow diagram",
        label: "Escalation Workflow",
        caption:
          "Automated lifecycle from initial filing and ward routing through SLA escalation checks and citizen feedback.",
      },
    ],
    introduction:
      "JanSeva is a full-stack civic grievance management portal built to bridge the gap between citizens and public authorities. It streamlines filing, tracking, department routing, and accountability through dedicated role-based workflows.",
    theIdea: {
      problem:
        "Traditional grievance reporting channels are often fragmented and opaque, leaving citizens unsure whether complaints were assigned, acted upon, or overdue.",
      whyBuilt:
        "I built JanSeva to design a structured, production-minded web application demonstrating role-based access control, relational data modeling, and automated operational workflows.",
      objectives: [
        "Support distinct workflows for citizens, department authorities, and administrators.",
        "Automate initial complaint assignment based on department and location.",
        "Provide configurable escalation paths when tickets exceed resolution timelines.",
        "Deliver clear status tracking, evidence uploads, and post-resolution feedback.",
      ],
    },
    overview: {
      summary:
        "Citizens submit complaints with supporting evidence and follow status updates in real time. Incoming tickets are automatically routed to the relevant department authority, while administrators monitor resolution KPIs and oversee escalated overdue grievances.",
      highlights: [
        "Role-based authentication for Citizens, Authorities, and Admins via NextAuth.js",
        "Automated ticket routing by department and location",
        "Configurable escalation workflows for overdue grievances",
        "Dedicated dashboards with performance metrics and citizen feedback loops",
      ],
    },
    technicalImplementation: {
      summary:
        "Built on Next.js with TypeScript and backed by PostgreSQL through Prisma ORM, JanSeva emphasizes strict data integrity, accessible UI primitives, and maintainable server-side workflows.",
      architecture: [
        {
          layer: "Next.js App & UI Layer",
          summary:
            "React, TypeScript, Tailwind CSS, and Radix UI deliver accessible forms, modals, and responsive role-specific dashboards.",
        },
        {
          layer: "Authentication & Authorization",
          summary:
            "NextAuth.js protects routes and enforces role-based permissions separating citizen actions from authority and admin controls.",
        },
        {
          layer: "Database & ORM",
          summary:
            "PostgreSQL managed via Prisma ORM models users, departments, grievance tickets, status histories, escalations, and feedback records.",
        },
      ],
      keyFeatures: [
        "Structured complaint submission with evidence attachments",
        "Real-time status tracking from filing through resolution",
        "Department and location-aware assignment rules",
        "Accessible, keyboard-friendly component patterns powered by Radix UI",
      ],
      developmentApproach:
        "Designed the relational schema first in Prisma to capture role relationships and auditability, then implemented NextAuth.js protection, automated routing logic, and polished responsive dashboards for each persona.",
    },
    challengesAndSolutions: [
      {
        challenge:
          "Enforcing strict separation between citizen, authority, and administrator views and mutations.",
        solution:
          "Centralized role checks with NextAuth.js session metadata across protected server routes and UI navigation guards.",
      },
      {
        challenge:
          "Keeping complaint status transitions and overdue escalations predictable as multiple departments collaborate.",
        solution:
          "Structured explicit grievance states in PostgreSQL via Prisma with clear department/location assignment rules and escalation triggers.",
      },
      {
        challenge:
          "Presenting dense ticket tables and metrics cleanly on both desktop and mobile screens.",
        solution:
          "Combined Radix UI accessible primitives with responsive Tailwind grids and clear status badges.",
      },
    ],
    conclusion: {
      outcome:
        "JanSeva showcases a scalable, production-ready approach to civic tech platforms, uniting structured relational modeling, automated routing, and transparent citizen feedback.",
      achievements: [
        "Shipped a complete multi-role Next.js + PostgreSQL + Prisma application.",
        "Implemented automated department assignment and escalation workflow logic.",
        "Built accessible, responsive interfaces with Radix UI and Tailwind CSS.",
      ],
      futureImprovements: [
        "Add automated email/SMS notifications on assignment and status changes.",
        "Integrate map-based hotspot clustering for recurring neighborhood issues.",
        "Provide downloadable CSV/PDF governance reports for municipal reviews.",
      ],
    },
  },

  proj5: {
    slug: "raahi",
    tagline: "Personalized ride booking with driver preferences, route visualization, and live tracking.",
    role: "Full-Stack Developer",
    timeline: "Full-Stack Project",
    status: "Live",
    thumbnail: {
      src: "/projects/raahi-banner.svg",
      alt: "Raahi travel companion and ride booking banner preview",
      label: "Hero Overview",
      caption:
        "Concept preview of Raahi's ride-booking and live tracking interface. Replace with live app screenshots anytime.",
    },
    gallery: [
      {
        src: "/projects/raahi-map.svg",
        alt: "Raahi interactive pickup and route selection map preview",
        label: "Booking & Route Map",
        caption:
          "Passenger booking view combining Google Maps route selection with preference-based driver choices.",
      },
      {
        src: "/projects/raahi-driver.svg",
        alt: "Raahi driver interface and ride lifecycle preview",
        label: "Driver Interface",
        caption:
          "Dedicated driver dashboard for reviewing requests, broadcasting live GPS updates, and completing rides.",
      },
      {
        src: "/projects/raahi-architecture.svg",
        alt: "Raahi FastAPI, Supabase, WebSockets, and Google Maps architecture diagram",
        label: "System Architecture",
        caption:
          "Dual-role architecture connecting React clients, FastAPI REST endpoints, a WebSocket tracking hub, Supabase/PostgreSQL, and Google Maps APIs.",
      },
    ],
    introduction:
      "Raahi is a full-stack ride-booking and travel companion web application built to make urban commuting more transparent and personalized. It connects passengers and drivers with interactive route mapping, live location updates, and preference-based driver selection.",
    theIdea: {
      problem:
        "Most ride-hailing experiences treat driver matching as a black box, giving passengers little flexibility to select drivers that match their comfort and travel preferences.",
      whyBuilt:
        "I built Raahi to explore real-time geospatial workflows—combining FastAPI, PostgreSQL/Supabase, WebSockets, and Google Maps APIs inside a dual-role mobility platform.",
      objectives: [
        "Build separate, role-appropriate experiences for passengers and drivers.",
        "Enable interactive pickup, destination, and route visualization via Google Maps API.",
        "Stream live driver coordinates and ride updates over WebSockets.",
        "Allow passengers to select drivers based on their travel preferences.",
      ],
    },
    overview: {
      summary:
        "Passengers choose pickup and drop-off points on an interactive map, browse available drivers matching their preferences, and confirm bookings. Drivers receive requests on a dedicated dashboard and share real-time location updates back to the passenger throughout the trip.",
      highlights: [
        "Dual passenger and driver interfaces secured by JWT authentication",
        "Google Maps API integration for route visualization and pickup selection",
        "Real-time driver tracking powered by WebSockets",
        "FastAPI + PostgreSQL backend integrated with Supabase services",
      ],
    },
    technicalImplementation: {
      summary:
        "Raahi pairs a fast, typed Python FastAPI backend with a modern React and TypeScript frontend. REST endpoints manage bookings and auth, while WebSockets handle continuous live tracking updates.",
      architecture: [
        {
          layer: "Frontend (React + TypeScript)",
          summary:
            "Renders separate passenger and driver flows alongside interactive Google Maps route views and real-time ride state panels.",
        },
        {
          layer: "Backend (FastAPI + Python)",
          summary:
            "Serves validated REST APIs, JWT role-based authentication, booking lifecycle logic, and a WebSocket hub for live coordinate streaming.",
        },
        {
          layer: "Data & Maps (Supabase / Postgres / Maps API)",
          summary:
            "Persists users, drivers, preferences, and trip histories in PostgreSQL via Supabase while delegating routing and geocoding to Google Maps APIs.",
        },
      ],
      keyFeatures: [
        "Role-based JWT authentication separating passenger and driver routes",
        "Interactive pickup/drop route planning with Google Maps",
        "Preference-driven driver browsing and ride confirmation",
        "Live GPS tracking synchronized via WebSockets",
      ],
      developmentApproach:
        "Designed the passenger and driver data models in PostgreSQL/Supabase, built typed FastAPI REST and WebSocket endpoints, integrated Google Maps APIs on the React frontend, and tested full end-to-end ride lifecycles.",
    },
    challengesAndSolutions: [
      {
        challenge:
          "Synchronizing live driver location changes smoothly without overloading REST APIs with polling traffic.",
        solution:
          "Offloaded coordinate broadcasts to a dedicated WebSocket channel so passengers receive real-time marker updates efficiently.",
      },
      {
        challenge:
          "Coordinating state cleanly across two distinct user roles sharing the same active ride entity.",
        solution:
          "Enforced explicit ride status transitions in FastAPI backed by PostgreSQL transactions and role-scoped JWT authorization.",
      },
      {
        challenge:
          "Integrating Google Maps APIs cleanly inside a responsive React interface without excessive re-renders.",
        solution:
          "Isolated map components and controlled marker/route updates cleanly based on memoized coordinates and live trip state.",
      },
    ],
    conclusion: {
      outcome:
        "Raahi demonstrates a cohesive mobility platform uniting geospatial APIs, real-time WebSocket tracking, and a personalized booking experience.",
      achievements: [
        "Connected React, FastAPI, Supabase/PostgreSQL, WebSockets, and Google Maps into one live system.",
        "Implemented distinct passenger and driver experiences with JWT role protection.",
        "Delivered an interactive ride-booking flow focused on transparency and driver choice.",
      ],
      futureImprovements: [
        "Add dynamic fare estimation, digital receipts, and payment gateway integration.",
        "Introduce in-trip chat and emergency SOS sharing features.",
        "Support ride-sharing/carpooling matching for similar routes.",
      ],
    },
  },

  proj6: {
    slug: "insight",
    tagline: "Adaptive Flutter wellness companion uniting daily planning, habit streaks, and screen-time insights.",
    role: "Mobile App Developer",
    timeline: "Personal Project",
    status: "Live",
    thumbnail: {
      src: "/projects/insight-banner.svg",
      alt: "INSIGHT adaptive health and wellness app banner preview",
      label: "Hero Overview",
      caption:
        "Concept preview of INSIGHT's daily score and wellness dashboard. Replace with real mobile screenshots anytime.",
    },
    gallery: [
      {
        src: "/projects/insight-planner.svg",
        alt: "INSIGHT daily task planner and activity tick sheet preview",
        label: "Daily Planner",
        caption:
          "Structured daily task planner and activity tick sheet paired with personalized local notification reminders.",
      },
      {
        src: "/projects/insight-analytics.svg",
        alt: "INSIGHT productivity score and weekly discipline charts preview",
        label: "Wellness Analytics",
        caption:
          "Fl Chart visualizations capturing weekly discipline, habit consistency, and behavioral screen-time trends.",
      },
      {
        src: "/projects/insight-themes.svg",
        alt: "INSIGHT adaptive light and dark theme preview",
        label: "Adaptive Themes",
        caption:
          "Consistent Light and Dark mode styling backed by BLoC state management and persistent Shared Preferences storage.",
      },
    ],
    introduction:
      "INSIGHT is a Flutter-based adaptive health and wellness companion designed to help users cultivate healthier daily routines. It combines structured planning, habit tracking, productivity scoring, and digital wellness insights in a single cohesive mobile experience.",
    theIdea: {
      problem:
        "Many people juggle separate apps for to-dos, habit streaks, reminders, and screen-time awareness, making it harder to connect daily discipline with digital well-being.",
      whyBuilt:
        "I built INSIGHT to apply clean Flutter state management (BLoC), persistent local storage, local notifications, and rich data visualization inside a genuinely useful everyday companion app.",
      objectives: [
        "Unify daily task planning, activity tick sheets, and discipline tracking in one app.",
        "Calculate actionable productivity scores and digital wellness insights.",
        "Deliver personalized local reminders and clear progress visualizations.",
        "Support seamless light/dark themes and reliable offline local persistence.",
      ],
    },
    overview: {
      summary:
        "Users organize their day using the task planner and activity tick sheet, receive timely local notifications, review weekly productivity and screen-time charts, and personalize their viewing experience with adaptive light and dark themes.",
      highlights: [
        "Daily task planner, activity tick sheet, and discipline tracking",
        "Digital wellness module monitoring screen time and behavioral insights",
        "Visual progress charts built with Fl Chart",
        "Predictable BLoC architecture with offline local persistence and adaptive themes",
      ],
    },
    technicalImplementation: {
      summary:
        "INSIGHT follows a modular Flutter architecture powered by BLoC for predictable state transitions, Go Router for declarative navigation, and local persistence for instant offline responsiveness.",
      architecture: [
        {
          layer: "State Management (BLoC)",
          summary:
            "Separates UI widgets from planner, habit, scoring, and theme business logic for clean maintainability and testability.",
        },
        {
          layer: "Navigation & Networking (Go Router + Dio)",
          summary:
            "Go Router handles structured screen transitions across modules while Dio prepares a clean HTTP client layer for future synced services.",
        },
        {
          layer: "Persistence, Alerts & Charts",
          summary:
            "Shared Preferences stores routines and preferences locally, Flutter Local Notifications powers reminders, and Fl Chart renders wellness trends.",
        },
      ],
      keyFeatures: [
        "Daily planner and one-tap activity tick sheet",
        "Productivity scoring paired with screen-time insight summaries",
        "Scheduled personalized reminders via local notifications",
        "Persistent light/dark theme switching with local storage",
      ],
      developmentApproach:
        "Built feature-by-feature using BLoC patterns—establishing core routing and theme persistence first, then adding planning/tracking modules, local notifications, and Fl Chart analytics screens.",
    },
    challengesAndSolutions: [
      {
        challenge:
          "Keeping planner checklists, discipline scores, and theme settings synchronized across multiple screens.",
        solution:
          "Centralized state transitions in dedicated BLoCs so updates propagate predictably to every dependent widget.",
      },
      {
        challenge:
          "Ensuring user routines remain intact offline and immediately available on app launch.",
        solution:
          "Backed state hydration and updates with Shared Preferences for fast, reliable local persistence.",
      },
      {
        challenge:
          "Making behavioral and screen-time metrics easy to understand at a glance on compact mobile screens.",
        solution:
          "Designed focused, high-contrast Fl Chart visualizations highlighting daily scores and weekly consistency trends.",
      },
    ],
    conclusion: {
      outcome:
        "INSIGHT brings personal planning, habit discipline, and digital wellness monitoring together in a polished, responsive Flutter application.",
      achievements: [
        "Architected a multi-module Flutter app using BLoC, Go Router, and Fl Chart.",
        "Implemented local notification reminders, persistent storage, and adaptive theming.",
        "Delivered a web preview alongside the mobile codebase for easy exploration.",
      ],
      futureImprovements: [
        "Add optional cloud backup and cross-device synchronization.",
        "Introduce adaptive AI coaching tips tailored to weekly habit patterns.",
        "Support wearable health metrics and home-screen quick widgets.",
      ],
    },
  },
};

export function getProjectSlug(project: ProjectItem): string {
  const detail = projectDetailsById[project.id];
  if (detail) return detail.slug;
  return project.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || project.id;
}

export function getProjectPath(project: ProjectItem): string {
  return `/projects/${getProjectSlug(project)}`;
}

function buildFallbackDetail(project: ProjectItem): ProjectDetailContent {
  const slug = getProjectSlug(project);
  return {
    slug,
    tagline: project.description,
    role: "Developer",
    timeline: "Portfolio Project",
    status: project.liveUrl ? "Live" : "Completed",
    thumbnail: {
      src: "/projects/chatterbox-banner.svg",
      alt: `${project.title} preview banner`,
      label: "Project Preview",
      caption: `Placeholder visual for ${project.title}. Add custom screenshots in src/data/projectDetails.ts.`,
    },
    gallery: [],
    introduction: project.description,
    theIdea: {
      problem: `Built to address real-world requirements within the ${project.category} domain.`,
      whyBuilt: project.longDescription || project.description,
      objectives: [
        "Deliver a clean, reliable, and user-friendly experience.",
        "Apply solid engineering practices across architecture and UI.",
      ],
    },
    overview: {
      summary: project.longDescription || project.description,
      highlights: project.technologies.slice(0, 4).map((tech) => `Built with ${tech}`),
    },
    technicalImplementation: {
      summary: `Implemented primarily using ${project.technologies.join(", ")}.`,
      architecture: [
        {
          layer: "Core Stack",
          summary: project.technologies.join(" • "),
        },
      ],
      keyFeatures: [project.description],
      developmentApproach:
        "Developed iteratively with attention to usability, responsiveness, and maintainable code structure.",
    },
    challengesAndSolutions: [
      {
        challenge: "Balancing functional completeness with a clean, responsive user interface.",
        solution: "Modularized components and focused on clear user flows across screen sizes.",
      },
    ],
    conclusion: {
      outcome: project.longDescription || project.description,
      achievements: ["Completed and published source repository and project showcase."],
      futureImprovements: ["Add dedicated case-study screenshots and performance metrics."],
    },
  };
}

export function getProjectDetailByIdentifier(
  identifier: string
): ResolvedProjectDetail | null {
  const normalized = identifier.trim().toLowerCase();
  const project = portfolioData.projects.find((item) => {
    const slug = getProjectSlug(item).toLowerCase();
    return slug === normalized || item.id.toLowerCase() === normalized;
  });

  if (!project) return null;

  return {
    project,
    detail: projectDetailsById[project.id] ?? buildFallbackDetail(project),
  };
}

export function getAdjacentProjects(currentProjectId: string): {
  previous: ProjectItem | null;
  next: ProjectItem | null;
} {
  const index = portfolioData.projects.findIndex((p) => p.id === currentProjectId);
  if (index === -1) return { previous: null, next: null };
  const total = portfolioData.projects.length;
  return {
    previous: portfolioData.projects[(index - 1 + total) % total] ?? null,
    next: portfolioData.projects[(index + 1) % total] ?? null,
  };
}
