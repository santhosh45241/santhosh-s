// ============================================================================
// Projects Data — Populated from Santhosh S's résumé & GitHub repositories
// Add new project objects here to automatically generate cards & /projects/:slug pages
// ============================================================================

export const projects = [
  {
    slug: "smart-rural-bus-tracking-system",
    featured: true,
    title: "Smart Rural Bus Tracking System (SmartBus 360)",
    category: "Full-Stack Transit Platform",
    period: "2026",
    summary:
      "A real-time public transit platform for small cities and rural corridors featuring a satellite passenger tracking portal, dynamic e-ticketing with QR boarding passes, an interactive Conductor ETM POS system with live GPS telemetry, and fleet analytics.",
    problem:
      "Commuters and transit operators in small cities and rural corridors often lack real-time bus location visibility, automated fare calculation, digital boarding passes, and unified occupancy tracking.",
    whatIBuilt: [
      "Built the Passenger Portal with multi-layer Leaflet maps (Satellite, Dark, Street), trip fare calculator, wallet/UPI checkout, and QR boarding passes.",
      "Implemented the Conductor Companion & ETM POS featuring stage-based ticketing, concession counters, thermal receipt printing, camera QR validation, and 3-second GPS telemetry broadcasting.",
      "Created the Fleet Analytics dashboard with Chart.js for hourly ridership curves, occupancy distribution, and route performance scorecards.",
      "Developed the FastAPI backend with SQLAlchemy ORM, Pydantic v2 validation schemas, and SQLite persistence.",
    ],
    stack: [
      "HTML5 & CSS3",
      "JavaScript (ES6+)",
      "Leaflet.js & Chart.js",
      "Python & FastAPI",
      "SQLAlchemy & SQLite",
      "Pydantic v2",
    ],
    decisionsAndTradeoffs: [
      "Served lightweight vanilla HTML/JS + Leaflet/Chart.js interfaces directly alongside a FastAPI + SQLite backend so Passenger, Conductor ETM, and Analytics modules deploy from one unified service with no frontend build step.",
      "Used SQLite with SQLAlchemy ORM and Pydantic v2 schemas for portable local persistence and straightforward setup.",
    ],
    result:
      "Delivered an end-to-end Smart India Hackathon (SIH) prototype combining live bus tracking, cashless QR ticketing, conductor ETM POS, and fleet analytics under one FastAPI platform.",
    links: {
      code: "https://github.com/santhosh45241/Smart-Rural-Bus-Tracking-System",
      demo: null, // TODO: Add live demo URL if hosted
    },
    image: null,
  },
  {
    slug: "smart-vehicle-attendance-system",
    featured: true,
    title: "Smart Vehicle Attendance System",
    category: "Web & Hardware Integration",
    // TODO: Add completion year or semester (e.g. "2026")
    period: "TODO: Add project date",
    summary:
      "Web-based vehicle attendance management system integrated with a sensor and camera to automatically detect and record vehicle entries and exits.",
    problem:
      "Manual tracking of vehicle entries and exits requires repetitive effort and is prone to human error, without providing immediate, real-time attendance records.",
    whatIBuilt: [
      "Designed and developed the web interface.",
      "Integrated sensor and camera for automatic vehicle detection.",
      "Automated vehicle attendance recording.",
      "Improved accuracy and reduced manual effort.",
    ],
    // TODO: Replace/expand with exact languages, frameworks, and hardware models used
    stack: [
      "Web Interface (TODO: specify frontend/backend tools)",
      "Sensor Integration (TODO: specify sensor module)",
      "Camera Detection (TODO: specify camera / vision library)",
    ],
    // TODO: Add architectural decisions and trade-offs you made while building this
    decisionsAndTradeoffs: [
      "TODO: Describe a key technical decision (e.g., how sensor triggers coordinate with camera capture, or how records are persisted for real-time lookup).",
      "TODO: Describe a trade-off you evaluated (e.g., accuracy vs. latency or hardware cost constraints).",
    ],
    result:
      "Reduced manual tracking, improved accuracy, and provided real-time attendance records through an easy-to-use web interface. TODO: Add tested metrics (e.g., detection accuracy or average logging time) if measured.",
    links: {
      // TODO: Add your GitHub repo and live demo URLs when published
      code: null,
      demo: null,
    },
    // TODO: Add screenshot path under public/images/ when available
    image: null,
  },
];
