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

  /* Skills: one row per group. `primary` gets the green highlight; `used` names personal or team projects where the skills were used (never work); leave it empty when there is none. */
  /* Repos named in the skills lines that are not project cards; project card titles are linked automatically */
  repos: { TaskBridge: "https://github.com/moseeh/TaskBridge" },

  skills: [
    {
      group: "LANGUAGES",
      items: ["Go", "Rust", "JavaScript / TypeScript", "Python"],
      primary: "Go",
      used: "Go in GoDB, Real-Time Forum and Lem-in · Rust in Smart Road and Filler Bot · JavaScript in GraphQL Dash and Real-Time Forum",
    },
    {
      group: "BACKEND",
      items: [
        "gRPC & Protobuf",
        "REST",
        "GraphQL",
        "WebSockets",
        "Microservices",
      ],
      used: "gRPC and Protobuf in TaskBridge · WebSockets in Real-Time Forum · GraphQL in GraphQL Dash",
    },
    {
      group: "FRONTEND",
      items: ["Vue", "React / Next.js"],
      used: "React and Next.js in HomeSlice, a team project",
    },
    {
      group: "DATA",
      items: ["PostgreSQL", "SQLite", "MySQL", "Redis"],
      used: "SQLite in Real-Time Forum",
    },
    {
      group: "AI",
      items: ["AI agents", "Ollama", "MCP"],
      used: "",
    },
    {
      group: "TOOLS",
      items: ["Docker", "Git", "Linux", "CI/CD", "Claude Code"],
      used: "Docker in Real-Time Forum and Filler Bot · Git and Linux in everything",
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
    },
    {
      scene: "forum",
      title: "Real-Time Forum",
      lang: "GO",
      line: "WebSocket chat and live threads, no refreshes.",
      url: "https://github.com/moseeh/real-time-forum",
    },
    {
      scene: "db",
      title: "GoDB",
      lang: "GO",
      line: "In-memory SQL-style database: indexes, joins, REPL and web UI.",
      url: "https://github.com/moseeh/godb",
    },
    {
      scene: "filler",
      title: "Filler Bot",
      lang: "RUST",
      line: "An AI that fights for territory with heat maps.",
      url: "https://github.com/moseeh/filler",
    },
    {
      scene: "ants",
      title: "Lem-in",
      lang: "GO",
      line: "Ants through a graph in the fewest possible turns.",
      url: "https://github.com/moseeh/Go-Projects/tree/main/lem-in",
    },
    {
      scene: "graph",
      title: "GraphQL Dash",
      lang: "JS",
      line: "Student progress stats from a GraphQL API as hand-drawn SVG charts.",
      url: "https://moseeh.github.io/graphql/",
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

  /* How an AI agent works. Node positions are fractions of the canvas: h for wide screens, v for narrow. */
  trace: {
    nodes: {
      user: { label: "USER", sub: "browser", h: [0.07, 0.5], v: [0.5, 0.08] },
      gateway: {
        label: "GATEWAY",
        sub: "go · http",
        h: [0.27, 0.5],
        v: [0.5, 0.29],
      },
      agent: {
        label: "AGENT",
        sub: "go · planner",
        h: [0.5, 0.5],
        v: [0.5, 0.52],
        agent: true,
      },
      search: {
        label: "SEARCH",
        sub: "grpc · tool",
        h: [0.76, 0.17],
        v: [0.17, 0.84],
      },
      data: {
        label: "ORDERS",
        sub: "grpc · tool",
        h: [0.76, 0.5],
        v: [0.5, 0.84],
      },
      llm: { label: "MODEL", sub: "llm", h: [0.76, 0.83], v: [0.83, 0.84] },
    },
    edges: [
      ["user", "gateway"],
      ["gateway", "agent"],
      ["agent", "search"],
      ["agent", "data"],
      ["agent", "llm"],
    ],
    /* Each step moves a packet from a to b; color is "green" or "orange"; t overrides the 900ms duration */
    steps: [
      {
        a: "user",
        b: "gateway",
        color: "green",
        log: "POST /ask  <i>“where is order 1042?”</i>",
      },
      {
        a: "gateway",
        b: "agent",
        color: "green",
        log: "gRPC  Agent.Run(ctx, req)",
      },
      {
        a: "agent",
        b: "agent",
        color: "orange",
        log: "plan  → search the docs, then fetch the order",
        t: 1100,
      },
      {
        a: "agent",
        b: "search",
        color: "orange",
        log: 'tool  Search.Query("order status")',
      },
      { a: "search", b: "agent", color: "green", log: "      ← 3 passages" },
      {
        a: "agent",
        b: "data",
        color: "orange",
        log: "tool  Orders.Get(id: 1042)",
      },
      { a: "data", b: "agent", color: "green", log: "      ← status: shipped" },
      {
        a: "agent",
        b: "llm",
        color: "orange",
        log: "llm   Generate(grounded on 2 sources)",
      },
      {
        a: "llm",
        b: "agent",
        color: "green",
        log: "      ← answer + citations",
      },
      {
        a: "agent",
        b: "gateway",
        color: "green",
        log: "gRPC  stream tokens ↑",
      },
      {
        a: "gateway",
        b: "user",
        color: "green",
        log: "200   <i>“Shipped yesterday, arriving Friday.”</i>",
      },
    ],
  },
};
