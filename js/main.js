/* Page wiring: renders the content from js/data.js, runs the small text effects and the mini terminal, and drives the canvases from js/scenes.js. */
(function () {
  "use strict";
  var SITE = window.SITE,
    SCENES = window.SCENES;
  var REDUCE =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- render content ---------- */
  /* Skills: the folder list on the left, and on the right the repos that use whichever skill is hovered or tapped */
  var repos = SITE.projects.concat(SITE.moreRepos);
  var tree = document.getElementById("tree"),
    evidence = document.getElementById("evidence"),
    evQuery = document.getElementById("evQuery"),
    evList = document.getElementById("evList"),
    evNone = document.getElementById("evNone"),
    stackBox = evidence.parentElement;

  tree.innerHTML = SITE.stack
    .map(function (g, gi) {
      var last = gi === SITE.stack.length - 1;
      return (
        '<li class="node' +
        (last ? " last" : "") +
        '"><p class="row"><span class="br">' +
        (last ? "└── " : "├── ") +
        '</span><b class="dir">' +
        g.dir +
        '/</b></p><div class="chips">' +
        g.items
          .map(function (s) {
            return (
              '<button type="button" class="chip" data-skill="' +
              s +
              '">' +
              s +
              "</button>"
            );
          })
          .join("") +
        "</div></li>"
      );
    })
    .join("");

  evList.innerHTML = repos
    .map(function (r) {
      return (
        '<li><a href="' +
        r.url +
        '" data-uses="' +
        r.uses.join("|") +
        '"><span class="n">' +
        r.title +
        (r.note ? " <i>" + r.note + "</i>" : "") +
        '</span><span class="l">' +
        r.lang +
        '</span><span class="go">↗</span></a></li>'
      );
    })
    .join("");

  var chips = tree.querySelectorAll(".chip"),
    rows = evList.querySelectorAll("a"),
    pinned = null,
    narrow = window.matchMedia("(max-width: 860px)");

  function show(skill) {
    var hits = 0;
    rows.forEach(function (a) {
      var on =
        !skill || a.getAttribute("data-uses").split("|").indexOf(skill) > -1;
      a.classList.toggle("dim", !on);
      a.classList.toggle("hit", !!skill && on);
      if (on) hits++;
    });
    chips.forEach(function (c) {
      c.classList.toggle("on", c.getAttribute("data-skill") === skill);
    });
    stackBox.classList.toggle("picking", !!skill);
    evQuery.innerHTML = skill
      ? '<span><b>$</b> grep -l "' +
        skill.split(" / ")[0] +
        '" *</span><em>' +
        (hits || "no") +
        (hits === 1 ? " match" : " matches") +
        "</em>"
      : "<span><b>$</b> ls ~/projects</span><em>" +
        repos.length +
        " repos</em>";
    evNone.style.visibility = !skill || hits > 0 ? "hidden" : "visible";
    /* on phones the list opens right under the tapped skill's folder */
    var home =
      skill && narrow.matches
        ? tree.querySelector('[data-skill="' + skill + '"]').closest(".node")
        : null;
    if (home) home.appendChild(evidence);
    else if (evidence.parentElement !== stackBox)
      stackBox.appendChild(evidence);
  }

  chips.forEach(function (c) {
    var s = c.getAttribute("data-skill");
    c.addEventListener("mouseenter", function () {
      if (!pinned && !narrow.matches) show(s);
    });
    c.addEventListener("mouseleave", function () {
      if (!pinned && !narrow.matches) show(null);
    });
    c.addEventListener("click", function () {
      pinned = pinned === s ? null : s;
      show(pinned);
    });
  });
  /* the other way round: hovering a repo lights up the skills it uses */
  rows.forEach(function (a) {
    a.addEventListener("mouseenter", function () {
      if (pinned) return;
      var uses = a.getAttribute("data-uses").split("|");
      chips.forEach(function (c) {
        c.classList.toggle(
          "lit",
          uses.indexOf(c.getAttribute("data-skill")) > -1,
        );
      });
      stackBox.classList.add("tracing");
    });
    a.addEventListener("mouseleave", function () {
      chips.forEach(function (c) {
        c.classList.remove("lit");
      });
      stackBox.classList.remove("tracing");
    });
  });
  show(null);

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

  /* ---------- links to other sites open in a new tab ---------- */
  document.querySelectorAll('a[href^="http"]').forEach(function (a) {
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });

  /* ---------- canvases ---------- */
  var mesh = SCENES.createMesh(document.getElementById("mesh"));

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

  /* The hero network only draws while on screen */
  mesh.init();
  var last = performance.now();
  var onScreen = { mesh: true };
  if ("IntersectionObserver" in window) {
    var sio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        onScreen.mesh = e.isIntersecting;
      });
    });
    sio.observe(mesh.el);
  }
  function frame(now) {
    var dt = Math.max(0, Math.min(now - last, 60));
    last = now;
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
    mesh.draw();
    live.forEach(function (it) {
      for (var s = 0; s < 60; s++)
        it.scene(it.f.ctx, it.f.w, it.f.h, 1400, it.st);
      paint(it, 1400);
    });
  } else {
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
      return SITE.stack
        .map(function (g) {
          return g.dir + ": " + g.items.join(", ").toLowerCase();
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
