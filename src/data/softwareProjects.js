// src/data/softwareProjects.js

export const softwareProjects = [
  {
    id: 1,
    title: 'NeuraSense',
    role: 'Full-Stack Developer & AI Engineer',
    description: 'A real-time traffic monitoring system engineered to analyze vehicle flow. Improved automated traffic data extraction accuracy using advanced object detection models.',
    techStack: ['ReactJS', 'Python', 'YOLOv8', 'OpenCV'],
    links: [
      { label: 'Live Demo', url: 'https://neurasense-web.vercel.app/dashboard' }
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
      { label: 'Video Demo', url: 'https://youtu.be/aQnoV9TrqbM?si=6crQcw4f791iITBt' }
    ]
  },
  {
    id: 4,
    title: 'MetroRun',
    role: 'Game Developer & Team Leader',
    description: 'A stylized 3D endless runner game set in Metro Manila. Engineered custom game mechanics, responsive lane-switching logic.',
    techStack: ['Unity', 'C#', '3D Modeling'],
    links: []
  },
  {
    id: 5,
    title: 'Concor',
    role: 'Frontend Developer & Team Leader',
    description: 'A responsive, frontend-only e-commerce web application. Designed and engineered the user interface with a focus on modern layouts, seamless product browsing, and an intuitive cart experience.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    links: []
  },
  {
    id: 6,
    title: 'RFID Attendance System',
    role: 'Hardware/Software Engineer',
    description: 'An automated attendance tracking system engineered using RFID technology. Bridged hardware and software by syncing physical card scans with a robust backend database to log real-time entry and exit data.',
    techStack: ['Arduino', 'MySQL', 'C++'],
    links: [
      { label: 'Video Demo', url: 'https://youtu.be/x6kIVUEeyDc?si=NGomdqSAOwAXs454' }
    ]
  },
  {
    id: 7,
    title: 'F1 Telemetry Dashboard',
    role: 'Frontend Developer',
    award: '🚧 In Development',
    description: 'A data visualization platform designed to display live race analytics. Currently mapping out API endpoints to ingest and render real-time driver telemetry, lap times, and track positioning data.',
    techStack: ['ReactJS', 'OpenF1 API', 'Data Visualization'],
    links: []
  }
];
