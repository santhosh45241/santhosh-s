// ============================================================================
// Projects Data — Populated strictly from Santhosh S's résumé
// Add new project objects here to automatically generate cards & /projects/:slug pages
// ============================================================================

export const projects = [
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
