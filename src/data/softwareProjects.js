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
        title: 'Traffic Analytics & Flow Monitor',
        caption: 'Real-time vehicle density graph, automated count telemetry, and active camera feeds.',
        image: '/media/software-placeholder.svg'
      },
      {
        pageNumber: 2,
        title: 'Computer Vision Inference Feed',
        caption: 'YOLOv8 object detection bounding boxes and class classification overlay stream.',
        image: '/media/software-placeholder.svg'
      },
      {
        pageNumber: 3,
        title: 'System Architecture & Data Pipelines',
        caption: 'Backend processing node metrics, inference latency benchmarks, and API status.',
        image: '/media/software-placeholder.svg'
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
        image: '/media/clocket-preview.png'
      },
      {
        pageNumber: 2,
        title: 'Employee Self-Service Portal',
        caption: 'One-click clock-in interface, personal shift history, and timecard calendar.',
        image: '/media/software-placeholder.svg'
      },
      {
        pageNumber: 3,
        title: 'Attendance Reports & Audit Logs',
        caption: 'Exportable payroll logs, team filter metrics, and Firestore synchronization status.',
        image: '/media/software-placeholder.svg'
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
        title: 'Interactive Transit Map & Route Tracking',
        caption: 'Live vehicle markers, polyline route paths, and nearby passenger boarding stops.',
        image: '/media/software-placeholder.svg'
      },
      {
        pageNumber: 2,
        title: 'Vehicle Telemetry & Commuter ETA',
        caption: 'Real-time distance calculation, expected arrival times, and passenger capacity indicators.',
        image: '/media/software-placeholder.svg'
      },
      {
        pageNumber: 3,
        title: 'Transit Administration & Node Logs',
        caption: 'Fleet overview dashboard showing active e-jeepneys, route assignments, and driver states.',
        image: '/media/software-placeholder.svg'
      }
    ]
  },
  {
    id: 4,
    title: 'MetroRun',
    role: 'Game Developer & Team Leader',
    description: 'A stylized 3D endless runner game set in Metro Manila. Engineered custom game mechanics, responsive lane-switching logic, and Philippine-inspired obstacles.',
    techStack: ['Unity', 'C#', '3D Modeling'],
    links: [
      { label: 'GitHub', url: 'https://github.com/sajinobu' }
    ],
    features: [
      'Custom 3-lane physics controller with responsive jump, slide, and lane-switching mechanics.',
      'Procedural level generation algorithm dynamically spawning obstacles and collectibles.',
      'Culturally authentic 3D environment assets depicting familiar landmarks and transit.',
      'Game state management for high score tracking, power-ups, and audio playback.'
    ],
    pages: [
      {
        pageNumber: 1,
        title: 'Gameplay Action & Lane Mechanics',
        caption: 'Player character running through Metro Manila streets avoiding oncoming obstacles.',
        image: '/media/software-placeholder.svg'
      },
      {
        pageNumber: 2,
        title: 'Level Spawner & Asset Inspector',
        caption: 'Procedural segment generation, modular road tiles, and dynamic hazard collision boxes.',
        image: '/media/software-placeholder.svg'
      },
      {
        pageNumber: 3,
        title: 'Game Loop Architecture & Score System',
        caption: 'C# event dispatcher handling game over states, score persistence, and leaderboard logic.',
        image: '/media/software-placeholder.svg'
      }
    ]
  },
  {
    id: 5,
    title: 'Concor',
    role: 'Frontend Developer & Team Leader',
    description: 'A responsive, frontend-only e-commerce web application. Designed and engineered the user interface with a focus on modern layouts, seamless product browsing, and an intuitive cart experience.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    links: [
      { label: 'GitHub', url: 'https://github.com/sajinobu' }
    ],
    features: [
      'Clean product catalog with category filtering, real-time search, and price range sorting.',
      'Persistent shopping cart powered by browser local storage with instant quantity calculations.',
      'Responsive design adapting from mobile viewports to ultra-wide displays.',
      'Accessible form validation for mock checkout and customer shipping details.'
    ],
    pages: [
      {
        pageNumber: 1,
        title: 'Storefront Catalog & Grid Layout',
        caption: 'Featured products showcase, quick-view modal triggers, and category filter bars.',
        image: '/media/software-placeholder.svg'
      },
      {
        pageNumber: 2,
        title: 'Interactive Shopping Cart & Summary',
        caption: 'Slide-out cart drawer, dynamic price recalculation, and discount code application.',
        image: '/media/software-placeholder.svg'
      },
      {
        pageNumber: 3,
        title: 'Checkout Flow & Order Validation',
        caption: 'Multi-step form stepper, shipping input verification, and receipt summary view.',
        image: '/media/software-placeholder.svg'
      }
    ]
  },
  {
    id: 6,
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
        title: 'Hardware Circuit & Card Reader Assembly',
        caption: 'Arduino microcontroller, RC522 RFID scanner module, and status LED indicator breadboard.',
        image: '/media/software-placeholder.svg'
      },
      {
        pageNumber: 2,
        title: 'Database Schema & Log Ingestion',
        caption: 'MySQL schema mapping card UIDs to user identity records, department, and timestamps.',
        image: '/media/software-placeholder.svg'
      },
      {
        pageNumber: 3,
        title: 'Firmware Logic & Serial Communication',
        caption: 'C++ event loop handling antenna interrupts, UID validation, and serial data transmission.',
        image: '/media/software-placeholder.svg'
      }
    ]
  }
];
