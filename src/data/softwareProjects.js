// src/data/softwareProjects.js

export const softwareProjects = [
  {
    id: 1,
    title: 'NeuraSense',
    role: 'Full-Stack Developer & AI Engineer',
    description: 'A real-time traffic monitoring system engineered to analyze vehicle flow. Improved automated traffic data extraction accuracy using advanced object detection models.',
    techStack: ['ReactJS', 'Python', 'YOLOv8', 'OpenCV'],
    links: [
      { label: 'Live Demo', url: 'https://neurasense-web.vercel.app/dashboard' },
      { label: 'GitHub', url: 'https://github.com/sajinobu' }
    ],
    features: [
      'Automated vehicle detection and tracking using custom YOLOv8 model pipelines.',
      'Real-time video inference and stream processing through OpenCV and Python.',
      'Interactive ReactJS web dashboard displaying traffic density, vehicle counts, and analytics.',
      'Modular client-server architecture communicating via REST APIs.'
    ],
    pages: [
      {
        pageNumber: 1,
        title: 'System Dashboard & Spatial Node Map',
        caption: 'Real-time hardware telemetry, active camera node registry, and interactive spatial node positioning.',
        image: '/media/neurasense-dashboard.jpg'
      },
      {
        pageNumber: 2,
        title: 'Live Monitoring & Stream Controls',
        caption: 'Python-powered YOLO computer vision stream processor with HLS/M3U8 injection and database camera bindings.',
        image: '/media/neurasense-live-monitoring.png'
      },
      {
        pageNumber: 3,
        title: 'Traffic Analytics & Flow Distribution',
        caption: 'Live vehicle classification metrics, average speed telemetry, carbon footprint estimates, and hourly flow charts.',
        image: '/media/neurasense-analytics.png'
      },
      {
        pageNumber: 4,
        title: 'Detection Audit Trail Ledger',
        caption: 'Searchable live detection ledger logging timestamps, source cameras, vehicle classes, confidence scores, and speeds.',
        image: '/media/neurasense-audit-trail.png'
      }
    ]
  },
  {
    id: 2,
    title: 'Clocket',
    role: 'Full Stack Developer',
    description: 'A real-time attendance portal built to modernize workforce monitoring. Streamlined employee time-tracking workflows through secure database integration and a responsive UI.',
    techStack: ['ReactJS', 'Firebase', 'Figma'],
    links: [
      { label: 'Admin Demo (PDF)', url: '/Clocket Admin.pdf' },
      { label: 'Employee Demo (PDF)', url: '/Clocket Employee.pdf' }
    ],
    features: [
      'Comprehensive employee and administrator dashboards with role-based access control.',
      'Real-time check-in and checkout timestamps synced instantly to Firebase Firestore.',
      'Automated attendance reports, absence tracking, and timecard summaries.',
      'Mobile-responsive UI designed in Figma with high-contrast accessibility.'
    ],
    pages: [
      {
        pageNumber: 1,
        title: 'Administrator Workforce Overview',
        caption: 'Live attendance stats, clocked-in counts, and real-time employee activity feed.',
        image: '/media/clocket-dashboard.png'
      },
      {
        pageNumber: 2,
        title: 'Daily Attendance Logs',
        caption: 'Employee clock-in and clock-out timestamps, geolocation tags, status badges, and filters.',
        image: '/media/clocket-attendance-logs.png'
      },
      {
        pageNumber: 3,
        title: 'Live GPS Tracking Map',
        caption: 'Interactive map monitoring active employee sessions alongside a searchable workforce sidebar.',
        image: '/media/clocket-live-tracking.png'
      },
      {
        pageNumber: 4,
        title: 'Analytics & Insights',
        caption: 'Weekly attendance trends, on-time rate metrics, productive hours, and live workforce breakdown.',
        image: '/media/clocket-analytics.png'
      },
      {
        pageNumber: 5,
        title: 'Employee Profile & Schedule',
        caption: 'Individual shift schedules, average check-in times, logged hours, and recent attendance history.',
        image: '/media/clocket-employee-profile.png'
      },
      {
        pageNumber: 6,
        title: 'Team Overview & Management',
        caption: 'Team-level attendance metrics, leader assignment, active member rosters, and daily time logs.',
        image: '/media/clocket-team-overview.png'
      }
    ]
  },
  {
    id: 3,
    title: 'AbangPH',
    role: 'Full-Stack Developer',
    award: '🏆 2nd Place, Best Thesis',
    description: 'A real-time e-jeepney tracking application built to assist commuter navigation. Integrated live location updates and dynamic route displays to map vehicle movements, providing users with accurate transit data.',
    techStack: ['Kotlin', 'Jetpack Compose', 'Firebase', 'Google Maps API'],
    links: [
      { label: 'Video Demo', url: 'https://youtu.be/aQnoV9TrqbM?si=6crQcw4f791iITBt' },
      { label: 'GitHub', url: 'https://github.com/sajinobu' }
    ],
    features: [
      'Live GPS coordinate ingestion and vehicle route rendering with Google Maps API.',
      'Native Android interface built with Kotlin and Jetpack Compose for fluid animations.',
      'Real-time passenger ETA estimations based on live transit velocity and traffic stops.',
      'Awarded 2nd Place, Best Thesis for societal impact on local public transportation.'
    ],
    pages: [
      {
        pageNumber: 1,
        title: 'AbangPH Video Demo',
        caption: 'Full walkthrough of live e-jeepney GPS tracking, route display, and commuter ETA features.',
        youtubeId: 'aQnoV9TrqbM',
        image: 'https://img.youtube.com/vi/aQnoV9TrqbM/hqdefault.jpg'
      }
    ]
  },
  {
    id: 4,
    title: 'Vectis',
    role: 'Full-Stack Developer',
    description: 'An operational asset verification and transactional invoicing hub for creative post-production teams. Streamlines client management, SHA-256 verified deliverable uploads, and atomic invoicing workflows.',
    techStack: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL'],
    links: [
      { label: 'Live Demo', url: 'https://vectis-drab.vercel.app/' },
      { label: 'GitHub', url: 'https://github.com/sajinobu/vectis-spring-angular' }
    ],
    features: [
      'Raw parameterized SQL via Spring Boot 4 JdbcClient with explicit @Transactional(READ_COMMITTED) boundaries.',
      'O(1)-memory streaming deliverable uploads with SHA-256 checksum verification and FOR UPDATE version locking.',
      'Atomic invoicing engine with SELECT FOR UPDATE double-billing protection and strict DRAFT → ISSUED → PAID / VOID state transitions.',
      'Signal-based Angular UI featuring optimistic status updates with rollback, Reactive Forms, and RFC 7807 error handling.'
    ],
    pages: [
      {
        pageNumber: 1,
        title: 'Studio Operations Overview',
        caption: 'Live snapshot of active clients, projects, deliverable approval rates, invoice pipeline breakdown, and delivery progress.',
        image: '/media/vectis-overview.jpg'
      },
      {
        pageNumber: 2,
        title: 'Clients Directory & Rate Management',
        caption: 'Active client accounts with searchable contacts, hourly billing rates, and associated project counts.',
        image: '/media/vectis-clients.png'
      },
      {
        pageNumber: 3,
        title: 'Projects & Deliverable Progress',
        caption: 'Client-scoped project cards tracking budgets, deliverable approval ratios, status states, and deadlines.',
        image: '/media/vectis-projects.png'
      },
      {
        pageNumber: 4,
        title: 'Transactional Invoice Ledger',
        caption: 'Status-filtered invoice tracking across DRAFT, ISSUED, PAID, and VOID states with atomic billing totals.',
        image: '/media/vectis-invoices.png'
      },
      {
        pageNumber: 5,
        title: 'Workflow & Asset Verification Guide',
        caption: 'End-to-end 4-step studio pipeline from client onboarding and SHA-256 version verification to deterministic invoicing.',
        image: '/media/vectis-how-it-works.jpg'
      },
      {
        pageNumber: 6,
        title: 'Sign In & 1-Click Demo Access',
        caption: 'Multi-tenant authentication portal with isolated studio workspaces and instant demo login.',
        image: '/media/vectis-login.png'
      }
    ]
  },
  {
    id: 5,
    title: 'RFID Attendance System',
    role: 'Hardware/Software Engineer',
    description: 'An automated attendance tracking system engineered using RFID technology. Bridged hardware and software by syncing physical card scans with a robust backend database to log real-time entry and exit data.',
    techStack: ['Arduino', 'MySQL', 'C++'],
    links: [
      { label: 'Video Demo', url: 'https://youtu.be/x6kIVUEeyDc?si=NGomdqSAOwAXs454' },
      { label: 'GitHub', url: 'https://github.com/sajinobu' }
    ],
    features: [
      'Embedded C++ firmware on Arduino reading 13.56MHz RFID cards with sub-second response.',
      'Serial communication bridge syncing scan UID payloads directly into MySQL databases.',
      'Audio-visual feedback via buzzer frequencies and dual-color LED scan indicators.',
      'Database logging with precise ISO timestamps for entry, exit, and authorized access.'
    ],
    pages: [
      {
        pageNumber: 1,
        title: 'RFID Attendance System Video Demo',
        caption: 'Live hardware demonstration showing RFID card scanning, audio-visual feedback, and real-time MySQL logging.',
        youtubeId: 'x6kIVUEeyDc',
        image: 'https://img.youtube.com/vi/x6kIVUEeyDc/hqdefault.jpg'
      }
    ]
  }
];
