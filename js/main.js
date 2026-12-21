/* Page wiring: renders the content from js/data.js, runs the small text effects and the mini terminal, and drives the canvases from js/scenes.js. */
(function () {
  "use strict";
  var SITE = window.SITE,
    SCENES = window.SCENES;
  var REDUCE =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- render content ---------- */
  /* Project and repo names in the skills lines become links to the project */
  var repoLinks = {};
  SITE.projects.forEach(function (p) {
    repoLinks[p.title] = p.url;
  });
  Object.keys(SITE.repos).forEach(function (k) {
    repoLinks[k] = SITE.repos[k];
  });
  var repoNames = new RegExp(
    Object.keys(repoLinks)
      .sort(function (a, b) {
        return b.length - a.length;
      })
      .map(function (k) {
        return k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      })
      .join("|"),
    "g",
  );
  function linkRepos(text) {
    return text.replace(repoNames, function (name) {
      return '<a href="' + repoLinks[name] + '">' + name + "</a>";
    });
  }

  document.getElementById("skillList").innerHTML = SITE.skills
    .map(function (g) {
      return (
        '<div class="srow"><dt>' +
        g.group +
        '</dt><dd><div class="chips">' +
        g.items
          .map(function (s) {
            return (
              '<span class="chip' +
              (s === g.primary ? " main" : "") +
              '">' +
              s +
              "</span>"
            );
          })
          .join("") +
        "</div>" +
        (g.used
          ? '<p class="used"><b>↳</b> ' + linkRepos(g.used) + "</p>"
          : "") +
        "</dd></div>"
      );
    })
    .join("");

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
      "</span></div><h3>" +
      p.title +
      "</h3><p>" +
      p.line +
      '</p><span class="go">' +
      (p.live ? "VIEW LIVE" : "VIEW CODE") +
      " →</span></div>";
    grid.appendChild(a);
  });

  var log = document.getElementById("log");
  log.innerHTML = SITE.roles
    .map(function (r) {
      return (
        '<li class="commit' +
        (r.current ? " current" : "") +
        '"><span class="node" aria-hidden="true"></span><div class="body">' +
        '<div class="line1"><span class="when">' +
        r.from +
        " → " +
        r.to +
        "</span>" +
        (r.current ? '<span class="ref">CURRENT</span>' : "") +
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

  /* ---------- header turns solid once the hero has scrolled away ---------- */
  var header = document.querySelector("header"),
    hero = document.querySelector(".hero");
  function headerState() {
    header.classList.toggle(
      "solid",
      window.scrollY > hero.offsetHeight - header.offsetHeight,
    );
  }
  window.addEventListener("scroll", headerState, { passive: true });
  headerState();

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
  /* Stepped by a 40ms timer and timed by the clock, not by repaints, so a slow or throttled browser cannot leave it stuck: each letter settles 60ms after the one before and the whole name within 600ms. It settles at once if the timer stalls for more than 250ms, and a separate timer forces the real name after 1s regardless. */
  var glyphs = "!<>-_\\/[]{}=+*^?#01",
    SCRAMBLE_MS = 600,
    SCRAMBLE_MAX_MS = 1000;
  function scramble(node) {
    var final = node.getAttribute("data-scramble"),
      start = performance.now(),
      prev = start,
      tick;
    function finish() {
      clearInterval(tick);
      clearTimeout(guard);
      node.textContent = final;
    }
    var guard = setTimeout(finish, SCRAMBLE_MAX_MS);
    function step() {
      var now = performance.now(),
        t = now - start;
      if (t >= SCRAMBLE_MS || now - prev > 250) return finish();
      prev = now;
      var out = "";
      for (var i = 0; i < final.length; i++) {
        out +=
          t > 150 + i * 60
            ? final[i]
            : glyphs[(Math.random() * glyphs.length) | 0];
      }
      node.textContent = out;
    }
    step();
    tick = setInterval(step, 40);
  }
  /* Skipped when the page opens in a background tab, so the name is already settled when the visitor switches to it */
  if (!REDUCE && !document.hidden)
    document.querySelectorAll("[data-scramble]").forEach(function (n, i) {
      setTimeout(function () {
        scramble(n);
      }, i * 180);
    });

  /* ---------- rolling tagline ---------- */
  var lines = SITE.tagline.endings;
  var roll = document.getElementById("roll");
  document.getElementById("rollPrefix").textContent = SITE.tagline.prefix;
  roll.textContent = lines[0];
  document.getElementById("rollGhost").textContent = lines.reduce(function (
    a,
    b,
  ) {
    return b.length > a.length ? b : a;
  }, "");
  if (!REDUCE && lines.length > 1) {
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
      return SITE.skills
        .map(function (g) {
          return (
            g.group.toLowerCase() + ": " + g.items.join(", ").toLowerCase()
          );
        })
        .join("\n");
    },
    experience: function () {
      return SITE.roles
        .map(function (r) {
          return (
            r.from +
            " → " +
            r.to +
            "  " +
            r.title.toLowerCase() +
            " @ " +
            r.org.toLowerCase() +
            (r.current ? ' <span class="c">(current)</span>' : "")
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
