(function () {
  const C = window.SITE_CONTENT;
  if (!C) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const demoControllers = [];

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     1. Sidebar Profile & Optional Bilingual Name Switcher
  ------------------------------------------------------------------------ */
  document.title = C.profile.pageTitle || C.profile.names[0];
  const avatarEl = document.getElementById("profile-avatar");
  avatarEl.src = C.profile.avatar;
  avatarEl.alt = C.profile.names.join(" / ");

  const nameEl = document.getElementById("profile-name");
  const names = C.profile.names && C.profile.names.length ? C.profile.names : ["Your Name"];
  let nameIdx = 0;
  nameEl.textContent = names[0];

  function cycleName() {
    if (names.length < 2) return;
    nameEl.classList.add("fading");
    setTimeout(() => {
      nameIdx = (nameIdx + 1) % names.length;
      nameEl.textContent = names[nameIdx];
      nameEl.classList.remove("fading");
    }, 220);
  }
  if (names.length > 1) {
    nameEl.title = "Click to toggle language";
    let timer = setInterval(cycleName, 5000);
    nameEl.addEventListener("click", () => {
      clearInterval(timer);
      cycleName();
      timer = setInterval(cycleName, 5000);
    });
  } else {
    nameEl.style.cursor = "default";
  }

  document.getElementById("profile-role").textContent = C.profile.role;
  const affEl = document.getElementById("profile-affiliation");
  if (C.profile.affiliationUrl) {
    affEl.innerHTML = `<a href="${escapeHtml(C.profile.affiliationUrl)}" target="_blank" rel="noopener">${escapeHtml(C.profile.affiliation)}</a>`;
  } else {
    affEl.textContent = C.profile.affiliation;
  }

  // Email with click-to-copy
  const emailBtn = document.getElementById("profile-email-btn");
  document.getElementById("profile-email").textContent = C.profile.email;
  emailBtn.addEventListener("click", () => {
    if (navigator.clipboard && C.profile.email) {
      navigator.clipboard.writeText(C.profile.email).catch(() => {});
    }
    emailBtn.classList.add("copied");
    setTimeout(() => emailBtn.classList.remove("copied"), 1500);
  });

  // Social icons (skips entries with empty url)
  const socialWrap = document.getElementById("social-icons");
  socialWrap.innerHTML = (C.profile.socials || [])
    .filter((s) => s.url)
    .map((s) => {
      const external = !s.url.startsWith("mailto:") && !s.url.startsWith("#");
      return `<a href="${escapeHtml(s.url)}" ${external ? 'target="_blank" rel="noopener"' : ""} aria-label="${escapeHtml(s.label)}" title="${escapeHtml(s.label)}"><i class="${escapeHtml(s.icon)}"></i></a>`;
    })
    .join("");

  /* ------------------------------------------------------------------------
     2. About Me, Research Interests, Technical Stack & News
  ------------------------------------------------------------------------ */
  document.getElementById("about-paragraphs").innerHTML = (C.about.paragraphs || [])
    .map((p) => `<p>${p}</p>`)
    .join("");
  document.getElementById("about-mission").textContent = C.about.mission || "";

  document.getElementById("interests-list").innerHTML = (C.interests || [])
    .map((item) => `<li><strong>${escapeHtml(item.title)}:</strong> ${escapeHtml(item.detail)}</li>`)
    .join("");

  const recentNews = (C.news || []).slice(0, 4);
  const olderNews = (C.news || []).slice(4);
  const renderNews = (arr) =>
    arr
      .map(
        (n) =>
          `<li><span class="news-date">[${escapeHtml(n.date)}]</span><span>${n.html}</span></li>`
      )
      .join("");

  document.getElementById("news-recent").innerHTML = renderNews(recentNews);
  const olderWrap = document.getElementById("news-older-wrap");
  if (olderNews.length) {
    document.getElementById("news-older").innerHTML = renderNews(olderNews);
  } else {
    olderWrap.remove();
  }

  /* ------------------------------------------------------------------------
     3. Selected Works: First-Author / Co-First Animated Showcase (Jianglong Ye + TL;DR)
  ------------------------------------------------------------------------ */
  const highlights = C.selectedHighlights || [];
  const highlightsGrid = document.getElementById("highlights-grid");
  highlightsGrid.dataset.count = String(highlights.length);
  highlightsGrid.innerHTML = highlights
    .map((item, idx) => {
      const hasRealVideo = Boolean(item.video);
      const hasPoster = Boolean(item.poster);
      const isExternal = item.url && !item.url.startsWith("#");
      const mediaHtml = hasRealVideo
        ? `<video src="${escapeHtml(item.video)}" ${hasPoster ? `poster="${escapeHtml(item.poster)}"` : ""} ${reduceMotion ? "" : "autoplay"} muted loop playsinline aria-label="${escapeHtml(item.title)}"></video>`
        : hasPoster
        ? `<img src="${escapeHtml(item.poster)}" alt="${escapeHtml(item.title)}" loading="lazy" decoding="async" />`
        : `<canvas class="demo-canvas" data-demo="${escapeHtml(item.demo || "deform")}" aria-label="${escapeHtml(item.title)} animated preview"></canvas>`;

      return `
        <a class="highlight-tile in" href="${escapeHtml(item.url || "#publications")}" ${isExternal ? 'target="_blank" rel="noopener"' : ""} style="--i: ${idx + 3}">
          <div class="frame${item.posterFit === "contain" ? " fit-contain" : ""}">
            ${item.venue ? `<span class="frame-venue">${escapeHtml(item.venue)}</span>` : ""}
            ${mediaHtml}
          </div>
          <div class="highlight-meta">
            <span class="highlight-title">${escapeHtml(item.title)}</span>
          </div>
        </a>
      `;
    })
    .join("");

  highlightsGrid.querySelectorAll("canvas.demo-canvas").forEach((canvas) => {
    if (!window.EmbodiedDemos) return;
    const ctrl = window.EmbodiedDemos.createController(canvas, canvas.dataset.demo, {
      autoPlay: !reduceMotion,
    });
    demoControllers.push(ctrl);
  });

  /* ------------------------------------------------------------------------
     4. Publications: Default "All" First, "Selected" = First/Co-First + Hover Video + TL;DR
  ------------------------------------------------------------------------ */
  const listWrap = document.getElementById("pub-list");
  const pubItems = (C.publications && C.publications.items) || [];
  let activeView = (C.publications && C.publications.defaultView) || "all";

  function formatAuthors(authors) {
    return (authors || [])
      .map((a) => {
        if (a.role === "first") {
          return `<span class="first-author-highlight">${escapeHtml(a.name)}</span>`;
        }
        if (a.role === "me") {
          return `<span class="me-author">${escapeHtml(a.name)}</span>`;
        }
        if (a.url) {
          const m = String(a.name || "").match(/^(.*?)([*†§]+)$/);
          const baseName = m ? m[1] : a.name;
          const suffix = m ? m[2] : "";
          return `<a class="author-link" href="${escapeHtml(a.url)}" target="_blank" rel="noopener">${escapeHtml(baseName)}</a>${escapeHtml(suffix)}`;
        }
        return escapeHtml(a.name);
      })
      .join(", ");
  }

  function renderPubLinks(item, idx) {
    const L = item.links || {};
    const btns = [];
    if (L.project) btns.push(`<a class="pub-btn" href="${escapeHtml(L.project)}" target="_blank" rel="noopener">Project</a>`);
    if (L.paper) btns.push(`<a class="pub-btn" href="${escapeHtml(L.paper)}" target="_blank" rel="noopener">Paper</a>`);
    if (L.code) {
      btns.push(`<a class="pub-btn" href="${escapeHtml(L.code)}" target="_blank" rel="noopener">Code</a>`);
      if (L.code.includes("github.com/")) {
        btns.push(
          `<a class="pub-btn github-stars pending" href="${escapeHtml(L.code)}" target="_blank" rel="noopener" data-github-url="${escapeHtml(L.code)}" data-first-author="${item.githubFirstAuthor ? "true" : "false"}"><i class="fa-solid fa-star" aria-hidden="true"></i><span class="github-star-count"></span></a>`
        );
      }
    }
    if (L.video) btns.push(`<a class="pub-btn" href="${escapeHtml(L.video)}" target="_blank" rel="noopener">Video</a>`);
    if (L.huggingface) btns.push(`<a class="pub-btn" href="${escapeHtml(L.huggingface)}" target="_blank" rel="noopener">Hugging Face</a>`);
    if (item.bibtex) {
      btns.push(`<button type="button" class="pub-btn bibtex-toggle" data-bib="bib-${idx}" aria-expanded="false">BibTeX</button>`);
    }
    return btns.join("");
  }

  listWrap.innerHTML = pubItems
    .map((item, idx) => {
      const hasRealClip = Boolean(item.video);
      const hasPoster = Boolean(item.poster);
      const hasLink = Boolean(item.url);

      let thumbInner = "";
      if (hasPoster) {
        thumbInner = `
          <img src="${escapeHtml(item.poster)}" alt="${escapeHtml(item.title)}" loading="lazy" decoding="async" />
          ${hasRealClip ? `<video class="clip-layer" muted loop playsinline preload="none" aria-hidden="true"></video>` : ""}
        `;
      } else {
        thumbInner = `
          <canvas class="demo-still" data-demo="${escapeHtml(item.demo || "deform")}" aria-hidden="true"></canvas>
          <canvas class="demo-live clip-layer" data-demo="${escapeHtml(item.demo || "deform")}" aria-hidden="true"></canvas>
        `;
      }

      const canAnimate = hasRealClip || !hasPoster;
      const thumbTag = hasLink ? "a" : "div";
      const thumbHref = hasLink ? `href="${escapeHtml(item.url)}" target="_blank" rel="noopener"` : "";
      const titleHtml = hasLink
        ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener">${escapeHtml(item.title)}</a>`
        : escapeHtml(item.title);

      return `
        <article
          id="${escapeHtml(item.id || `pub-${idx}`)}"
          class="pub-row in"
          data-sel="${item.selected ? "true" : "false"}"
          style="--i: ${Math.min(idx, 8) + 7}"
        >
          <${thumbTag}
            class="th${item.posterFit === "contain" ? " fit-contain" : ""}"
            ${thumbHref}
            ${hasRealClip ? `data-clip="${escapeHtml(item.video)}"` : ""}
            ${!hasPoster ? `data-demo-hover="true"` : ""}
          >
            ${item.venueShort ? `<span class="th-badge">${escapeHtml(item.venueShort)}</span>` : ""}
            ${thumbInner}
            ${canAnimate ? `<span class="th-motion-dot" title="Hover to preview motion" aria-hidden="true"><i class="fa-solid fa-play"></i></span>` : ""}
          </${thumbTag}>
          <div class="pub-info">
            <div class="pub-title">${titleHtml}</div>
            <div class="pub-authors">${formatAuthors(item.authors)}</div>
            <div class="pub-venue">
              ${escapeHtml(item.venue)}
              ${item.award ? `<span class="pub-award">★ ${escapeHtml(item.award)}</span>` : ""}
            </div>
            ${
              item.tldr
                ? `<div class="pub-tldr"><span class="tldr-tag">TL;DR</span>${escapeHtml(item.tldr)}</div>`
                : ""
            }
            <div class="pub-links">${renderPubLinks(item, idx)}</div>
            ${
              item.bibtex
                ? `<div id="bib-${idx}" class="bibtex-box"><button type="button" class="bibtex-copy">Copy</button><pre>${escapeHtml(item.bibtex)}</pre></div>`
                : ""
            }
          </div>
        </article>
      `;
    })
    .join("");

  document.getElementById("pub-legend").textContent = C.publications.legend || "";

  // Render static still frames + prepare hover-animated canvases for placeholder rows
  const hoverDemoMap = new WeakMap();
  listWrap.querySelectorAll(".th[data-demo-hover]").forEach((th) => {
    const stillCanvas = th.querySelector(".demo-still");
    const liveCanvas = th.querySelector(".demo-live");
    if (!window.EmbodiedDemos || !stillCanvas || !liveCanvas) return;

    const kind = stillCanvas.dataset.demo;
    const stillCtrl = {
      redraw: () => window.EmbodiedDemos.renderStill(stillCanvas, kind, 1.15),
    };
    requestAnimationFrame(() => stillCtrl.redraw());
    demoControllers.push(stillCtrl);

    const liveCtrl = window.EmbodiedDemos.createController(liveCanvas, kind, { autoPlay: false });
    demoControllers.push(liveCtrl);
    hoverDemoMap.set(th, liveCtrl);
  });

  // Jianglong Ye's hover-to-play lazy clip engine
  function playThumb(th) {
    th.dataset.want = "1";
    const video = th.querySelector("video.clip-layer");
    if (video && th.dataset.clip) {
      if (!video.src) video.src = th.dataset.clip;
      video.play().then(
        () => {
          if (th.dataset.want) th.classList.add("on");
        },
        () => {}
      );
      return;
    }
    const demoCtrl = hoverDemoMap.get(th);
    if (demoCtrl) {
      demoCtrl.start();
      th.classList.add("on");
    }
  }

  function stopThumb(th) {
    delete th.dataset.want;
    th.classList.remove("on");
    setTimeout(() => {
      if (th.dataset.want) return;
      const video = th.querySelector("video.clip-layer");
      if (video) video.pause();
      const demoCtrl = hoverDemoMap.get(th);
      if (demoCtrl) demoCtrl.stop();
    }, 380);
  }

  const interactiveThumbs = listWrap.querySelectorAll(".th[data-clip], .th[data-demo-hover]");
  if (!reduceMotion) {
    if (window.matchMedia("(hover: hover)").matches) {
      interactiveThumbs.forEach((th) => {
        const row = th.closest(".pub-row");
        row.addEventListener("mouseenter", () => playThumb(th));
        row.addEventListener("mouseleave", () => stopThumb(th));
      });
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => (e.isIntersecting ? playThumb(e.target) : stopThumb(e.target)));
        },
        { rootMargin: "80px" }
      );
      interactiveThumbs.forEach((th) => io.observe(th));
    }
  }

  const viewButtons = document.querySelectorAll(".view-toggle .tg");

  function applyPublicationFilter(animate) {
    const rows = [...listWrap.querySelectorAll(".pub-row")];
    const visible = [];
    rows.forEach((row) => {
      const show = activeView === "all" || row.dataset.sel === "true";
      row.classList.toggle("hidden-row", !show);
      if (show) visible.push(row);
    });

    viewButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === activeView)));

    requestAnimationFrame(() => {
      demoControllers.forEach((c) => c.redraw && c.redraw());
    });

    if (animate && !reduceMotion) {
      visible.forEach((row, i) => {
        row.animate(
          [
            { opacity: 0, transform: "translateY(7px)" },
            { opacity: 1, transform: "none" },
          ],
          {
            duration: 420,
            delay: Math.min(i, 12) * 25,
            easing: "cubic-bezier(.2,.7,.2,1)",
            fill: "backwards",
          }
        );
      });
    }
  }

  // Default to "all" (All first, Selected = first-author / co-first)
  applyPublicationFilter(false);

  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.view;
      if (next === activeView) return;
      activeView = next;
      applyPublicationFilter(true);
    });
  });

  // Clicking a Selected Works card scrolls smoothly to that paper and briefly highlights it
  highlightsGrid.querySelectorAll("a.highlight-tile").forEach((tile) => {
    const href = tile.getAttribute("href") || "";
    if (href.startsWith("#pub-")) {
      tile.addEventListener("click", () => {
        const target = document.querySelector(href);
        if (!target) return;
        if (target.classList.contains("hidden-row")) {
          activeView = "all";
          applyPublicationFilter(false);
        }
        target.classList.add("just-targeted");
        setTimeout(() => target.classList.remove("just-targeted"), 1400);
      });
    }
  });

  // BibTeX expand & copy
  listWrap.addEventListener("click", (e) => {
    const toggle = e.target.closest(".bibtex-toggle");
    if (toggle) {
      const box = document.getElementById(toggle.dataset.bib);
      if (!box) return;
      const open = box.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      return;
    }

    const copyBtn = e.target.closest(".bibtex-copy");
    if (copyBtn) {
      const pre = copyBtn.parentElement.querySelector("pre");
      if (pre && navigator.clipboard) {
        navigator.clipboard.writeText(pre.textContent).catch(() => {});
      }
      copyBtn.textContent = "Copied!";
      setTimeout(() => (copyBtn.textContent = "Copy"), 1500);
    }
  });

  /* ------------------------------------------------------------------------
     5. Automatic GitHub Stars Counter (activates once real GitHub URLs are added)
  ------------------------------------------------------------------------ */
  function parseGitHubRepo(url) {
    try {
      const u = new URL(url);
      if (u.hostname !== "github.com") return null;
      const parts = u.pathname.split("/").filter(Boolean);
      return parts.length >= 2 ? `${parts[0]}/${parts[1]}` : null;
    } catch {
      return null;
    }
  }

  function formatStars(n) {
    return n >= 1000 ? `${(Math.round(n / 100) / 10).toString().replace(/\.0$/, "")}k` : String(n);
  }

  const repoMap = {};
  document.querySelectorAll(".github-stars").forEach((el) => {
    const repo = parseGitHubRepo(el.dataset.githubUrl);
    if (!repo) {
      el.remove();
      return;
    }
    if (!repoMap[repo]) repoMap[repo] = { items: [], firstAuthor: false };
    repoMap[repo].items.push(el);
    repoMap[repo].firstAuthor = repoMap[repo].firstAuthor || el.dataset.firstAuthor === "true";
  });

  const repoKeys = Object.keys(repoMap);
  if (repoKeys.length) {
    Promise.all(
      repoKeys.map((repo) =>
        fetch(`https://api.github.com/repos/${repo}`)
          .then((r) => (r.ok ? r.json() : Promise.reject()))
          .then((data) => {
            const count = Number(data.stargazers_count);
            if (!Number.isFinite(count)) throw new Error();
            repoMap[repo].items.forEach((el) => {
              el.querySelector(".github-star-count").textContent = formatStars(count);
              el.classList.remove("pending");
            });
            return { count, firstAuthor: repoMap[repo].firstAuthor };
          })
          .catch(() => {
            repoMap[repo].items.forEach((el) => el.remove());
            return null;
          })
      )
    ).then((results) => {
      const firsts = results.filter((r) => r && r.firstAuthor);
      if (!firsts.length) return;
      const total = firsts.reduce((s, r) => s + r.count, 0);
      document.getElementById("github-star-total").textContent = total.toLocaleString();
      document.getElementById("github-repo-count").textContent = String(firsts.length);
      document.getElementById("github-summary").classList.remove("pending");
    });
  }

  /* ------------------------------------------------------------------------
     6. Hardware Projects, Honors & Footer
  ------------------------------------------------------------------------ */
  const projectsList = document.getElementById("projects-list");
  if (projectsList) {
    projectsList.innerHTML = (C.projects || [])
      .map(
        (p) => `
          <div class="project-card">
            <div class="project-head">
              <div class="project-title">${escapeHtml(p.title)}</div>
              <div class="project-year">${escapeHtml(p.year)}</div>
            </div>
            ${p.tldr ? `<p class="project-tldr"><span class="tldr-tag">TL;DR</span>${escapeHtml(p.tldr)}</p>` : ""}
            <ul class="project-bullets">
              ${(p.bullets || []).map((b) => `<li>${b}</li>`).join("")}
            </ul>
          </div>
        `
      )
      .join("");
  }

  document.getElementById("awards-list").innerHTML = (C.awards || [])
    .map(
      (a) =>
        `<li><span class="award-year">${escapeHtml(a.year)}</span><span><strong>${escapeHtml(a.title)}</strong>${a.detail ? ` <span class="award-detail">— ${escapeHtml(a.detail)}</span>` : ""}</span></li>`
    )
    .join("");

  /* ------------------------------------------------------------------------
     7. Sidebar Scroll-Spy Active Navigation
  ------------------------------------------------------------------------ */
  const navLinks = [...document.querySelectorAll(".sidebar-nav .nav-link")];
  const sections = navLinks
    .map((a) => document.getElementById(a.dataset.section))
    .filter(Boolean);

  if (sections.length) {
    const updateActiveNav = () => {
      let currentId = sections[0].id;
      if (window.scrollY > 80) {
        const atBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
        if (atBottom) {
          currentId = sections[sections.length - 1].id;
        } else {
          for (const sec of sections) {
            if (sec.getBoundingClientRect().top <= 140) currentId = sec.id;
          }
        }
      }
      navLinks.forEach((a) => a.classList.toggle("active", a.dataset.section === currentId));
    };

    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          updateActiveNav();
          ticking = false;
        });
      },
      { passive: true }
    );
    updateActiveNav();
  }

  /* ------------------------------------------------------------------------
     8. Theme Toggle (Light <-> Dark + ViewTransition)
  ------------------------------------------------------------------------ */
  const ICONS = {
    light:
      "M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8Z M12 2v2 M12 20v2 M4.93 4.93l1.41 1.41 M17.66 17.66l1.41 1.41 M2 12h2 M20 12h2 M4.93 19.07l1.41-1.41 M17.66 6.34l1.41-1.41",
    dark: "M20.5 14.1A8.5 8.5 0 1 1 9.9 3.5a6.6 6.6 0 0 0 10.6 10.6Z",
  };
  const LABELS = { light: "Light", dark: "Dark" };

  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");
  let mode = root.classList.contains("dark") ? "dark" : "light";
  root.classList.remove("light", "dark");
  root.classList.add(mode);

  function syncThemeUI() {
    const next = mode === "dark" ? "light" : "dark";
    themeBtn.querySelector("path").setAttribute("d", ICONS[mode]);
    themeLabel.textContent = LABELS[mode];
    const title = `Switch to ${LABELS[next]} mode`;
    themeBtn.title = title;
    themeBtn.setAttribute("aria-label", title);
    demoControllers.forEach((c) => c.redraw && c.redraw());
  }
  syncThemeUI();

  themeBtn.addEventListener("click", () => {
    const apply = () => {
      mode = mode === "dark" ? "light" : "dark";
      root.classList.remove("light", "dark");
      root.classList.add(mode);
      try {
        localStorage.setItem("theme", mode);
      } catch {}
      syncThemeUI();
      if (!reduceMotion) {
        themeBtn
          .querySelector("svg")
          .animate(
            [
              { opacity: 0, transform: "rotate(-40deg) scale(0.8)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 420, easing: "cubic-bezier(.2,.7,.2,1)" }
          );
      }
    };
    if (document.startViewTransition && !reduceMotion) {
      document.startViewTransition(apply);
    } else {
      apply();
    }
  });

  window.addEventListener("resize", () => demoControllers.forEach((c) => c.redraw && c.redraw()));
})();
