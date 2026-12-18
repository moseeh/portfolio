/* Page wiring: renders the content from js/data.js, runs the small text effects and the mini terminal, and drives the canvases from js/scenes.js. */
(function () {
  "use strict";
  var SITE = window.SITE,
    SCENES = window.SCENES;
  var REDUCE =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- render content ---------- */
  var half = SITE.marquee
    .map(function (w) {
      return "<span>" + w + "</span><i>✦</i>";
    })
    .join("");
  document.getElementById("track").innerHTML = half + half;

  var grid = document.getElementById("grid");
  SITE.projects.forEach(function (p) {
    var a = document.createElement("a");
    a.className = "proj";
    a.href = p.url;
    a.innerHTML =
      '<canvas data-scene="' +
      p.scene +
      '" aria-hidden="true"></canvas><div class="meta"><div class="top"><span class="lang' +
      (p.lang === "RUST" ? " rs" : "") +
      '">' +
      p.lang +
      "</span><span>" +
      (p.live ? "LIVE" : "SOURCE") +
      " ↗</span></div><h3>" +
      p.title +
      "</h3><p>" +
      p.line +
      '</p><span class="go">→ open</span></div>';
    grid.appendChild(a);
  });

  var log = document.getElementById("log");
  log.innerHTML = SITE.roles
    .map(function (r) {
      return (
        '<li class="commit' +
        (r.current ? " current" : "") +
        '"><span class="node" aria-hidden="true"></span><div class="body">' +
        '<div class="line1"><span class="hash">' +
        r.hash +
        '</span><span class="when">' +
        r.from +
        " → " +
        r.to +
        "</span>" +
        (r.current ? '<span class="ref">HEAD -&gt; main</span>' : "") +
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
  document.getElementById("posts").innerHTML = SITE.posts
    .map(function (p) {
      var d = p.date.split("-");
      return (
        '<a class="post" href="' +
        p.url +
        '"><span class="d">' +
        mon[+d[1] - 1] +
        " " +
        d[0] +
        '</span><span class="t">' +
        p.title +
        '</span><span class="rt">' +
        p.minutes +
        ' MIN</span><span class="arrow">→</span></a>'
      );
    })
    .join("");

  /* ---------- experience rows rise in on scroll (visible at rest without JS or with reduced motion) ---------- */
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
  var lines = SITE.taglines;
  var roll = document.getElementById("roll");
  if (!REDUCE) {
    var li = 0,
      ci = lines[0].length,
      del = true;
    setTimeout(function loop() {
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

  /* ---------- canvases ---------- */
  var mesh = SCENES.createMesh(document.getElementById("mesh"));
  var trace = SCENES.createTrace(
    document.getElementById("flowCanvas"),
    document.getElementById("flowLog"),
    SITE.trace,
  );

  var live = [];
  document.querySelectorAll("canvas[data-scene]").forEach(function (cv) {
    var item = {
      cv: cv,
      scene: SCENES.projects[cv.getAttribute("data-scene")],
      st: {},
      vis: true,
      hover: false,
    };
    item.f = SCENES.fit(cv);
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

  /* The hero network and the trace strip only draw while on screen */
  mesh.init();
  var last = performance.now();
  var onScreen = { mesh: true, flow: true };
  if ("IntersectionObserver" in window) {
    var sio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        onScreen[e.target === mesh.el ? "mesh" : "flow"] = e.isIntersecting;
      });
    });
    sio.observe(mesh.el);
    sio.observe(trace.el);
  }
  function frame(now) {
    var dt = Math.max(0, Math.min(now - last, 60));
    last = now;
    if (onScreen.flow) {
      try {
        trace.draw(dt);
      } catch (e) {
        console.error(e);
      }
    }
    if (onScreen.mesh) {
      try {
        mesh.draw();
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
    trace.draw(0, true);
    trace.renderLog(0, true);
    mesh.draw();
    live.forEach(function (it) {
      for (var s = 0; s < 60; s++)
        it.scene(it.f.ctx, it.f.w, it.f.h, 1400, it.st);
      paint(it, 1400);
    });
  } else {
    trace.draw(0);
    trace.renderLog(0);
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
      trace.fit();
      if (REDUCE) trace.draw(0, true);
      mesh.init();
      live.forEach(function (it) {
        it.f = SCENES.fit(it.cv);
        it.st = {};
        if (REDUCE) paint(it, 1400);
      });
      if (REDUCE) mesh.draw();
    }, 200);
  });

  /* ---------- copy email ---------- */
  document.getElementById("copy").addEventListener("click", function () {
    var b = this;
    try {
      navigator.clipboard.writeText(SITE.email).then(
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
      return SITE.terminal.whoami;
    },
    now: function () {
      return SITE.terminal.now;
    },
    stack: function () {
      return SITE.terminal.stack;
    },
    experience: function () {
      return SITE.roles
        .map(function (r) {
          return (
            '<span class="o">' +
            r.hash +
            "</span> " +
            (r.current ? '<span class="c">(HEAD -&gt; main)</span> ' : "") +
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
      return SITE.projects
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
      return SITE.email + "\n" + SITE.github;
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
