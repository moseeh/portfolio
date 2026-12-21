/* All site content lives here. Edit this file to change what the page says; js/main.js renders it and js/scenes.js draws the canvases. */
window.SITE = {
  email: "mosesadrian825@gmail.com",
  github: "github.com/moseeh",

  /* Line under the name: the prefix stays put and the endings type in turn. Keep endings short so the line stays on one row beside the buttons. */
  tagline: {
    prefix: "I build",
    endings: [
      "Go microservices",
      "AI features",
      "web front ends",
      "Rust tools",
    ],
  },

  /* Skills as a folder list: one folder per area with its skills. A skill links to a repo when its exact name appears in that repo's `uses` list (projects below and moreRepos). */
  stack: [
    {
      dir: "languages",
      items: ["Go", "Rust", "JavaScript / TypeScript", "Python"],
    },
    {
      dir: "backend",
      items: [
        "gRPC & Protobuf",
        "REST",
        "GraphQL",
        "WebSockets",
        "Microservices",
      ],
    },
    { dir: "frontend", items: ["Vue", "React / Next.js"] },
    { dir: "ai", items: ["AI agents", "MCP", "Ollama"] },
    {
      dir: "systems",
      items: ["Concurrency", "Networking / HTTP", "CLI tools", "Algorithms"],
    },
    { dir: "data", items: ["PostgreSQL", "SQLite", "MySQL", "Redis"] },
    {
      dir: "cloud",
      items: ["GCP", "Cloud Run", "Spanner", "Pub/Sub", "Terraform"],
    },
    { dir: "tools", items: ["Docker", "Git", "Linux", "CI/CD", "Claude Code"] },
  ],

  /* Public repos that are not project cards but still back a skill */
  moreRepos: [
    {
      title: "localhost",
      lang: "RUST",
      url: "https://github.com/moseeh/localhost",
      uses: ["Rust", "Networking / HTTP", "Linux", "Git"],
    },
    {
      title: "wget",
      lang: "RUST",
      url: "https://github.com/moseeh/wget",
      uses: ["Rust", "Concurrency", "Networking / HTTP", "CLI tools", "Git"],
    },
    {
      title: "TaskBridge",
      lang: "GO",
      url: "https://github.com/moseeh/TaskBridge",
      uses: ["Go", "gRPC & Protobuf", "Git"],
    },
    {
      title: "HomeSlice",
      lang: "TS",
      note: "team project",
      url: "https://github.com/moseeh/homeslice",
      uses: ["React / Next.js", "JavaScript / TypeScript", "Git"],
    },
  ],

  /* Experience: newest first. The only place company names appear on the site. `current: true` adds the CURRENT label. Tech only, no client details. */
  roles: [
    {
      from: "06/2026",
      to: "NOW",
      current: true,
      title: "Full Stack Software Engineer",
      org: "TechBridge Innovation",
      line: "Go microservices over gRPC, Vue front ends, AI agents.",
      tags: ["Go", "gRPC", "Protobuf", "Vue", "AI agents"],
    },
    {
      from: "04/2026",
      to: "09/2026",
      title: "Backend Software Engineer",
      org: "Berrijam, via Evarest Technologies",
      line: "Go and Python services, local LLMs with Ollama, MCP.",
      tags: ["Go", "Python", "Ollama", "MCP"],
    },
    {
      from: "10/2023",
      to: "03/2026",
      title: "Software Developer",
      org: "Zone01 Kisumu",
      line: "Go, Rust and JavaScript: real-time services, REST, WebSockets, gRPC.",
      tags: ["Go", "Rust", "JavaScript", "WebSockets", "SQLite"],
    },
  ],

  /* Projects: `scene` picks the canvas animation in js/scenes.js, `live` marks a demo link */
  projects: [
    {
      scene: "road",
      title: "Smart Road",
      lang: "RUST",
      line: "Self-driving cars cross an intersection with no traffic lights.",
      url: "https://github.com/moseeh/smart-road",
      uses: ["Rust", "Git", "Linux", "Algorithms"],
    },
    {
      scene: "forum",
      title: "Real-Time Forum",
      lang: "GO",
      line: "WebSocket chat and live threads, no refreshes.",
      url: "https://github.com/moseeh/real-time-forum",
      uses: [
        "Go",
        "JavaScript / TypeScript",
        "WebSockets",
        "SQLite",
        "Docker",
        "Git",
        "Linux",
        "Networking / HTTP",
      ],
    },
    {
      scene: "db",
      title: "GoDB",
      lang: "GO",
      line: "In-memory SQL-style database: indexes, joins, REPL and web UI.",
      url: "https://github.com/moseeh/godb",
      uses: ["Go", "REST", "Git", "Linux", "CLI tools"],
    },
    {
      scene: "filler",
      title: "Filler Bot",
      lang: "RUST",
      line: "An AI that fights for territory with heat maps.",
      url: "https://github.com/moseeh/filler",
      uses: ["Rust", "Docker", "Git", "Linux", "Algorithms"],
    },
    {
      scene: "ants",
      title: "Lem-in",
      lang: "GO",
      line: "Ants through a graph in the fewest possible turns.",
      url: "https://github.com/moseeh/Go-Projects/tree/main/lem-in",
      uses: ["Go", "Git", "Linux", "Algorithms"],
    },
    {
      scene: "graph",
      title: "GraphQL Dash",
      lang: "JS",
      line: "Student progress stats from a GraphQL API as hand-drawn SVG charts.",
      url: "https://moseeh.github.io/graphql/",
      uses: ["JavaScript / TypeScript", "GraphQL", "Git"],
      live: true,
    },
  ],

  /* Writing: dev.to articles, newest first */
  posts: [
    {
      date: "2025-10-31",
      title: "Two Paths to Safety: How Go and Rust Made Opposite Bets",
      url: "https://dev.to/moseeh_52/two-paths-to-safety-how-go-and-rust-made-opposite-bets-2980",
      minutes: 6,
    },
    {
      date: "2025-06-20",
      title: "Getting Started with Clap: Rust CLI Apps",
      url: "https://dev.to/moseeh_52/getting-started-with-clap-a-beginners-guide-to-rust-cli-apps-1n3f",
      minutes: 3,
    },
    {
      date: "2025-06-14",
      title: "Getting Started with Electron",
      url: "https://dev.to/moseeh_52/getting-started-with-electron-a-guide-to-building-desktop-apps-5cm6",
      minutes: 9,
    },
    {
      date: "2025-02-18",
      title: "Building Modern SPAs with Vanilla JavaScript",
      url: "https://dev.to/moseeh_52/building-modern-spas-with-vanilla-javascript-a-beginners-guide-9a3",
      minutes: 3,
    },
    {
      date: "2024-10-07",
      title: "os.Stat() vs os.Lstat() in Go",
      url: "https://dev.to/moseeh_52/understanding-osstat-vs-oslstat-in-go-file-and-symlink-handling-3p5d",
      minutes: 4,
    },
    {
      date: "2024-05-16",
      title: "bufio.Scanner vs os.ReadFile in Go",
      url: "https://dev.to/moseeh_52/efficient-file-reading-in-go-mastering-bufionewscanner-vs-osreadfile-4h05",
      minutes: 4,
    },
  ],

  /* Mini terminal replies; experience, stack, projects and contact are built from the data above */
  terminal: {
    whoami:
      "moses otieno onyango. full-stack engineer, go first. nairobi, kenya. leaning hard into applied ai.",
    now: "full-time: go microservices over grpc, vue on top, ai agents inside.\nafter hours: rust systems tools, built from scratch.",
  },
};
