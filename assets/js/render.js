(function () {
  function depthPrefix() {
    return document.body.dataset.depth === "1" ? "../" : "";
  }

  function linkTo(path) {
    return depthPrefix() + path;
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function renderNav() {
    const nav = document.getElementById("site-nav");
    if (!nav) {
      return;
    }

    nav.innerHTML = `
      <div class="topbar">
        <div class="topbar-inner">
          <div class="topbar-main">
            <a class="brand" href="${linkTo("index.html")}">
              <span class="brand-mark">AI</span>
              <span class="brand-copy">
                <span class="brand-label">Zero Cost Build Path</span>
                <span class="brand-title">Freelance AI Web Roadmap</span>
              </span>
            </a>
            <nav class="topnav" aria-label="Primary">
              <a class="nav-link" data-nav-page="home" href="${linkTo("index.html")}">Home</a>
              <a class="nav-link" data-nav-page="roadmap" href="${linkTo("roadmap/index.html")}">Roadmap</a>
              <a class="nav-link" data-nav-page="resources" href="${linkTo("resources/index.html")}">Resources</a>
              <a class="nav-link" data-nav-page="projects" href="${linkTo("projects/index.html")}">Projects</a>
              <a class="nav-link" data-nav-page="freelance" href="${linkTo("freelance/index.html")}">Launch</a>
              <a class="nav-link" data-nav-page="tools" href="${linkTo("tools/index.html")}">Tools</a>
              <a class="nav-link" data-nav-page="today" href="${linkTo("today.html")}">Today</a>
            </nav>
          </div>
          <div class="scroll-progress"><div class="scroll-progress-fill" data-scroll-progress></div></div>
        </div>
      </div>
    `;
  }

  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer || !window.roadmapData) {
      return;
    }

    const metrics = window.ProgressStore.getCompletionMetrics(window.roadmapData);

    footer.innerHTML = `
      <div class="footer">
        <div class="container">
          <div class="footer-card">
            <div class="footer-grid">
              <div>
                <div class="section-label">// Honest Footer</div>
                <h3 class="card-title">Built for momentum, not fake promises</h3>
                <p class="section-desc">
                  This site is deliberately strict about what is free, what is optional, and what still requires outreach.
                  Follow the roadmap closely and you should finish with a deployable portfolio, clear service packages,
                  and a client-facing launch system.
                </p>
              </div>
              <div>
                <div class="chip-row">
                  <span class="chip chip-green">112 calendar days</span>
                  <span class="chip chip-indigo">${metrics.percent}% checklist completion</span>
                </div>
                <div class="stat-rule"></div>
                <p class="small subtle">
                  Current assumptions are pinned to March 28, 2026. Hosting, marketplace, and AI pricing notes are labeled
                  when they are free, limited, or trial-only.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderGlobalSummary(containerId) {
    const node = document.getElementById(containerId);
    if (!node || !window.roadmapData) {
      return;
    }

    const metrics = window.ProgressStore.getCompletionMetrics(window.roadmapData);
    node.innerHTML = `
      <div class="metric-panel">
        <div class="chip-row">
          <span class="chip chip-green">Live progress</span>
          <span class="chip">${metrics.done}/${metrics.total} checkpoints</span>
        </div>
        <div class="phase-progress">
          <div class="meter"><span style="width:${metrics.percent}%"></span></div>
        </div>
        <p class="small subtle">Your saved checklist state is stored in this browser with localStorage.</p>
      </div>
    `;
  }

  function flattenRoadmapDays(roadmapData) {
    const flatDays = [];
    if (!roadmapData || !roadmapData.phases) {
      return flatDays;
    }

    roadmapData.phases.forEach((phase) => {
      phase.weeks.forEach((week) => {
        week.days.forEach((day) => {
          flatDays.push({ phase, week, day });
        });
      });
    });

    return flatDays;
  }

  function getChecklistStatsForDay(phaseIndex, weekNumber, day) {
    const total = (day.checkpoints || []).length;
    let done = 0;

    (day.checkpoints || []).forEach((checkpoint, index) => {
      const key = `phase-${phaseIndex + 1}-week-${weekNumber}-day-${day.number}-check-${index + 1}`;
      if (window.ProgressStore && window.ProgressStore.isChecked(key)) {
        done += 1;
      }
    });

    return {
      total,
      done,
      percent: total === 0 ? 0 : Math.round((done / total) * 100),
    };
  }

  function checklistHtml(phaseIndex, weekNumber, day) {
    return (day.checkpoints || [])
      .map((checkpoint, index) => {
        const key = `phase-${phaseIndex + 1}-week-${weekNumber}-day-${day.number}-check-${index + 1}`;
        return `
          <label class="check-item">
            <input type="checkbox" data-check-key="${key}">
            <span>${escapeHtml(checkpoint)}</span>
          </label>
        `;
      })
      .join("");
  }

  function blocksHtml(blocks) {
    return (blocks || [])
      .map(
        (block) => `
          <div class="study-block">
            <h5>${escapeHtml(block.label)} <span class="muted tiny">${escapeHtml(block.duration || "")}</span></h5>
            <ul>
              ${block.tasks.map((task) => `<li>${escapeHtml(task)}</li>`).join("")}
            </ul>
          </div>
        `
      )
      .join("");
  }

  function dayHtml(phaseIndex, week, day) {
    return `
      <article class="day-card" id="day-${day.number}">
        <div class="day-top">
          <div>
            <div class="chip-row">
              <span class="week-badge">Day ${day.number}</span>
              <span class="chip">${escapeHtml(day.weekday)}</span>
              <span class="chip chip-indigo">${escapeHtml(day.focusLane)}</span>
            </div>
            <h4 class="day-title">${escapeHtml(day.title)}</h4>
          </div>
          <div class="day-time">${escapeHtml(day.time)}</div>
        </div>
        <p class="day-summary">${escapeHtml(day.summary)}</p>
        <div class="block-grid">
          ${blocksHtml(day.blocks)}
        </div>
        <div class="deliverable-box">
          <span class="tiny-label">Ship Today</span>
          ${escapeHtml(day.deliverable)}
        </div>
        <div class="checklist-wrap">
          <span class="tiny-label">Must Finish Before You Sleep</span>
          <div class="checklist-shell">
            ${checklistHtml(phaseIndex, week.number, day)}
          </div>
        </div>
      </article>
    `;
  }

  function weekAccordionHtml(phaseIndex, week) {
    return `
      <section class="accordion">
        <button class="accordion-head" data-accordion-toggle>
          <div>
            <div class="chip-row">
              <span class="week-badge">Week ${week.number}</span>
              <span class="chip chip-green">${escapeHtml(week.primaryLane)}</span>
              <span class="chip">${escapeHtml(week.courseMap)}</span>
            </div>
            <div class="accordion-title">${escapeHtml(week.title)}</div>
            <div class="accordion-desc">${escapeHtml(week.summary)}</div>
            <div class="accordion-meta">
              ${week.outcomes.map((outcome) => `<span class="chip">${escapeHtml(outcome)}</span>`).join("")}
            </div>
          </div>
          <span class="accordion-icon">▼</span>
        </button>
        <div class="accordion-body">
          <div class="success-box">
            <span class="tiny-label">Week Mission</span>
            ${escapeHtml(week.mission)}
          </div>
          ${week.days.map((day) => dayHtml(phaseIndex, week, day)).join("")}
        </div>
      </section>
    `;
  }

  function renderHome() {
    const node = document.getElementById("page-content");
    if (!node || !window.roadmapData || !window.toolsData || !window.projectsData || !window.freelanceData) {
      return;
    }

    const metrics = window.ProgressStore.getCompletionMetrics(window.roadmapData);
    const currentInfo = window.ProgressStore.getCurrentDayInfo(window.roadmapData);
    const battleColors = ["#64ffda", "#9eb0ff", "#ffd764", "#ff8fc8"];
    const roleCards = [
      {
        title: "Python Mega Course intent",
        role: "Foundation",
        when: "Months 1-2",
        accent: "#64ffda",
        body: "Mapped to The Odin Project, the Helsinki Python MOOC, Python docs, Flask, FastAPI, and small automation practice until the core syntax stops feeling mysterious.",
      },
      {
        title: "AI Coder intent",
        role: "Speed multiplier",
        when: "Month 2 onward",
        accent: "#9eb0ff",
        body: "Mapped to a disciplined workflow: VS Code first, then Copilot Free and Codex only after you can already ship small features without AI carrying the entire build.",
      },
      {
        title: "Agentic Track intent",
        role: "Core AI layer",
        when: "Months 3-4",
        accent: "#ffd764",
        body: "Mapped to LangGraph as the free-first center of gravity, with OpenAI Agents SDK, CrewAI, and AutoGen treated as comparison or later professional layers.",
      },
      {
        title: "Production Track intent",
        role: "Delivery realism",
        when: "Months 3-4",
        accent: "#ff8fc8",
        body: "Mapped to Vercel, Render, Netlify, GitHub Pages, and Hugging Face Spaces so deployment and packaging habits arrive without cloud-sprawl theatrics.",
      },
      {
        title: "n8n Builder intent",
        role: "Fast money lane",
        when: "Starts in Phase 1",
        accent: "#7df9c2",
        body: "Mapped directly to n8n docs, practical workflow offers, and small-business automation outcomes that are easier to sell than generic web development promises.",
      },
    ]
      .map(
        (item) => `
          <article class="role-card" style="--role-accent:${escapeHtml(item.accent)};">
            <div class="chip-row">
              <span class="chip chip-green">${escapeHtml(item.role)}</span>
              <span class="chip">${escapeHtml(item.when)}</span>
            </div>
            <h3>${escapeHtml(item.title)}</h3>
            <p class="subtle">${escapeHtml(item.body)}</p>
          </article>
        `
      )
      .join("");
    const battleCards = (window.freelanceData.battlePlan || [])
      .map(
        (item, index) => `
          <article class="battle-card" style="--battle-accent:${battleColors[index % battleColors.length]};">
            <div class="battle-month">${escapeHtml(item.month)}</div>
            <div class="battle-focus">${escapeHtml(item.focus)}</div>
            <div class="battle-meta">
              <div>
                <span class="tiny-label">Milestone</span>
                <p>${escapeHtml(item.milestone)}</p>
              </div>
              <div>
                <span class="tiny-label">Target state</span>
                <p>${escapeHtml(item.target)}</p>
              </div>
              <div>
                <span class="tiny-label">Income posture</span>
                <p>${escapeHtml(item.earnings)}</p>
              </div>
            </div>
          </article>
        `
      )
      .join("");
    const promptCards = window.toolsData.prompts
      .slice(0, 3)
      .map(
        (prompt, index) => `
          <article class="panel prompt-card">
            <button class="copy-btn" data-copy-target="prompt-${index + 1}">Copy</button>
            <div class="chip-row">
              <span class="chip chip-green">Prompt ${index + 1}</span>
              <span class="chip">${escapeHtml(prompt.bestFor)}</span>
            </div>
            <h3>${escapeHtml(prompt.title)}</h3>
            <p class="subtle">${escapeHtml(prompt.summary)}</p>
            <pre id="prompt-${index + 1}">${escapeHtml(prompt.prompt)}</pre>
          </article>
        `
      )
      .join("");
    const lanes = window.projectsData.lanes
      .map(
        (lane) => `
          <div class="panel">
            <div class="chip-row">
              <span class="chip chip-green">${escapeHtml(lane.label)}</span>
              <span class="chip">${escapeHtml(lane.pricing)}</span>
            </div>
            <h3>${escapeHtml(lane.name)}</h3>
            <p class="subtle">${escapeHtml(lane.description)}</p>
            <ul class="bullet-list">
              ${lane.examples.map((example) => `<li>${escapeHtml(example)}</li>`).join("")}
            </ul>
          </div>
        `
      )
      .join("");
    const showcaseCards = (window.projectsData.showcase || [])
      .map(
        (project, index) => `
          <article class="showcase-card" style="--showcase-accent:${battleColors[index % battleColors.length]};">
            <div class="chip-row">
              <span class="chip chip-green">${escapeHtml(project.lane)}</span>
              <span class="chip">${escapeHtml(project.deploy)}</span>
            </div>
            <h3>${escapeHtml(project.title)}</h3>
            <p class="subtle">${escapeHtml(project.pitch)}</p>
            <div class="note-box">
              <span class="tiny-label">Why it stops clients</span>
              ${escapeHtml(project.whyItStopsClients)}
            </div>
            <div class="accordion-meta">
              ${(project.stack || []).map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join("")}
            </div>
          </article>
        `
      )
      .join("");
    const jobStageCards = (window.freelanceData.jobStages || [])
      .map(
        (stage, index) => `
          <article class="phase-panel stage-card" style="--stage-accent:${battleColors[index % battleColors.length]};">
            <div class="chip-row">
              <span class="chip chip-green">${escapeHtml(stage.label)}</span>
              <span class="chip chip-amber">${escapeHtml(stage.rates)}</span>
            </div>
            <h3>${escapeHtml(stage.readiness)}</h3>
            <div class="accordion-meta">
              ${(stage.skills || []).map((skill) => `<span class="chip">${escapeHtml(skill)}</span>`).join("")}
            </div>
            <div class="success-box">
              <span class="tiny-label">Offers you can start pitching</span>
              <ul class="bullet-list">
                ${(stage.offers || []).map((offer) => `<li>${escapeHtml(offer)}</li>`).join("")}
              </ul>
            </div>
            <p class="tiny muted">${escapeHtml(stage.note)}</p>
          </article>
        `
      )
      .join("");

    const phaseRows = window.roadmapData.phases
      .map(
        (phase) => `
          <div class="timeline-item">
            <strong>${escapeHtml(phase.label)}: ${escapeHtml(phase.title)}</strong>
            <div class="subtle">${escapeHtml(phase.summary)}</div>
            <div class="accordion-meta">
              ${phase.weeks.map((week) => `<span class="chip">W${week.number} ${escapeHtml(week.shortTitle)}</span>`).join("")}
            </div>
          </div>
        `
      )
      .join("");

    node.innerHTML = `
      <section class="hero">
        <div class="container">
          <div class="hero-poster" data-tilt-poster>
            <div class="hero-content">
              <div class="eyebrow">Absolute beginner to freelance-ready, no paid courses required</div>
              <div class="hero-grid">
                <div class="hero-copy">
                  <h1>Zero to <span>Freelance AI Web Builder</span> in 4 focused months</h1>
                  <p>
                    A free-only path that teaches the boring essentials first, then the client-facing money skills:
                    static sites, JavaScript, Python, Flask, FastAPI, SQLite, n8n, local AI with Ollama, Gemini-powered features,
                    LangGraph, and a careful introduction to the OpenAI Agents SDK.
                  </p>
                  <div class="hero-cta-row">
                    <a class="btn btn-primary" href="${linkTo("roadmap/index.html")}">Open the 16-week roadmap</a>
                    <a class="btn btn-secondary" href="${linkTo("today.html")}">Tell me what to do today</a>
                  </div>
                  <div class="hero-signal-row">
                    <span class="signal-pill">Full-time intensity, zero-cost core path</span>
                    <span class="signal-pill">Boring foundations before shiny agents</span>
                    <span class="signal-pill">Built for proof, packaging, and launch</span>
                  </div>
                  <div class="hero-command-strip">
                    <div class="command-card">
                      <span class="tiny-label">Rule 01</span>
                      <strong>Ship before you optimize</strong>
                      <p>Every week ends with something visible, deployed, recorded, or documented.</p>
                    </div>
                    <div class="command-card">
                      <span class="tiny-label">Rule 02</span>
                      <strong>Use AI as an amplifier</strong>
                      <p>Models help you move faster only after the underlying feature already makes sense to you.</p>
                    </div>
                    <div class="command-card">
                      <span class="tiny-label">Rule 03</span>
                      <strong>Package outcomes, not stacks</strong>
                      <p>Clients buy intake systems, reporting workflows, and research dashboards more easily than tool names.</p>
                    </div>
                  </div>
                </div>
                <aside class="hero-aside">
                  <div class="metric-panel">
                    <div class="metric-stack">
                      <div class="metric-item">
                        <span class="metric-value">112</span>
                        <span class="metric-label">Calendar days</span>
                      </div>
                      <div class="metric-item">
                        <span class="metric-value">15</span>
                        <span class="metric-label">Portfolio builds</span>
                      </div>
                      <div class="metric-item">
                        <span class="metric-value">$0</span>
                        <span class="metric-label">Required course spend</span>
                      </div>
                      <div class="metric-item">
                        <span class="metric-value">${metrics.percent}%</span>
                        <span class="metric-label">Checklist completion</span>
                      </div>
                    </div>
                  </div>
                  <div class="metric-panel">
                    <div class="tiny-label">Start-date tracker</div>
                    <label class="subtle small" for="start-date-home">Pick the day you begin this roadmap</label>
                    <input class="date-control" id="start-date-home" data-start-date-input type="date">
                    <div class="stat-rule"></div>
                    ${
                      currentInfo && currentInfo.started
                        ? `<p class="small subtle">Today maps to <span class="accent">Day ${currentInfo.index}</span>. ${
                            currentInfo.current
                              ? `Current focus: ${escapeHtml(currentInfo.current.day.title)}`
                              : "Your current day will appear here after you save a start date."
                          }</p>`
                        : `<p class="small subtle">Once you save a start date, the site will show your live day, week, and next deliverable.</p>`
                    }
                      <button class="btn btn-secondary tiny" data-start-date-reset type="button">Clear start date</button>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-label">// Reality Check</span>
            <h2 class="section-title">What this roadmap <span>does and does not promise</span></h2>
            <p class="section-desc">
              It is built to maximize speed without pretending the market owes you instant work. If you follow it, you should finish
              with a visible portfolio, clear offers, better filters for good clients, and enough proof to start landing small jobs.
            </p>
          </div>
          <div class="poster-strip">
            <div class="panel">
              <h3>Yes: portfolio readiness</h3>
              <p class="subtle">You will ship public work every month and package it in a way clients can actually understand.</p>
            </div>
            <div class="panel">
              <h3>Yes: niche positioning</h3>
              <p class="subtle">The plan prioritizes AI-enhanced tools, n8n workflows, and lightweight research automation over crowded generic web dev.</p>
            </div>
            <div class="panel">
              <h3>No: fake guarantees</h3>
              <p class="subtle">No honest roadmap can promise instant inbound clients with zero outreach. This one teaches launch systems and realistic acquisition.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-label">// Battle Board</span>
            <h2 class="section-title">The four-month sequence in <span>client-facing language</span></h2>
            <p class="section-desc">
              This is the higher-level story pulled into one board: foundations first, differentiation next, then packaging and launch.
            </p>
          </div>
          <div class="battle-grid">${battleCards}</div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-label">// Money Lanes</span>
            <h2 class="section-title">Three lanes the site is optimized <span>to monetize first</span></h2>
          </div>
          <div class="grid-3">${lanes}</div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-label">// Flagship Builds</span>
            <h2 class="section-title">Portfolio pieces designed to make <span>clients stop scrolling</span></h2>
            <p class="section-desc">
              These are the stronger, more theatrical examples inspired by your uploaded roadmap file. They are here to guide how the proof should feel, not to replace the free-only core sequence.
            </p>
          </div>
          <div class="showcase-grid">${showcaseCards}</div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-label">// Job Ladder</span>
            <h2 class="section-title">What you can start selling <span>as your proof improves</span></h2>
            <p class="section-desc">
              These ranges are a positioning ladder, not a promise. They are there to help you graduate from tiny gigs into stronger offers without pretending you are enterprise-ready on day ten.
            </p>
          </div>
          <div class="grid-2">${jobStageCards}</div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-label">// Universal Prompts</span>
            <h2 class="section-title">Use these three prompts <span>every single study day</span></h2>
          </div>
          <div class="grid-3">${promptCards}</div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-label">// Paid Course Mapping</span>
            <h2 class="section-title">How your original 5-course stack maps onto <span>the free-only build path</span></h2>
            <p class="section-desc">
              The site keeps your original course intent visible, but replaces paid dependencies with stable free resources and a leaner execution order.
            </p>
          </div>
          <div class="role-grid">${roleCards}</div>
        </div>
      </section>

      <section class="section">
        <div class="container split-layout">
          <div>
            <div class="section-header">
              <span class="section-label">// Timeline</span>
              <h2 class="section-title">Your 16-week build path <span>at a glance</span></h2>
              <p class="section-desc">
                The roadmap starts with web and Python foundations, then transitions into APIs, automation, AI integrations,
                agent frameworks, portfolio packaging, and freelance launch.
              </p>
            </div>
            <div class="panel">
              <div class="timeline-list">${phaseRows}</div>
            </div>
          </div>
          <div>
            <div id="global-summary-home"></div>
            <div class="panel" style="margin-top:16px;">
              <h3>What changes because it is free-only</h3>
              <ul class="bullet-list">
                <li>Your 5 paid courses are treated as topic maps, not required purchases.</li>
                <li>Gemini API and Ollama are the default AI build options in the core track.</li>
                <li>OpenAI Agents SDK is taught as a later optional professional layer because the API is paid.</li>
                <li>Railway is labeled trial-only, not a permanent zero-cost host.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    `;

    renderGlobalSummary("global-summary-home");
    window.dispatchEvent(new CustomEvent("roadmap:rendered"));
  }

  function renderRoadmapOverview() {
    const node = document.getElementById("page-content");
    if (!node || !window.roadmapData || !window.freelanceData) {
      return;
    }

    const phaseCards = window.roadmapData.phases
      .map((phase) => {
        const metrics = window.ProgressStore.getPhaseMetrics(window.roadmapData, phase.id);
        return `
          <article class="phase-panel">
            <div class="chip-row">
              <span class="chip chip-green">${escapeHtml(phase.label)}</span>
              <span class="chip">${escapeHtml(phase.weeks[0].number)}-${escapeHtml(phase.weeks[phase.weeks.length - 1].number)} weeks</span>
            </div>
            <h3>${escapeHtml(phase.title)}</h3>
            <p class="subtle">${escapeHtml(phase.summary)}</p>
            <div class="phase-progress">
              <div class="meter"><span style="width:${metrics.percent}%"></span></div>
            </div>
            <p class="tiny muted">${metrics.done}/${metrics.total} checkpoints completed in this phase.</p>
            <div class="accordion-meta">
              ${phase.weeks.map((week) => `<span class="chip">W${week.number} ${escapeHtml(week.shortTitle)}</span>`).join("")}
            </div>
            <div class="hero-cta-row">
              <a class="btn btn-secondary" href="${linkTo(`roadmap/${phase.id}.html`)}">Open ${escapeHtml(phase.label)}</a>
            </div>
          </article>
        `;
      })
      .join("");

    const ganttRows = window.projectsData.laneSchedule
      .map(
        (lane) => `
          <div class="gantt-row">
            <div class="gantt-label">${escapeHtml(lane.label)}</div>
            <div class="gantt-track">
              ${Array.from({ length: 16 }, (_, index) => {
                const week = index + 1;
                const active = lane.weeks.includes(week);
                return `<div class="gantt-cell ${active ? `active-${lane.kind}` : ""}">W${week}</div>`;
              }).join("")}
            </div>
          </div>
        `
      )
      .join("");
    const battleCards = (window.freelanceData.battlePlan || [])
      .map(
        (item, index) => `
          <article class="battle-card" style="--battle-accent:${["#64ffda", "#9eb0ff", "#ffd764", "#ff8fc8"][index % 4]};">
            <div class="battle-month">${escapeHtml(item.month)}</div>
            <div class="battle-focus">${escapeHtml(item.focus)}</div>
            <div class="battle-meta">
              <div>
                <span class="tiny-label">Milestone</span>
                <p>${escapeHtml(item.milestone)}</p>
              </div>
              <div>
                <span class="tiny-label">Target state</span>
                <p>${escapeHtml(item.target)}</p>
              </div>
            </div>
          </article>
        `
      )
      .join("");

    node.innerHTML = `
      <section class="hero">
        <div class="container">
          <div class="hero-poster" data-tilt-poster>
            <div class="hero-content">
              <div class="eyebrow">Master map</div>
              <div class="breadcrumbs">
                <a href="${linkTo("index.html")}">Home</a>
                <span>/</span>
                <span>Roadmap</span>
              </div>
              <div class="hero-grid">
                <div class="hero-copy">
                  <h1>Sixteen weeks, <span>one honest build order</span></h1>
                  <p>
                    This is the compressed version of the full roadmap. Open each phase for the day-by-day schedule,
                    then use the Today page to keep yourself on the current task instead of doom-scrolling the entire plan.
                  </p>
                </div>
                <div id="global-summary-roadmap"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-label">// Month snapshots</span>
            <h2 class="section-title">How the intensity changes across the four months <span>without losing the plot</span></h2>
          </div>
          <div class="battle-grid">${battleCards}</div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-label">// Gantt View</span>
            <h2 class="section-title">Where each skill lane gets heavy <span>inside the 4 months</span></h2>
          </div>
          <div class="panel">
            <div class="gantt-grid">${ganttRows}</div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-label">// Phase Navigation</span>
            <h2 class="section-title">Open the phase you are working <span>right now</span></h2>
          </div>
          <div class="roadmap-glance">${phaseCards}</div>
        </div>
      </section>
    `;

    renderGlobalSummary("global-summary-roadmap");
    window.dispatchEvent(new CustomEvent("roadmap:rendered"));
  }

  function renderPhasePage() {
    const node = document.getElementById("page-content");
    if (!node || !window.roadmapData) {
      return;
    }

    const phaseId = document.body.dataset.phase;
    const phase = window.roadmapData.phases.find((item) => item.id === phaseId);
    if (!phase) {
      node.innerHTML = `<section class="section"><div class="container"><div class="empty-state">Phase data not found.</div></div></section>`;
      return;
    }

    const phaseIndex = window.roadmapData.phases.findIndex((item) => item.id === phaseId);
    const metrics = window.ProgressStore.getPhaseMetrics(window.roadmapData, phaseId);

    node.innerHTML = `
      <section class="hero">
        <div class="container">
          <div class="hero-poster" data-tilt-poster>
            <div class="hero-content">
              <div class="eyebrow">${escapeHtml(phase.label)} // ${escapeHtml(phase.title)}</div>
              <div class="breadcrumbs">
                <a href="${linkTo("index.html")}">Home</a>
                <span>/</span>
                <a href="${linkTo("roadmap/index.html")}">Roadmap</a>
                <span>/</span>
                <span>${escapeHtml(phase.label)}</span>
              </div>
              <div class="hero-grid">
                <div class="hero-copy">
                  <h1>${escapeHtml(phase.title)} <span>in full detail</span></h1>
                  <p>${escapeHtml(phase.longDescription)}</p>
                  <div class="chip-row">
                    ${phase.signals.map((signal) => `<span class="chip chip-indigo">${escapeHtml(signal)}</span>`).join("")}
                  </div>
                </div>
                <aside class="hero-aside">
                  <div class="metric-panel">
                    <div class="metric-stack">
                      <div class="metric-item">
                        <span class="metric-value">${phase.weeks.length}</span>
                        <span class="metric-label">Weeks in phase</span>
                      </div>
                      <div class="metric-item">
                        <span class="metric-value">${metrics.percent}%</span>
                        <span class="metric-label">Phase completion</span>
                      </div>
                      <div class="metric-item">
                        <span class="metric-value">${phase.projectCount}</span>
                        <span class="metric-label">Projects shipped</span>
                      </div>
                    </div>
                  </div>
                  <div class="metric-panel">
                    <span class="tiny-label">Success criteria</span>
                    <ul class="bullet-list">
                      ${phase.exitCriteria.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
                    </ul>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="accordion-list">
            ${phase.weeks.map((week) => weekAccordionHtml(phaseIndex, week)).join("")}
          </div>
        </div>
      </section>
    `;

    window.dispatchEvent(new CustomEvent("roadmap:rendered"));
  }

  function renderResourcesPage() {
    const node = document.getElementById("page-content");
    if (!node || !window.resourcesData) {
      return;
    }

    const rows = window.resourcesData.topics
      .map(
        (resource) => `
          <tr data-phase="${escapeHtml(resource.phase)}" data-topic="${escapeHtml(resource.area)}">
            <td><strong>${escapeHtml(resource.topic)}</strong><br><span class="tiny muted">${escapeHtml(resource.phaseLabel)}</span></td>
            <td>
              <a class="resource-link" href="${escapeHtml(resource.primary.url)}" target="_blank" rel="noreferrer">${escapeHtml(resource.primary.name)}</a>
              <div class="tiny muted">${escapeHtml(resource.primary.coverage)}</div>
            </td>
            <td>${escapeHtml(resource.primary.why)}</td>
            <td>
              ${
                resource.reference
                  ? `<a class="resource-link" href="${escapeHtml(resource.reference.url)}" target="_blank" rel="noreferrer">${escapeHtml(resource.reference.name)}</a>`
                  : "<span class='muted'>Primary resource is already official.</span>"
              }
            </td>
            <td>${escapeHtml(resource.freeStatus)}</td>
          </tr>
        `
      )
      .join("");

    const hostingRows = window.resourcesData.hosting
      .map(
        (item) => `
          <tr>
            <td><strong>${escapeHtml(item.name)}</strong></td>
            <td>${escapeHtml(item.bestFor)}</td>
            <td>${escapeHtml(item.freeModel)}</td>
            <td>${escapeHtml(item.watchOut)}</td>
            <td><a class="resource-link" href="${escapeHtml(item.url)}" target="_blank" rel="noreferrer">Official page</a></td>
          </tr>
        `
      )
      .join("");

    node.innerHTML = `
      <section class="hero">
        <div class="container">
          <div class="hero-poster" data-tilt-poster>
            <div class="hero-content">
              <div class="eyebrow">Resource map</div>
              <div class="breadcrumbs">
                <a href="${linkTo("index.html")}">Home</a>
                <span>/</span>
                <span>Resources</span>
              </div>
              <div class="hero-grid">
                <div class="hero-copy">
                  <h1>One primary resource per topic, <span>no rabbit-hole pileups</span></h1>
                  <p>
                    Each row gives you one main resource that is enough to learn the topic, plus at most one official reference.
                    If a platform is trial-only or paid, it is labeled that way on purpose.
                  </p>
                </div>
                <div class="metric-panel">
                  <div class="chip-row">
                    <span class="chip chip-green">Current as of March 28, 2026</span>
                    <span class="chip">Free-only core path</span>
                  </div>
                  <div class="stat-rule"></div>
                  <p class="small subtle">
                    OpenAI API is listed as paid, Railway is listed as trial-based, and Upwork Specialized Profiles are not part of the launch plan past May 28, 2026.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="filter-row">
            <select class="filter-control" id="resource-phase-filter">
              <option value="all">All phases</option>
              <option value="phase-1">Phase 1</option>
              <option value="phase-2">Phase 2</option>
              <option value="phase-3">Phase 3</option>
              <option value="phase-4">Phase 4</option>
            </select>
            <select class="filter-control" id="resource-topic-filter">
              <option value="all">All areas</option>
              ${window.resourcesData.areas.map((area) => `<option value="${escapeHtml(area.id)}">${escapeHtml(area.label)}</option>`).join("")}
            </select>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Topic</th>
                  <th>Primary resource</th>
                  <th>Why this one</th>
                  <th>Official reference</th>
                  <th>Free status</th>
                </tr>
              </thead>
              <tbody id="resources-table-body">${rows}</tbody>
            </table>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-label">// Hosting reality</span>
            <h2 class="section-title">Free hosting options <span>with the tradeoffs visible</span></h2>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Platform</th>
                  <th>Best for</th>
                  <th>Free model</th>
                  <th>Watch out</th>
                  <th>Link</th>
                </tr>
              </thead>
              <tbody>${hostingRows}</tbody>
            </table>
          </div>
        </div>
      </section>
    `;

    const phaseFilter = document.getElementById("resource-phase-filter");
    const topicFilter = document.getElementById("resource-topic-filter");
    const body = document.getElementById("resources-table-body");

    function filterRows() {
      const phaseValue = phaseFilter.value;
      const topicValue = topicFilter.value;
      body.querySelectorAll("tr").forEach((row) => {
        const matchesPhase = phaseValue === "all" || row.dataset.phase === phaseValue;
        const matchesTopic = topicValue === "all" || row.dataset.topic === topicValue;
        row.style.display = matchesPhase && matchesTopic ? "" : "none";
      });
    }

    phaseFilter.addEventListener("change", filterRows);
    topicFilter.addEventListener("change", filterRows);
    window.dispatchEvent(new CustomEvent("roadmap:rendered"));
  }

  function renderProjectsPage() {
    const node = document.getElementById("page-content");
    if (!node || !window.projectsData) {
      return;
    }

    const cards = window.projectsData.projects
      .map(
        (project) => `
          <article class="phase-panel" data-lane="${escapeHtml(project.laneId)}" data-payout="${escapeHtml(project.payoutBand)}">
            <div class="chip-row">
              <span class="chip chip-green">${escapeHtml(project.phase)}</span>
              <span class="chip">${escapeHtml(project.lane)}</span>
              <span class="chip chip-amber">${escapeHtml(project.payoutBand)}</span>
            </div>
            <h3>${escapeHtml(project.title)}</h3>
            <p class="subtle">${escapeHtml(project.summary)}</p>
            <div class="note-box">
              <span class="tiny-label">Client angle</span>
              ${escapeHtml(project.clientUseCase)}
            </div>
            <div class="deliverable-box">
              <span class="tiny-label">Presentation guidance</span>
              ${escapeHtml(project.presentation)}
            </div>
            <div class="accordion-meta">
              ${project.stack.map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join("")}
            </div>
            <div class="success-box">
              <span class="tiny-label">Build order</span>
              <ol class="bullet-list">
                ${project.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
              </ol>
            </div>
            <p class="tiny muted">Deploy to ${escapeHtml(project.deployTarget)}.</p>
          </article>
        `
      )
      .join("");
    const showcaseCards = (window.projectsData.showcase || [])
      .map(
        (project, index) => `
          <article class="showcase-card" style="--showcase-accent:${["#64ffda", "#9eb0ff", "#ffd764", "#ff8fc8"][index % 4]};">
            <div class="chip-row">
              <span class="chip chip-green">${escapeHtml(project.lane)}</span>
              <span class="chip">${escapeHtml(project.deploy)}</span>
            </div>
            <h3>${escapeHtml(project.title)}</h3>
            <p class="subtle">${escapeHtml(project.pitch)}</p>
            <div class="note-box">
              <span class="tiny-label">Client-stopping angle</span>
              ${escapeHtml(project.whyItStopsClients)}
            </div>
            <div class="accordion-meta">
              ${(project.stack || []).map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join("")}
            </div>
          </article>
        `
      )
      .join("");

    node.innerHTML = `
      <section class="hero">
        <div class="container">
          <div class="hero-poster" data-tilt-poster>
            <div class="hero-content">
              <div class="eyebrow">Portfolio engine</div>
              <div class="breadcrumbs">
                <a href="${linkTo("index.html")}">Home</a>
                <span>/</span>
                <span>Projects</span>
              </div>
              <div class="hero-grid">
                <div class="hero-copy">
                  <h1>Fifteen projects shaped like <span>real client offers</span></h1>
                  <p>
                    Every project here earns its place by teaching a skill and answering a believable client question.
                    Filter by lane if you want to specialize earlier.
                  </p>
                </div>
                <div class="metric-panel">
                  <div class="metric-stack">
                    <div class="metric-item">
                      <span class="metric-value">${window.projectsData.projects.length}</span>
                      <span class="metric-label">Projects</span>
                    </div>
                    <div class="metric-item">
                      <span class="metric-value">3</span>
                      <span class="metric-label">Money lanes</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-label">// Flagship concepts</span>
            <h2 class="section-title">The higher-drama concepts that can make your portfolio <span>feel rarer and sharper</span></h2>
            <p class="section-desc">
              These cards are inspired by the uploaded roadmap JSX and work best as your headline proof pieces once the core projects underneath them are stable.
            </p>
          </div>
          <div class="showcase-grid">${showcaseCards}</div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="filter-row">
            <select class="filter-control" id="project-lane-filter">
              <option value="all">All lanes</option>
              ${window.projectsData.lanes.map((lane) => `<option value="${escapeHtml(lane.id)}">${escapeHtml(lane.name)}</option>`).join("")}
            </select>
            <select class="filter-control" id="project-payout-filter">
              <option value="all">All payout bands</option>
              ${window.projectsData.payoutBands.map((band) => `<option value="${escapeHtml(band)}">${escapeHtml(band)}</option>`).join("")}
            </select>
          </div>
          <div class="grid-2" id="projects-grid">${cards}</div>
        </div>
      </section>
    `;

    const laneFilter = document.getElementById("project-lane-filter");
    const payoutFilter = document.getElementById("project-payout-filter");
    const cardsList = document.querySelectorAll("#projects-grid > article");

    function filterProjects() {
      cardsList.forEach((card) => {
        const laneMatch = laneFilter.value === "all" || card.dataset.lane === laneFilter.value;
        const payoutMatch = payoutFilter.value === "all" || card.dataset.payout === payoutFilter.value;
        card.style.display = laneMatch && payoutMatch ? "" : "none";
      });
    }

    laneFilter.addEventListener("change", filterProjects);
    payoutFilter.addEventListener("change", filterProjects);
    window.dispatchEvent(new CustomEvent("roadmap:rendered"));
  }

  function renderFreelancePage() {
    const node = document.getElementById("page-content");
    if (!node || !window.freelanceData) {
      return;
    }

    const platformCards = window.freelanceData.platforms
      .map(
        (platform) => `
          <article class="phase-panel">
            <div class="chip-row">
              <span class="chip chip-green">${escapeHtml(platform.name)}</span>
              <span class="chip">${escapeHtml(platform.mode)}</span>
            </div>
            <h3>${escapeHtml(platform.positioning)}</h3>
            <p class="subtle">${escapeHtml(platform.summary)}</p>
            <div class="success-box">
              <span class="tiny-label">Setup steps</span>
              <ol class="bullet-list">
                ${platform.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
              </ol>
            </div>
            <div class="warning-box">
              <span class="tiny-label">Current platform reality</span>
              ${escapeHtml(platform.reality)}
            </div>
          </article>
        `
      )
      .join("");
    const battleCards = (window.freelanceData.battlePlan || [])
      .map(
        (item, index) => `
          <article class="battle-card" style="--battle-accent:${["#64ffda", "#9eb0ff", "#ffd764", "#ff8fc8"][index % 4]};">
            <div class="battle-month">${escapeHtml(item.month)}</div>
            <div class="battle-focus">${escapeHtml(item.focus)}</div>
            <div class="battle-meta">
              <div>
                <span class="tiny-label">Milestone</span>
                <p>${escapeHtml(item.milestone)}</p>
              </div>
              <div>
                <span class="tiny-label">Target state</span>
                <p>${escapeHtml(item.target)}</p>
              </div>
            </div>
          </article>
        `
      )
      .join("");
    const jobStageCards = (window.freelanceData.jobStages || [])
      .map(
        (stage, index) => `
          <article class="phase-panel stage-card" style="--stage-accent:${["#64ffda", "#9eb0ff", "#ffd764", "#ff8fc8"][index % 4]};">
            <div class="chip-row">
              <span class="chip chip-green">${escapeHtml(stage.label)}</span>
              <span class="chip chip-amber">${escapeHtml(stage.rates)}</span>
            </div>
            <h3>${escapeHtml(stage.readiness)}</h3>
            <div class="accordion-meta">
              ${(stage.skills || []).map((skill) => `<span class="chip">${escapeHtml(skill)}</span>`).join("")}
            </div>
            <div class="success-box">
              <span class="tiny-label">Pitchable offers</span>
              <ul class="bullet-list">
                ${(stage.offers || []).map((offer) => `<li>${escapeHtml(offer)}</li>`).join("")}
              </ul>
            </div>
            <p class="tiny muted">${escapeHtml(stage.note)}</p>
          </article>
        `
      )
      .join("");
    const offerShelfCards = (window.freelanceData.offerShelf || [])
      .map(
        (offer, index) => `
          <article class="offer-card" style="--offer-accent:${["#64ffda", "#9eb0ff", "#ffd764"][index % 3]};">
            <div class="chip-row">
              <span class="chip chip-green">${escapeHtml(offer.name)}</span>
              <span class="chip chip-amber">${escapeHtml(offer.price)}</span>
            </div>
            <h3>${escapeHtml(offer.bestFor)}</h3>
            <ul class="bullet-list">
              ${(offer.includes || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
            <p class="tiny muted">${escapeHtml(offer.positioning)}</p>
          </article>
        `
      )
      .join("");

    const pricingRows = window.freelanceData.pricing
      .map(
        (row) => `
          <tr>
            <td><strong>${escapeHtml(row.service)}</strong></td>
            <td>${escapeHtml(row.entry)}</td>
            <td>${escapeHtml(row.afterProof)}</td>
            <td>${escapeHtml(row.notes)}</td>
          </tr>
        `
      )
      .join("");

    const launchDays = window.freelanceData.launchWeek
      .map(
        (day) => `
          <div class="timeline-item">
            <strong>${escapeHtml(day.day)}: ${escapeHtml(day.title)}</strong>
            <div class="subtle">${escapeHtml(day.tasks)}</div>
          </div>
        `
      )
      .join("");

    const earningsRows = window.freelanceData.earningsTimeline
      .map(
        (row) => `
          <tr>
            <td><strong>${escapeHtml(row.month)}</strong></td>
            <td>${escapeHtml(row.range)}</td>
            <td>${escapeHtml(row.focus)}</td>
          </tr>
        `
      )
      .join("");

    const kpiList = window.freelanceData.kpis.map((kpi) => `<li>${escapeHtml(kpi)}</li>`).join("");

    node.innerHTML = `
      <section class="hero">
        <div class="container">
          <div class="hero-poster" data-tilt-poster>
            <div class="hero-content">
              <div class="eyebrow">Launch systems</div>
              <div class="breadcrumbs">
                <a href="${linkTo("index.html")}">Home</a>
                <span>/</span>
                <span>Freelance launch</span>
              </div>
              <div class="hero-grid">
                <div class="hero-copy">
                  <h1>Set up profiles that make sense <span>for a new freelancer in 2026</span></h1>
                  <p>
                    The goal is not to spray vague buzzwords everywhere. It is to package what you actually built,
                    set pricing that gets conversations started, and keep the first two weeks focused on proof and response speed.
                  </p>
                </div>
                <div class="metric-panel">
                  <div class="chip-row">
                    <span class="chip chip-green">No Specialized Profiles after May 28, 2026</span>
                  </div>
                  <div class="stat-rule"></div>
                  <p class="small subtle">Use your main Upwork profile and Project Catalog. Keep your portfolio links and service packages mirrored across platforms.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-label">// Launch arc</span>
            <h2 class="section-title">What changes across the four months <span>before you hit the marketplaces</span></h2>
          </div>
          <div class="battle-grid">${battleCards}</div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="grid-3">${platformCards}</div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-label">// Skills to offers</span>
            <h2 class="section-title">How your capabilities climb from tiny gigs to <span>stronger packages</span></h2>
            <p class="section-desc">
              This pulls the strongest part of the uploaded roadmap into a cleaner structure: each stage tells you what you can pitch without pretending you are more advanced than your proof.
            </p>
          </div>
          <div class="grid-2">${jobStageCards}</div>
        </div>
      </section>

      <section class="section">
        <div class="container split-layout">
          <div>
            <div class="section-header">
              <span class="section-label">// Pricing ladder</span>
              <h2 class="section-title">Start with rates that are <span>credible, not desperate</span></h2>
            </div>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Service</th>
                    <th>Entry pricing</th>
                    <th>After 2-3 proof pieces</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>${pricingRows}</tbody>
              </table>
            </div>
          </div>
          <div>
            <div class="section-header">
              <span class="section-label">// Honest guarantee</span>
              <h2 class="section-title">What you can reasonably expect <span>if you follow the plan</span></h2>
            </div>
            <div class="panel">
              <p class="subtle">
                Followed closely, this roadmap should leave you with a live portfolio, packaged offers, a clearer niche,
                and enough demonstration work to begin applying and responding professionally.
              </p>
              <p class="subtle">
                It cannot honestly guarantee immediate inbound jobs without pitching, posting, or follow-up. What it can do
                is make your outreach stronger and much more targeted than a random beginner profile.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-label">// Productized offers</span>
            <h2 class="section-title">Package your work so clients can <span>buy without decoding you</span></h2>
          </div>
          <div class="grid-3">${offerShelfCards}</div>
        </div>
      </section>

      <section class="section">
        <div class="container split-layout">
          <div>
            <div class="section-header">
              <span class="section-label">// Earning timeline</span>
              <h2 class="section-title">Realistic month-by-month income expectations <span>while you are still learning</span></h2>
            </div>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>Range</th>
                    <th>Main driver</th>
                  </tr>
                </thead>
                <tbody>${earningsRows}</tbody>
              </table>
            </div>
          </div>
          <div>
            <div class="section-header">
              <span class="section-label">// KPIs</span>
              <h2 class="section-title">What to measure before you panic <span>about money</span></h2>
            </div>
            <div class="panel">
              <ul class="bullet-list">${kpiList}</ul>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-label">// First 7 days live</span>
            <h2 class="section-title">Your launch week <span>after the portfolio is ready</span></h2>
          </div>
          <div class="panel">
            <div class="timeline-list">${launchDays}</div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container grid-2">
          <div class="panel prompt-card">
            <button class="copy-btn" data-copy-target="proposal-template">Copy</button>
            <div class="chip-row"><span class="chip chip-green">Proposal template</span></div>
            <h3>Short proposal skeleton</h3>
            <pre id="proposal-template">${escapeHtml(window.freelanceData.proposalTemplate)}</pre>
          </div>
          <div class="panel prompt-card">
            <button class="copy-btn" data-copy-target="client-response-template">Copy</button>
            <div class="chip-row"><span class="chip chip-green">Client reply</span></div>
            <h3>Fast first-response template</h3>
            <pre id="client-response-template">${escapeHtml(window.freelanceData.clientReplyTemplate)}</pre>
          </div>
        </div>
      </section>
    `;

    window.dispatchEvent(new CustomEvent("roadmap:rendered"));
  }

  function renderToolsPage() {
    const node = document.getElementById("page-content");
    if (!node || !window.toolsData) {
      return;
    }

    const toolCards = window.toolsData.tools
      .map(
        (tool) => `
          <article class="phase-panel">
            <div class="chip-row">
              <span class="chip chip-green">${escapeHtml(tool.name)}</span>
              <span class="chip">${escapeHtml(tool.stage)}</span>
              <span class="chip">${escapeHtml(tool.cost)}</span>
            </div>
            <h3>${escapeHtml(tool.role)}</h3>
            <p class="subtle">${escapeHtml(tool.summary)}</p>
            <div class="compare-grid">
              <div class="compare-card">
                <strong>Use it for</strong>
                <ul class="bullet-list">
                  ${tool.whenToUse.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
                </ul>
              </div>
              <div class="compare-card">
                <strong>Do not lean on it for</strong>
                <ul class="bullet-list">
                  ${tool.whenNotToUse.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
                </ul>
              </div>
            </div>
            ${
              tool.link
                ? `<p class="tiny muted">Reference: <a class="resource-link" href="${escapeHtml(tool.link)}" target="_blank" rel="noreferrer">${escapeHtml(tool.linkLabel)}</a></p>`
                : ""
            }
          </article>
        `
      )
      .join("");

    const matrixRows = window.toolsData.matrix
      .map(
        (row) => `
          <tr>
            <td><strong>${escapeHtml(row.job)}</strong></td>
            <td>${escapeHtml(row.best)}</td>
            <td>${escapeHtml(row.backup)}</td>
            <td>${escapeHtml(row.rule)}</td>
          </tr>
        `
      )
      .join("");

    const prompts = window.toolsData.prompts
      .map(
        (prompt, index) => `
          <article class="panel prompt-card">
            <button class="copy-btn" data-copy-target="tool-prompt-${index + 1}">Copy</button>
            <div class="chip-row">
              <span class="chip chip-green">Universal prompt ${index + 1}</span>
              <span class="chip">${escapeHtml(prompt.bestFor)}</span>
            </div>
            <h3>${escapeHtml(prompt.title)}</h3>
            <p class="subtle">${escapeHtml(prompt.summary)}</p>
            <pre id="tool-prompt-${index + 1}">${escapeHtml(prompt.prompt)}</pre>
          </article>
        `
      )
      .join("");

    node.innerHTML = `
      <section class="hero">
        <div class="container">
          <div class="hero-poster" data-tilt-poster>
            <div class="hero-content">
              <div class="eyebrow">AI usage discipline</div>
              <div class="breadcrumbs">
                <a href="${linkTo("index.html")}">Home</a>
                <span>/</span>
                <span>Tools</span>
              </div>
              <div class="hero-grid">
                <div class="hero-copy">
                  <h1>Use the right assistant for the right job, <span>not all of them at once</span></h1>
                  <p>
                    This tool page is opinionated on purpose. Month 1 stays simple. Month 2 introduces Copilot Free and Codex carefully.
                    Antigravity and OpenCode are shown as optional local comparisons, not requirements.
                  </p>
                </div>
                <div class="metric-panel">
                  <div class="chip-row">
                    <span class="chip chip-green">Core rule</span>
                  </div>
                  <p class="small subtle">Understand code before you accept AI output. The fastest way to stay slow is to paste mysterious code into projects you cannot debug.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="grid-2">${toolCards}</div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-label">// Decision matrix</span>
            <h2 class="section-title">If you are doing X, use <span>this tool first</span></h2>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Best first tool</th>
                  <th>Backup</th>
                  <th>Rule</th>
                </tr>
              </thead>
              <tbody>${matrixRows}</tbody>
            </table>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-label">// Copy these</span>
            <h2 class="section-title">Three universal prompts that keep <span>daily learning sharp</span></h2>
          </div>
          <div class="grid-3">${prompts}</div>
        </div>
      </section>
    `;

    window.dispatchEvent(new CustomEvent("roadmap:rendered"));
  }

  function renderTodayPage() {
    const node = document.getElementById("page-content");
    if (!node || !window.roadmapData) {
      return;
    }

    const info = window.ProgressStore.getCurrentDayInfo(window.roadmapData);
    const startDate = window.ProgressStore.getStartDate();
    const flatDays = flattenRoadmapDays(window.roadmapData);

    function todayStartPanel(helperText) {
      return `
        <div class="panel">
          <span class="tiny-label">Set or change your start date</span>
          <input class="date-control" data-start-date-input type="date" value="${escapeHtml(startDate)}">
          <div class="stat-rule"></div>
          <p class="small subtle">${escapeHtml(helperText)}</p>
          <button class="btn btn-secondary tiny" data-start-date-reset type="button">Clear start date</button>
        </div>
      `;
    }

    let bodyHtml = "";
    if (!info) {
      bodyHtml = `
        <div class="grid-2">
          <div class="empty-state">
            Save a start date first. After that, this page will calculate your current day, week, phase, and the exact deliverable you should ship today.
          </div>
          ${todayStartPanel("Pick today if you want the roadmap to begin immediately, or choose a future date if you are planning ahead.")}
        </div>
      `;
    } else if (!info.started) {
      bodyHtml = `
        <div class="grid-2">
          <div class="empty-state">
            Your roadmap starts in ${info.startsIn} day(s). Keep the start date if that is intentional, or move it to today.
          </div>
          ${todayStartPanel("You can keep a future start date, but this page only unlocks the daily plan once the roadmap has actually begun.")}
        </div>
      `;
    } else if (!info.current) {
      bodyHtml = `
        <div class="grid-2">
          <div class="empty-state">No current day found.</div>
          ${todayStartPanel("If this ever looks wrong, clear the date and set it again to rebuild the daily position.")}
        </div>
      `;
    } else {
      const phaseIndex = window.roadmapData.phases.findIndex((phase) => phase.id === info.current.phase.id);
      const checklistStats = getChecklistStatsForDay(phaseIndex, info.current.week.number, info.current.day);
      const nextDay = flatDays[info.index] || null;
      bodyHtml = `
        <div class="grid-2">
          <div class="panel focus-panel">
            <div class="chip-row">
              <span class="chip chip-green">${escapeHtml(info.current.phase.label)}</span>
              <span class="chip">Week ${escapeHtml(info.current.week.number)}</span>
              <span class="chip">Day ${escapeHtml(info.current.day.number)}</span>
            </div>
            <h3>${escapeHtml(info.current.day.title)}</h3>
            <p class="subtle">${escapeHtml(info.current.day.summary)}</p>
            <div class="phase-progress">
              <div class="meter"><span style="width:${checklistStats.percent}%"></span></div>
            </div>
            <div class="chip-row" style="margin-top:12px;">
              <span class="chip chip-green">${checklistStats.done}/${checklistStats.total} checks done today</span>
              <span class="chip">${escapeHtml(info.current.day.time)}</span>
            </div>
            <div class="deliverable-box">
              <span class="tiny-label">Today’s deliverable</span>
              ${escapeHtml(info.current.day.deliverable)}
            </div>
            <div class="success-box">
              <span class="tiny-label">Week mission</span>
              ${escapeHtml(info.current.week.mission)}
            </div>
            <div class="hero-cta-row">
              <a class="btn btn-secondary" href="${linkTo(`roadmap/${info.current.phase.id}.html#day-${info.current.day.number}`)}">Open full day plan</a>
            </div>
          </div>
          <div class="panel">
            <span class="tiny-label">Set or change your start date</span>
            <input class="date-control" data-start-date-input type="date" value="${escapeHtml(startDate)}">
            <div class="stat-rule"></div>
            <div class="checklist-shell">
              ${checklistHtml(phaseIndex, info.current.week.number, info.current.day)}
            </div>
            <div style="margin-top:12px;">
              <button class="btn btn-secondary tiny" data-start-date-reset type="button">Clear start date</button>
            </div>
          </div>
        </div>
        <div class="grid-2" style="margin-top:16px;">
          <div class="panel">
            <span class="tiny-label">Today’s Learn / Build / Ship / Reflect blocks</span>
            <div class="block-grid">
              ${blocksHtml(info.current.day.blocks)}
            </div>
          </div>
          <div class="panel">
            <span class="tiny-label">Why today matters</span>
            <ul class="bullet-list">
              ${(info.current.week.outcomes || []).map((outcome) => `<li>${escapeHtml(outcome)}</li>`).join("")}
            </ul>
            ${
              nextDay
                ? `
                  <div class="note-box">
                    <span class="tiny-label">Tomorrow preview</span>
                    <strong>${escapeHtml(nextDay.day.title)}</strong>
                    <p class="subtle" style="margin:8px 0 0;">${escapeHtml(nextDay.day.summary)}</p>
                    <div class="hero-cta-row">
                      <a class="btn btn-secondary tiny" href="${linkTo(`roadmap/${nextDay.phase.id}.html#day-${nextDay.day.number}`)}">Peek at tomorrow</a>
                    </div>
                  </div>
                `
                : `
                  <div class="success-box">
                    <span class="tiny-label">Endgame</span>
                    You are at the tail end of the roadmap now. Use this page to finish cleanly, then move into the launch checklist and proposal sprint.
                  </div>
                `
            }
          </div>
        </div>
      `;
    }

    node.innerHTML = `
      <section class="hero">
        <div class="container">
          <div class="hero-poster" data-tilt-poster>
            <div class="hero-content">
              <div class="eyebrow">Daily execution</div>
              <div class="breadcrumbs">
                <a href="${linkTo("index.html")}">Home</a>
                <span>/</span>
                <span>Today</span>
              </div>
              <div class="hero-grid">
                <div class="hero-copy">
                  <h1>One screen for <span>what to do today</span></h1>
                  <p>
                    This page is the anti-overwhelm view. Come here when the full roadmap feels too big.
                    Set your start date once, then work only the current day.
                  </p>
                </div>
                <div id="global-summary-today"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          ${bodyHtml}
        </div>
      </section>
    `;

    renderGlobalSummary("global-summary-today");
    window.dispatchEvent(new CustomEvent("roadmap:rendered"));
  }

  function renderPage() {
    renderNav();
    renderFooter();

    const page = document.body.dataset.page;
    if (page === "home") {
      renderHome();
    } else if (page === "roadmap") {
      renderRoadmapOverview();
    } else if (page === "phase") {
      renderPhasePage();
    } else if (page === "resources") {
      renderResourcesPage();
    } else if (page === "projects") {
      renderProjectsPage();
    } else if (page === "freelance") {
      renderFreelancePage();
    } else if (page === "tools") {
      renderToolsPage();
    } else if (page === "today") {
      renderTodayPage();
    }
  }

  function refreshNonDestructiveBits() {
    renderFooter();
    ["global-summary-home", "global-summary-roadmap", "global-summary-today"].forEach((id) => {
      if (document.getElementById(id)) {
        renderGlobalSummary(id);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", renderPage);
  window.addEventListener("roadmap:start-date-changed", renderPage);
  window.addEventListener("roadmap:checks-changed", refreshNonDestructiveBits);
})();
