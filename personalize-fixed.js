(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function el(tag, options = {}, children = []) {
    const node = document.createElement(tag);
    if (options.className) node.className = options.className;
    if (options.text !== undefined) node.textContent = String(options.text);
    if (options.href) node.href = options.href;
    if (options.target) node.target = options.target;
    if (options.rel) node.rel = options.rel;
    if (options.type) node.type = options.type;
    if (options.dataset) Object.assign(node.dataset, options.dataset);
    (Array.isArray(children) ? children : [children]).filter(Boolean).forEach((child) => node.append(child));
    return node;
  }

  function tags(values) {
    const wrap = el('div', { className: 'tech-tags' });
    values.forEach((value) => wrap.append(el('span', { className: 'tag', text: value })));
    return wrap;
  }

  function skillBox(iconClass, title, values, highlight = false) {
    // The original stylesheet initializes .skill-box at opacity: 0 and only reveals
    // cards carrying .fade-in. These cards are created after the original observer
    // has already run, so give them the reveal class at creation time.
    const box = el('div', { className: `skill-box fade-in${highlight ? ' highlight-box' : ''}` });
    const header = el('div', { className: 'skill-box-header' });
    header.append(el('i', { className: `${iconClass} skill-icon-large` }), el('h3', { className: 'skill-box-title', text: title }));
    box.append(header, tags(values));
    return box;
  }

  function projectCard(key, iconClass, title, category, description, gameLabel, repo, projectStatus, values) {
    const card = el('div', { className: 'creator-item experience-project-card', dataset: { projectCard: key } });
    const status = el('div', { className: 'project-status-strip' }, [
      el('span', { text: category }),
      el('span', { className: 'project-signal', text: projectStatus })
    ]);
    const titleButton = gameLabel
      ? el('button', { className: 'creator-project project-title-button', type: 'button', dataset: { projectOverview: key } })
      : el('a', { className: 'creator-project project-static-title', href: repo, target: '_blank', rel: 'noopener noreferrer' });
    titleButton.append(el('span', { className: 'creator-name' }, [el('i', { className: iconClass }), document.createTextNode(` ${title}`)]));
    const descriptionNode = el('p', { className: 'creator-tagline', text: description });
    const actions = el('div', { className: 'project-experience-actions' });
    if (gameLabel) actions.append(el('button', { className: 'experience-button', type: 'button', text: gameLabel, dataset: { openProject: key } }));
    const code = el('a', { className: 'creator-github', text: 'CODE ↗', href: repo, target: '_blank', rel: 'noreferrer' });
    actions.append(code);
    card.append(status, titleButton, descriptionNode, tags(values), actions);
    return card;
  }

  function updateMeta() {
    document.title = 'El Yazid Hammoubel | Backend, Distributed Systems & AI Engineering';
    const description = $('meta[name="description"]');
    if (description) description.content = 'Software engineering student at ENSA Kénitra specializing in backend engineering, distributed systems and AI engineering. Building with Java, Spring Boot, TypeScript, Python and PostgreSQL.';
    const keywords = $('meta[name="keywords"]');
    if (keywords) keywords.content = 'El Yazid Hammoubel, backend engineering, distributed systems, AI engineering, Java, Spring Boot, TypeScript, Python, PostgreSQL, Redis, Docker, ENSA Kenitra';
  }

  function personalize() {
    document.body.classList.add('experience-personalized');
    updateMeta();
    $('#awwwards')?.remove();

    $$('a[href="https://github.com/hammoubelyazid"]').forEach((link) => {
      link.href = 'https://github.com/MrGray17';
    });

    const heroDescription = $('.hero-description');
    if (heroDescription) heroDescription.textContent = "I'm an engineering student at ENSA Kénitra specializing in backend engineering, distributed systems and AI engineering. I learn by building dependable APIs, exploring concurrency and failure recovery, and making AI-powered systems safer and more useful.";

    const decoLabel = $('.deco-label');
    if (decoLabel) decoLabel.textContent = 'BUILD • BREAK • UNDERSTAND';

    const heroBadges = $('.hero > .tech-badges');
    if (heroBadges) {
      heroBadges.replaceChildren();
      ["Java","Spring Boot","TypeScript","Python","SQL","PostgreSQL","Redis","Docker","Linux"].forEach((name) => {
        heroBadges.append(el('span', { className: 'tech-badge', text: name }));
      });
    }

    const aboutCard = $('#about .card');
    if (aboutCard && !aboutCard.querySelector('[data-real-work-note]')) {
      const note = el('p', { className: 'text', text: "One rule for this site: if I can't explain something in an interview, it doesn't belong here. The work below is meant to be inspected, played with, and questioned." });
      note.dataset.realWorkNote = 'true';
      aboutCard.append(note);
    }

    const exp1Description = $('#exp-1 .timeline-description');
    if (exp1Description) exp1Description.textContent = 'Computer engineering studies covering software development, databases, operating systems and distributed systems.';

    const exp2 = $('#exp-2 .timeline-content-flat');
    if (exp2) {
      exp2.replaceChildren(
        el('h4', { className: 'timeline-title', text: 'Engineering Internship @ Atos' }),
        el('p', { className: 'timeline-date', text: '2026' }),
        el('p', { className: 'timeline-description', text: 'Worked on automation around a Maroc Telecom Jira workflow, including an AI-assisted component using Llama 3 and PostgreSQL-backed data handling.' }),
        el('p', { className: 'timeline-location', text: 'Morocco' })
      );
    }

    const exp3 = $('#exp-3 .timeline-content-flat');
    if (exp3) {
      exp3.replaceChildren(
        el('h4', { className: 'timeline-title', text: 'Building — Barista · Mirage · Rate Limiter' }),
        el('p', { className: 'timeline-date', text: '2026 - Present' }),
        el('p', { className: 'timeline-description', text: 'Exploring backend infrastructure, distributed coordination and secure AI agent execution.' }),
        el('p', { className: 'timeline-location', text: 'Morocco' })
      );
    }

    $('.map-pirate-overlay')?.remove();

    const skillsGrid = $('.skills-grid-modern');
    if (skillsGrid) {
      skillsGrid.replaceChildren(
        skillBox("fas fa-code", "Languages", ["Java","TypeScript","Python","SQL","C","JavaScript"]),
        skillBox("fas fa-server", "Backend", ["Spring Boot","Spring MVC","Node.js","Express","REST APIs","JUnit"]),
        skillBox("fas fa-database", "Data & Storage", ["PostgreSQL","Redis","JDBC","Flyway","Database Design"]),
        skillBox("fas fa-network-wired", "Distributed Systems", ["Concurrency","Transactions","Job Queues","Rate Limiting","Linux","Networks"]),
        skillBox("fas fa-tools", "Tools & Testing", ["Docker","Git / GitHub","Maven","pytest","CI/CD"]),
        skillBox("fas fa-robot", "AI Engineering", ["LLM APIs","Ollama","Coding Agents","Tool Use","Agent Safety","Evaluation"], true)
      );
    }

    const showcase = $('#projects .creator-showcase');
    if (showcase) {
      showcase.replaceChildren();
      showcase.append(el('p', { className: 'creator-label', text: 'SELECTED ENGINEERING PROJECTS' }));
      const grid = el('div', { className: 'creator-projects-grid experience-project-grid' });
      grid.append(
        projectCard("barista", "fas fa-mug-hot", "Barista", "DISTRIBUTED SYSTEMS", "A PostgreSQL-backed job queue and workflow engine in Java 21 and Spring Boot. In development: safe worker coordination, retries and crash recovery.", null, "https://github.com/MrGray17/barista", "IN PROGRESS", ["Java 21","Spring Boot","PostgreSQL","Flyway"]),
        projectCard("rate-limiter", "fas fa-gauge-high", "Rate Limiter", "BACKEND SYSTEMS", "TypeScript HTTP rate limiting with four algorithms, Redis-backed shared state, atomic Lua transitions, integration tests and benchmarks.", "PLAY PACKET PANIC", "https://github.com/MrGray17/rate-limiter", "IMPLEMENTED", ["TypeScript","Node.js","Redis","Lua"]),
        projectCard("mirage", "fas fa-shield-alt", "Mirage", "AI SECURITY", "A transactional security runtime for untrusted AI coding agents. Isolates execution, scans frozen workspace changes and commits only verified mutations.", null, "https://github.com/MrGray17/Mirage", "V1 RUNTIME", ["Agent Safety","Sandboxing","Deterministic Verification"]),
        projectCard("opentoken", "fas fa-compress-alt", "OpenToken", "AI TOOLING", "A token-compression engine that removes noisy tool output before it reaches AI coding agents, with conservative compression and measurable evaluation.", "PLAY CONTEXT CRUNCH", "https://github.com/MrGray17/opentoken", "OPEN SOURCE", ["TypeScript","Bun","MCP"]),
        projectCard("ai-coding-agent", "fas fa-robot", "AI Coding Agent Platform", "AI ENGINEERING", "An early-stage learning project exploring Python agent execution, local LLMs and reliable tool integration. Public source is not yet available.", null, "https://github.com/MrGray17/AI-coding-agent-platform", "EARLY WIP", ["Python","HTTPX","Ollama"]),
        projectCard("maw3id", "fas fa-hospital-user", "Maw3id", "FULL-STACK PRODUCT", "A clinic queue and appointment platform for Moroccan workflows, bringing appointments, walk-ins, live queues and nearby doctor discovery together.", "PLAY QUEUE CHAOS", "https://github.com/MrGray17/Maw3id", "PROJECT", ["React","TypeScript","Express","PostgreSQL"])
      );
      showcase.append(grid);
    }

    const contactIntro = $('.contact-intro');
    if (contactIntro) contactIntro.textContent = 'Open to backend engineering, distributed systems and AI engineering internships, collaborations and technical conversations.';

    const footerRole = $('.footer-brand-compact span');
    if (footerRole) footerRole.textContent = 'Software Engineering Student | Backend • Distributed Systems • AI Engineering';

    // Popup content is defined once by the Leaflet initialization in index.html.

  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', personalize, { once: true });
  else personalize();
})();