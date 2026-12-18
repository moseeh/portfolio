(function () {
  "use strict";
  var REDUCE =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var G = "#00ff88",
    O = "#ff6b35",
    M = "#3a3a3a",
    T = "#f2f2f2";

  /* ---------- data ---------- */
  var projects = [
    {
      key: "road",
      title: "Smart Road",
      lang: "RUST",
      line: "Self-driving cars cross an intersection with no traffic lights.",
      url: "https://github.com/moseeh/smart-road",
    },
    {
      key: "forum",
      title: "Real-Time Forum",
      lang: "GO",
      line: "WebSocket chat and live threads, no refreshes.",
      url: "https://github.com/moseeh/real-time-forum",
    },
    {
      key: "db",
      title: "GoDB",
      lang: "GO",
      line: "In-memory SQL-style database: indexes, joins, REPL and web UI.",
      url: "https://github.com/moseeh/godb",
    },
    {
      key: "filler",
      title: "Filler Bot",
      lang: "RUST",
      line: "An AI that fights for territory with heat maps.",
      url: "https://github.com/moseeh/filler",
    },
    {
      key: "ants",
      title: "Lem-in",
      lang: "GO",
      line: "Ants through a graph in the fewest possible turns.",
      url: "https://github.com/moseeh/Go-Projects/tree/main/lem-in",
    },
    {
      key: "graph",
      title: "GraphQL Dash",
      lang: "JS",
      line: "My Zone01 stats as hand-drawn SVG charts.",
      url: "https://moseeh.github.io/graphql/",
    },
  ];
  var posts = [
    [
      "2025-10-31",
      "Two Paths to Safety: How Go and Rust Made Opposite Bets",
      "https://dev.to/moseeh_52/two-paths-to-safety-how-go-and-rust-made-opposite-bets-2980",
      6,
    ],
    [
      "2025-06-20",
      "Getting Started with Clap: Rust CLI Apps",
      "https://dev.to/moseeh_52/getting-started-with-clap-a-beginners-guide-to-rust-cli-apps-1n3f",
      3,
    ],
    [
      "2025-06-14",
      "Getting Started with Electron",
      "https://dev.to/moseeh_52/getting-started-with-electron-a-guide-to-building-desktop-apps-5cm6",
      9,
    ],
    [
      "2025-02-18",
      "Building Modern SPAs with Vanilla JavaScript",
      "https://dev.to/moseeh_52/building-modern-spas-with-vanilla-javascript-a-beginners-guide-9a3",
      3,
    ],
    [
      "2024-10-07",
      "os.Stat() vs os.Lstat() in Go",
      "https://dev.to/moseeh_52/understanding-osstat-vs-oslstat-in-go-file-and-symlink-handling-3p5d",
      4,
    ],
    [
      "2024-05-16",
      "bufio.Scanner vs os.ReadFile in Go",
      "https://dev.to/moseeh_52/efficient-file-reading-in-go-mastering-bufionewscanner-vs-osreadfile-4h05",
      4,
    ],
  ];

  var roles = [
    {
      hash: "a91f3c2",
      from: "06/2026",
      to: "NOW",
      head: true,
      title: "Full Stack Software Engineer",
      org: "TechBridge Innovation",
      line: "Go microservices over gRPC, Vue front ends, AI agents.",
      tags: ["Go", "gRPC", "Protobuf", "Vue", "AI agents"],
    },
    {
      hash: "7c04e9b",
      from: "04/2026",
      to: "09/2026",
      title: "Backend Software Engineer",
      org: "Berrijam, via Evarest Technologies",
      line: "Go and Python services, local LLMs with Ollama, MCP.",
      tags: ["Go", "Python", "Ollama", "MCP"],
    },
    {
      hash: "3e8d51a",
      from: "10/2023",
      to: "03/2026",
      title: "Software Developer",
      org: "Zone01 Kisumu",
      line: "Go, Rust and JavaScript: real-time services, REST, WebSockets, gRPC.",
      tags: ["Go", "Rust", "JavaScript", "WebSockets", "SQLite"],
    },
  ];

  /* ---------- static render ---------- */
  var words = [
    "GO",
    "gRPC",
    "AI AGENTS",
    "RUST",
    "VUE",
    "PROTOBUF",
    "PYTHON",
    "OLLAMA",
    "MCP",
    "TYPESCRIPT",
    "MICROSERVICES",
    "WEBSOCKETS",
    "SYSTEMS",
  ];
  var track = document.getElementById("track"),
    half = words
      .map(function (w) {
        return "<span>" + w + "</span><i>✦</i>";
      })
      .join("");
  track.innerHTML = half + half;

  var grid = document.getElementById("grid");
  projects.forEach(function (p) {
    var a = document.createElement("a");
    a.className = "proj";
    a.href = p.url;
    a.innerHTML =
      '<canvas data-scene="' +
      p.key +
      '" aria-hidden="true"></canvas><div class="meta"><div class="top"><span class="lang' +
      (p.lang === "RUST" ? " rs" : "") +
      '">' +
      p.lang +
      "</span><span>" +
      (p.key === "graph" ? "LIVE" : "SOURCE") +
      " ↗</span></div><h3>" +
      p.title +
      "</h3><p>" +
      p.line +
      '</p><span class="go">→ open</span></div>';
    grid.appendChild(a);
  });
  var log = document.getElementById("log");
  log.innerHTML = roles
    .map(function (r) {
      return (
        '<li class="commit' +
        (r.head ? " current" : "") +
        '"><span class="node" aria-hidden="true"></span><div class="body">' +
        '<div class="line1"><span class="hash">' +
        r.hash +
        '</span><span class="when">' +
        r.from +
        " → " +
        r.to +
        "</span>" +
        (r.head ? '<span class="ref">HEAD -&gt; main</span>' : "") +
        "</div>" +
        "<h3>" +
        r.title +
        ' <span class="org">@ ' +
        r.org +
        "</span></h3><p>" +
        r.line +
        '</p><div class="chips">' +
        r.tags
          .map(function (t) {
            return '<span class="chip">' + t + "</span>";
          })
          .join("") +
        "</div></div></li>"
      );
    })
    .join("");
  if (!REDUCE && "IntersectionObserver" in window) {
    var rio = new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            rio.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    log.querySelectorAll(".commit").forEach(function (li, i) {
      li.classList.add("rise");
      li.style.transitionDelay = i * 90 + "ms";
      rio.observe(li);
    });
  }

  var mon = [
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DEC",
  ];
  document.getElementById("posts").innerHTML = posts
    .map(function (p) {
      var d = p[0].split("-");
      return (
        '<a class="post" href="' +
        p[2] +
        '"><span class="d">' +
        mon[+d[1] - 1] +
        " " +
        d[0] +
        '</span><span class="t">' +
        p[1] +
        '</span><span class="rt">' +
        p[3] +
        ' MIN</span><span class="arrow">→</span></a>'
      );
    })
    .join("");

  /* ---------- clock ---------- */
  function tick() {
    try {
      document.getElementById("clock").textContent =
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Africa/Nairobi",
        });
    } catch (e) {}
  }
  tick();
  setInterval(tick, 20000);

  /* ---------- name scramble (rests on the real name) ---------- */
  var glyphs = "!<>-_\\/[]{}=+*^?#01";
  function scramble(node) {
    var final = node.getAttribute("data-scramble"),
      frame = 0,
      total = 26;
    (function step() {
      var out = "";
      for (var i = 0; i < final.length; i++) {
        out +=
          frame > i * 3 + 8
            ? final[i]
            : glyphs[(Math.random() * glyphs.length) | 0];
      }
      node.textContent = out;
      if (frame++ < total) requestAnimationFrame(step);
      else node.textContent = final;
    })();
  }
  if (!REDUCE)
    document.querySelectorAll("[data-scramble]").forEach(function (n, i) {
      setTimeout(function () {
        scramble(n);
      }, i * 180);
    });

  /* ---------- rolling tagline ---------- */
  var lines = [
    "go engineer building ai agents",
    "grpc microservices, all day",
    "rustacean on weekends",
    "currently: wiring agents into go services",
  ];
  var roll = document.getElementById("roll");
  if (!REDUCE) {
    var li = 0,
      ci = lines[0].length,
      del = true;
    setTimeout(function loop() {
      var s = lines[li];
      if (del) {
        ci--;
        if (ci <= 0) {
          del = false;
          li = (li + 1) % lines.length;
        }
      } else {
        ci++;
        if (ci >= lines[li].length) {
          del = true;
          roll.textContent = lines[li];
          return setTimeout(loop, 2200);
        }
      }
      roll.textContent = lines[li].slice(0, Math.max(ci, 0));
      setTimeout(loop, del ? 28 : 55);
    }, 2600);
  }

  /* ---------- canvas helpers ---------- */
  function fit(c) {
    var r = c.getBoundingClientRect(),
      dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = Math.max(1, r.width * dpr);
    c.height = Math.max(1, r.height * dpr);
    var ctx = c.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: r.width, h: r.height };
  }
  function dot(ctx, x, y, r, col, glow) {
    ctx.fillStyle = col;
    if (glow) {
      ctx.shadowColor = col;
      ctx.shadowBlur = glow;
    }
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 6.2832);
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  /* ---------- hero: service mesh with agent nodes ---------- */
  var mesh = document.getElementById("mesh"),
    M2 = null,
    nodes = [],
    packets = [],
    mouse = { x: -999, y: -999 };
  function initMesh() {
    M2 = fit(mesh);
    nodes = [];
    var n = Math.round(Math.min(60, (M2.w * M2.h) / 16000));
    for (var i = 0; i < n; i++)
      nodes.push({
        x: Math.random() * M2.w,
        y: Math.random() * M2.h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        agent: i % 9 === 0,
      });
  }
  function drawMesh() {
    var ctx = M2.ctx,
      w = M2.w,
      h = M2.h,
      R = 150;
    ctx.clearRect(0, 0, w, h);
    nodes.forEach(function (a) {
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;
    });
    for (var i = 0; i < nodes.length; i++)
      for (var j = i + 1; j < nodes.length; j++) {
        var a = nodes[i],
          b = nodes[j],
          d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < R) {
          ctx.strokeStyle = "rgba(0,255,136," + 0.16 * (1 - d / R) + ")";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
          if (Math.random() < 0.0016 && packets.length < 40)
            packets.push({ a: a, b: b, t: 0, col: a.agent ? O : G });
        }
      }
    nodes.forEach(function (a) {
      var dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (dm < 180) {
        ctx.strokeStyle = "rgba(255,107,53," + 0.5 * (1 - dm / 180) + ")";
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
      dot(
        ctx,
        a.x,
        a.y,
        a.agent ? 3.2 : 1.8,
        a.agent ? O : "rgba(0,255,136,.55)",
        a.agent ? 14 : 0,
      );
    });
    packets = packets.filter(function (p) {
      p.t += 0.02;
      if (p.t >= 1) return false;
      dot(
        ctx,
        p.a.x + (p.b.x - p.a.x) * p.t,
        p.a.y + (p.b.y - p.a.y) * p.t,
        2,
        p.col,
        10,
      );
      return true;
    });
  }
  mesh.parentElement.addEventListener("mousemove", function (e) {
    var r = mesh.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  });
  mesh.parentElement.addEventListener("mouseleave", function () {
    mouse.x = mouse.y = -999;
  });

  /* ---------- project scenes ---------- */
  var scenes = {
    road: function (c, w, h, t) {
      var cx = w / 2,
        cy = h / 2,
        lw = 22;
      c.fillStyle = "#181818";
      c.fillRect(0, cy - lw, w, lw * 2);
      c.fillRect(cx - lw, 0, lw * 2, h);
      c.strokeStyle = M;
      c.setLineDash([6, 6]);
      c.beginPath();
      c.moveTo(0, cy);
      c.lineTo(w, cy);
      c.moveTo(cx, 0);
      c.lineTo(cx, h);
      c.stroke();
      c.setLineDash([]);
      var period = 2.4;
      for (var k = 0; k < 4; k++) {
        var dir = k,
          phase = (t / 1000 / period + k * 0.25) % 1;
        for (var n = 0; n < 3; n++) {
          var p = (phase + n / 3) % 1,
            L = (dir % 2 ? h : w) + 40,
            s = p * L - 20,
            x,
            y,
            ww = 14,
            hh = 8;
          if (dir === 0) {
            x = s;
            y = cy + lw / 2;
          } else if (dir === 1) {
            x = cx - lw / 2;
            y = s;
            ww = 8;
            hh = 14;
          } else if (dir === 2) {
            x = w - s;
            y = cy - lw / 2;
          } else {
            x = cx + lw / 2;
            y = h - s;
            ww = 8;
            hh = 14;
          }
          c.fillStyle = dir % 2 ? O : G;
          c.shadowColor = c.fillStyle;
          c.shadowBlur = 8;
          c.fillRect(x - ww / 2, y - hh / 2, ww, hh);
          c.shadowBlur = 0;
        }
      }
    },
    forum: function (c, w, h, t) {
      var cx = w / 2,
        cy = h / 2,
        r = Math.min(w, h) * 0.36,
        n = 7,
        s = t / 1000;
      var pts = [];
      for (var i = 0; i < n; i++) {
        var a = (i / n) * 6.2832 - 1.57;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
      }
      c.strokeStyle = "#222";
      pts.forEach(function (p) {
        c.beginPath();
        c.moveTo(cx, cy);
        c.lineTo(p[0], p[1]);
        c.stroke();
      });
      var cyc = ((s % 2) + 2) % 2,
        src = ((Math.floor(s / 2) % n) + n) % n;
      if (cyc < 1) {
        var p = pts[src];
        dot(c, p[0] + (cx - p[0]) * cyc, p[1] + (cy - p[1]) * cyc, 3, O, 10);
      } else {
        var q = cyc - 1;
        pts.forEach(function (p, i) {
          if (i !== src)
            dot(c, cx + (p[0] - cx) * q, cy + (p[1] - cy) * q, 2.5, G, 10);
        });
      }
      dot(c, cx, cy, 9, "#0d0d0d");
      c.strokeStyle = G;
      c.lineWidth = 2;
      c.beginPath();
      c.arc(cx, cy, 9, 0, 6.2832);
      c.stroke();
      c.lineWidth = 1;
      pts.forEach(function (p, i) {
        dot(c, p[0], p[1], 5, i === src ? O : "#2a2a2a");
      });
    },
    db: function (c, w, h, t, st) {
      var cols = 14,
        rows = 8,
        cw = w / cols,
        ch = h / rows;
      if (!st.cells) {
        st.cells = [];
        for (var i = 0; i < cols * rows; i++) st.cells.push({ v: 0, k: 0 });
      }
      if (Math.random() < 0.5) {
        var cell = st.cells[(Math.random() * st.cells.length) | 0];
        cell.v = 1;
        cell.k = Math.random() < 0.6 ? 1 : 2;
      }
      var sweep = (((t / 1000) % 3) / 3) * w;
      st.cells.forEach(function (cell, i) {
        var x = (i % cols) * cw,
          y = Math.floor(i / cols) * ch;
        cell.v *= 0.965;
        c.fillStyle = "#171717";
        c.fillRect(x + 2, y + 2, cw - 4, ch - 4);
        if (cell.v > 0.05) {
          c.globalAlpha = cell.v;
          c.fillStyle = cell.k === 1 ? G : O;
          c.fillRect(x + 2, y + 2, cw - 4, ch - 4);
          c.globalAlpha = 1;
        }
      });
      c.fillStyle = "rgba(0,255,136,.12)";
      c.fillRect(sweep - 2, 0, 4, h);
    },
    filler: function (c, w, h, t, st) {
      var cols = 24,
        rows = 15,
        cw = w / cols,
        ch = h / rows;
      if (!st.g || st.full) {
        st.g = new Array(cols * rows).fill(0);
        st.g[2 * cols + 2] = 1;
        st.g[(rows - 3) * cols + cols - 3] = 2;
        st.full = false;
        st.hold = 0;
      }
      var g = st.g;
      if (st.hold) {
        st.hold--;
        if (!st.hold) st.full = true;
      } else
        for (var side = 1; side <= 2; side++)
          for (var k = 0; k < 2; k++) {
            var cand = [];
            for (var i = 0; i < g.length; i++)
              if (!g[i]) {
                var x = i % cols,
                  y = (i / cols) | 0;
                if (
                  (x > 0 && g[i - 1] === side) ||
                  (x < cols - 1 && g[i + 1] === side) ||
                  (y > 0 && g[i - cols] === side) ||
                  (y < rows - 1 && g[i + cols] === side)
                )
                  cand.push(i);
              }
            if (cand.length) g[cand[(Math.random() * cand.length) | 0]] = side;
            else if (g.indexOf(0) < 0) st.hold = 90;
          }
      if (g.indexOf(0) < 0 && !st.hold) st.hold = 90;
      for (var j = 0; j < g.length; j++) {
        c.fillStyle = g[j] === 1 ? G : g[j] === 2 ? O : "#161616";
        c.globalAlpha = g[j] ? 0.85 : 1;
        c.fillRect(
          (j % cols) * cw + 1,
          ((j / cols) | 0) * ch + 1,
          cw - 2,
          ch - 2,
        );
      }
      c.globalAlpha = 1;
    },
    ants: function (c, w, h, t) {
      var N = [
        [0.08, 0.5],
        [0.3, 0.2],
        [0.3, 0.5],
        [0.3, 0.8],
        [0.55, 0.25],
        [0.55, 0.6],
        [0.75, 0.4],
        [0.75, 0.8],
        [0.92, 0.5],
      ].map(function (p) {
        return [p[0] * w, p[1] * h];
      });
      var E = [
        [0, 1],
        [0, 2],
        [0, 3],
        [1, 4],
        [2, 5],
        [3, 7],
        [4, 6],
        [5, 6],
        [6, 8],
        [7, 8],
        [2, 4],
        [5, 7],
      ];
      var paths = [
        [0, 1, 4, 6, 8],
        [0, 2, 5, 6, 8],
        [0, 3, 7, 8],
      ];
      c.strokeStyle = "#262626";
      c.lineWidth = 1.5;
      E.forEach(function (e) {
        c.beginPath();
        c.moveTo(N[e[0]][0], N[e[0]][1]);
        c.lineTo(N[e[1]][0], N[e[1]][1]);
        c.stroke();
      });
      c.strokeStyle = "rgba(0,255,136,.35)";
      paths.forEach(function (p) {
        c.beginPath();
        p.forEach(function (n, i) {
          i ? c.lineTo(N[n][0], N[n][1]) : c.moveTo(N[n][0], N[n][1]);
        });
        c.stroke();
      });
      c.lineWidth = 1;
      var s = t / 1000;
      paths.forEach(function (p, pi) {
        for (var a = 0; a < 3; a++) {
          var prog = ((s * 0.28 + a / 3 + pi * 0.11) % 1) * (p.length - 1),
            seg = Math.floor(prog),
            f = prog - seg;
          var A = N[p[seg]],
            B = N[p[seg + 1]];
          dot(c, A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f, 3, O, 8);
        }
      });
      N.forEach(function (n, i) {
        dot(
          c,
          n[0],
          n[1],
          i === 0 || i === 8 ? 7 : 4,
          i === 0 || i === 8 ? G : "#333",
          i === 0 || i === 8 ? 10 : 0,
        );
      });
    },
    graph: function (c, w, h, t) {
      var n = 12,
        bw = (w - 40) / n,
        s = t / 1000,
        base = h - 22;
      c.strokeStyle = "#1f1f1f";
      for (var g = 1; g < 4; g++) {
        c.beginPath();
        c.moveTo(20, base - (g * (h - 50)) / 4);
        c.lineTo(w - 20, base - (g * (h - 50)) / 4);
        c.stroke();
      }
      var pts = [];
      for (var i = 0; i < n; i++) {
        var v = 0.25 + 0.6 * (i / n) + 0.12 * Math.sin(s * 1.3 + i * 0.9);
        var bh = v * (h - 50),
          x = 20 + i * bw;
        c.fillStyle = i === n - 1 ? O : "rgba(0,255,136,.25)";
        c.fillRect(x + 3, base - bh, bw - 6, bh);
        pts.push([x + bw / 2, base - bh]);
      }
      c.strokeStyle = G;
      c.lineWidth = 2;
      c.beginPath();
      pts.forEach(function (p, i) {
        i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]);
      });
      c.stroke();
      c.lineWidth = 1;
      dot(c, pts[n - 1][0], pts[n - 1][1], 4, O, 10);
    },
  };

  var live = [];
  document.querySelectorAll("canvas[data-scene]").forEach(function (cv) {
    var item = {
      cv: cv,
      scene: scenes[cv.getAttribute("data-scene")],
      st: {},
      vis: true,
      hover: false,
    };
    item.f = fit(cv);
    live.push(item);
    cv.parentElement.addEventListener("mouseenter", function () {
      item.hover = true;
    });
    cv.parentElement.addEventListener("mouseleave", function () {
      item.hover = false;
    });
  });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        live.forEach(function (it) {
          if (it.cv === e.target) it.vis = e.isIntersecting;
        });
      });
    });
    live.forEach(function (it) {
      io.observe(it.cv);
    });
  }

  function paint(it, t) {
    if (it.dead) return;
    var c = it.f.ctx;
    c.clearRect(0, 0, it.f.w, it.f.h);
    try {
      it.scene(c, it.f.w, it.f.h, Math.max(0, t), it.st);
    } catch (e) {
      it.dead = true;
      if (window.console) console.error("scene stopped:", e);
    }
  }

  /* ---------- agent trace strip ---------- */
  var fc = document.getElementById("flowCanvas"),
    flog = document.getElementById("flowLog"),
    F = fit(fc);
  var NODES = {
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
  };
  var EDGES = [
    ["user", "gateway"],
    ["gateway", "agent"],
    ["agent", "search"],
    ["agent", "data"],
    ["agent", "llm"],
  ];
  var STEPS = [
    {
      a: "user",
      b: "gateway",
      c: G,
      log: "POST /ask  <i>“where is order 1042?”</i>",
    },
    { a: "gateway", b: "agent", c: G, log: "gRPC  Agent.Run(ctx, req)" },
    {
      a: "agent",
      b: "agent",
      c: O,
      log: "plan  → search the docs, then fetch the order",
      t: 1100,
    },
    {
      a: "agent",
      b: "search",
      c: O,
      log: 'tool  Search.Query("order status")',
    },
    { a: "search", b: "agent", c: G, log: "      ← 3 passages" },
    { a: "agent", b: "data", c: O, log: "tool  Orders.Get(id: 1042)" },
    { a: "data", b: "agent", c: G, log: "      ← status: shipped" },
    {
      a: "agent",
      b: "llm",
      c: O,
      log: "llm   Generate(grounded on 2 sources)",
    },
    { a: "llm", b: "agent", c: G, log: "      ← answer + citations" },
    { a: "agent", b: "gateway", c: G, log: "gRPC  stream tokens ↑" },
    {
      a: "gateway",
      b: "user",
      c: G,
      log: "200   <i>“Shipped yesterday, arriving Friday.”</i>",
    },
  ];
  var fs = { i: 0, t: 0, trail: [], shown: -1, hold: 0 };
  function npos(k) {
    var n = NODES[k],
      p = F.w < 640 ? n.v : n.h;
    return [p[0] * F.w, p[1] * F.h];
  }
  function renderLog(i, all) {
    if (all) {
      flog.innerHTML = STEPS.map(function (s) {
        return "<span>" + s.log + "</span>";
      }).join("");
      return;
    }
    var prev =
      i > 0 ? "<span>" + STEPS[i - 1].log + "</span>" : "<span>&nbsp;</span>";
    flog.innerHTML = prev + '<span class="cur">' + STEPS[i].log + "</span>";
  }
  function drawFlow(dt, staticAll) {
    var c = F.ctx,
      w = F.w,
      h = F.h,
      small = w < 640;
    c.clearRect(0, 0, w, h);
    c.strokeStyle = "rgba(0,255,136,.04)";
    for (var gx = 0; gx < w; gx += 28) {
      c.beginPath();
      c.moveTo(gx, 0);
      c.lineTo(gx, h);
      c.stroke();
    }
    for (var gy = 0; gy < h; gy += 28) {
      c.beginPath();
      c.moveTo(0, gy);
      c.lineTo(w, gy);
      c.stroke();
    }
    var st = STEPS[fs.i];
    EDGES.forEach(function (e) {
      var A = npos(e[0]),
        B = npos(e[1]);
      var on =
        staticAll ||
        (fs.hold <= 0 &&
          st &&
          ((st.a === e[0] && st.b === e[1]) ||
            (st.a === e[1] && st.b === e[0])));
      c.strokeStyle = on
        ? staticAll
          ? "rgba(0,255,136,.5)"
          : st.c
        : "#262626";
      c.lineWidth = on ? 1.6 : 1;
      c.setLineDash(on ? [] : [4, 5]);
      c.beginPath();
      c.moveTo(A[0], A[1]);
      c.lineTo(B[0], B[1]);
      c.stroke();
    });
    c.setLineDash([]);
    c.lineWidth = 1;

    if (!staticAll && st) {
      if (fs.hold > 0) {
        fs.hold -= dt;
      } else {
        if (fs.shown !== fs.i) {
          renderLog(fs.i);
          fs.shown = fs.i;
        }
        var dur = st.t || 900;
        fs.t += dt;
        var p = Math.min(fs.t / dur, 1),
          e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        if (st.a !== st.b) {
          var A2 = npos(st.a),
            B2 = npos(st.b),
            x = A2[0] + (B2[0] - A2[0]) * e,
            y = A2[1] + (B2[1] - A2[1]) * e;
          fs.trail.push([x, y]);
          if (fs.trail.length > 14) fs.trail.shift();
          fs.trail.forEach(function (q, i) {
            c.globalAlpha = (i / fs.trail.length) * 0.6;
            dot(c, q[0], q[1], 3, st.c);
          });
          c.globalAlpha = 1;
          dot(c, x, y, 5, st.c, 16);
        }
        if (p >= 1) {
          fs.i++;
          fs.t = 0;
          fs.trail = [];
          if (fs.i >= STEPS.length) {
            fs.i = 0;
            fs.hold = 2200;
          }
        }
      }
    }
    var thinking =
      !staticAll && st && st.a === "agent" && st.b === "agent" && fs.hold <= 0;
    Object.keys(NODES).forEach(function (k) {
      var n = NODES[k],
        P = npos(k),
        bw = small ? 84 : 112,
        bh = small ? 40 : 48;
      var active =
        !staticAll && st && fs.hold <= 0 && (st.a === k || st.b === k);
      if (n.agent) {
        var ring =
          30 + 8 * Math.sin(performance.now() / (thinking ? 120 : 400));
        c.strokeStyle = "rgba(255,107,53," + (thinking ? 0.7 : 0.25) + ")";
        c.beginPath();
        c.arc(P[0], P[1], ring + (small ? 10 : 22), 0, 6.2832);
        c.stroke();
      }
      c.fillStyle = "#0c0c0c";
      c.fillRect(P[0] - bw / 2, P[1] - bh / 2, bw, bh);
      c.strokeStyle = n.agent ? O : active ? G : "#333";
      c.lineWidth = active || n.agent ? 2 : 1;
      if (active) {
        c.shadowColor = c.strokeStyle;
        c.shadowBlur = 14;
      }
      c.strokeRect(P[0] - bw / 2, P[1] - bh / 2, bw, bh);
      c.shadowBlur = 0;
      c.lineWidth = 1;
      c.textAlign = "center";
      c.fillStyle = n.agent ? O : T;
      c.font = "700 " + (small ? 11 : 13) + "px JetBrains Mono, monospace";
      c.fillText(n.label, P[0], P[1] - 2);
      c.fillStyle = "#777";
      c.font = (small ? 9 : 10.5) + "px JetBrains Mono, monospace";
      c.fillText(n.sub, P[0], P[1] + (small ? 11 : 13));
    });
  }

  initMesh();
  var start = performance.now(),
    last = start;
  var onScreen = { mesh: true, flow: true };
  if ("IntersectionObserver" in window) {
    var sio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        onScreen[e.target === mesh ? "mesh" : "flow"] = e.isIntersecting;
      });
    });
    sio.observe(mesh);
    sio.observe(fc);
  }
  function frame(now) {
    var dt = Math.max(0, Math.min(now - last, 60));
    last = now;
    if (onScreen.flow) {
      try {
        drawFlow(dt);
      } catch (e) {
        console.error(e);
      }
    }
    if (onScreen.mesh) {
      try {
        drawMesh();
      } catch (e) {
        console.error(e);
      }
    }
    live.forEach(function (it) {
      it.t = (it.t || 0) + dt * (it.hover ? 2.2 : 1);
      if (it.vis) paint(it, it.t);
    });
    requestAnimationFrame(frame);
  }
  if (REDUCE) {
    drawFlow(0, true);
    renderLog(0, true);
    drawMesh();
    live.forEach(function (it) {
      for (var s = 0; s < 60; s++)
        it.scene(it.f.ctx, it.f.w, it.f.h, 1400, it.st);
      paint(it, 1400);
    });
  } else {
    drawFlow(0);
    renderLog(0);
    live.forEach(function (it) {
      paint(it, 0);
    });
    requestAnimationFrame(frame);
  }
  var rz,
    lastW = 0;
  if ("ResizeObserver" in window)
    new ResizeObserver(function () {
      if (document.body.clientWidth !== lastW) {
        lastW = document.body.clientWidth;
        window.dispatchEvent(new Event("resize"));
      }
    }).observe(document.body);
  window.addEventListener("resize", function () {
    clearTimeout(rz);
    rz = setTimeout(function () {
      F = fit(fc);
      if (REDUCE) drawFlow(0, true);
      initMesh();
      live.forEach(function (it) {
        it.f = fit(it.cv);
        it.st = {};
        if (REDUCE) paint(it, 1400);
      });
      if (REDUCE) drawMesh();
    }, 200);
  });

  /* ---------- copy email ---------- */
  document.getElementById("copy").addEventListener("click", function () {
    var b = this;
    try {
      navigator.clipboard.writeText("mosesadrian825@gmail.com").then(
        function () {
          b.textContent = "COPIED ✓";
        },
        function () {
          b.textContent = "SELECT TO COPY";
        },
      );
    } catch (e) {
      b.textContent = "SELECT TO COPY";
    }
  });

  /* ---------- mini terminal ---------- */
  var term = document.getElementById("term"),
    out = document.getElementById("tout"),
    tin = document.getElementById("tin");
  function say(html, cls) {
    var d = document.createElement("div");
    if (cls) d.className = cls;
    d.innerHTML = html;
    out.appendChild(d);
    out.scrollTop = out.scrollHeight;
  }
  var cmds = {
    help: function () {
      return "whoami · now · experience · stack · projects · contact · clear · sudo hire moses";
    },
    whoami: function () {
      return "moses otieno onyango. full-stack engineer, go first. kisumu, kenya. leaning hard into applied ai.";
    },
    now: function () {
      return "full-time: go microservices over grpc, vue on top, ai agents inside.\nafter hours: rust systems tools, built from scratch.";
    },
    stack: function () {
      return "go · grpc · protobuf · vue · rust · python · typescript · ollama · mcp · sqlite · postgresql · docker · linux";
    },
    experience: function () {
      return roles
        .map(function (r) {
          return (
            '<span class="o">' +
            r.hash +
            "</span> " +
            (r.head ? '<span class="c">(HEAD -&gt; main)</span> ' : "") +
            r.from +
            " → " +
            r.to +
            "  " +
            r.title.toLowerCase() +
            " @ " +
            r.org.toLowerCase()
          );
        })
        .join("\n");
    },
    projects: function () {
      return projects
        .map(function (p) {
          return (
            "./" +
            p.title.toLowerCase().replace(/\s+/g, "-") +
            "  [" +
            p.lang.toLowerCase() +
            "]"
          );
        })
        .join("\n");
    },
    contact: function () {
      return "mosesadrian825@gmail.com\ngithub.com/moseeh";
    },
    "sudo hire moses": function () {
      return '<span class="o">[sudo] permission granted.</span>\nopening ./contact …';
    },
  };
  function openT() {
    term.classList.add("open");
    if (!out.childNodes.length)
      say('type <span class="c">help</span> to see commands.');
    tin.focus();
  }
  document.getElementById("tbtn").addEventListener("click", function () {
    term.classList.contains("open") ? term.classList.remove("open") : openT();
  });
  document.getElementById("tclose").addEventListener("click", function () {
    term.classList.remove("open");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") term.classList.remove("open");
  });
  document.getElementById("tform").addEventListener("submit", function (e) {
    e.preventDefault();
    var v = tin.value.trim().toLowerCase();
    tin.value = "";
    if (!v) return;
    say('<span class="c">$</span> ' + v.replace(/</g, "&lt;"));
    if (v === "clear") {
      out.innerHTML = "";
      return;
    }
    var f = cmds[v];
    say(
      f ? f() : "command not found: " + v.replace(/</g, "&lt;") + ". try help",
    );
    if (v === "sudo hire moses")
      setTimeout(function () {
        document.getElementById("contact").scrollIntoView();
      }, 700);
  });
})();
