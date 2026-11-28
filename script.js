(() => {
  'use strict';

  const output = document.getElementById('output');
  const input = document.getElementById('command-input');
  const terminalContent = document.querySelector('.terminal-content');
  const themeModal = document.getElementById('theme-modal');
  const themeToggle = document.getElementById('theme-toggle');

  const PROFILE = {
    skills: ["Java","Spring Boot","TypeScript","Python","SQL","PostgreSQL","Redis","Docker","Linux","Maven","Git / GitHub","Networks","Ollama"],
    projects: [
      {
        "name": "Barista",
        "description": "A PostgreSQL-backed job queue and workflow engine in Java 21 and Spring Boot. In development: safe worker coordination, retries and crash recovery.",
        "repo": "https://github.com/MrGray17/barista"
      },
      {
        "name": "Rate Limiter",
        "description": "TypeScript HTTP rate limiting with four algorithms, Redis-backed shared state, atomic Lua transitions, integration tests and benchmarks.",
        "repo": "https://github.com/MrGray17/rate-limiter"
      },
      {
        "name": "Mirage",
        "description": "A transactional security runtime for untrusted AI coding agents. Isolates execution, scans frozen workspace changes and commits only verified mutations.",
        "repo": "https://github.com/MrGray17/Mirage"
      },
      {
        "name": "OpenToken",
        "description": "A token-compression engine that removes noisy tool output before it reaches AI coding agents, with conservative compression and measurable evaluation.",
        "repo": "https://github.com/MrGray17/opentoken"
      },
      {
        "name": "AI Coding Agent Platform",
        "description": "An early-stage learning project exploring Python agent execution, local LLMs and reliable tool integration. Public source is not yet available.",
        "repo": "https://github.com/MrGray17/AI-coding-agent-platform"
      },
      {
        "name": "Maw3id",
        "description": "A clinic queue and appointment platform for Moroccan workflows, bringing appointments, walk-ins, live queues and nearby doctor discovery together.",
        "repo": "https://github.com/MrGray17/Maw3id"
      }
    ]
  };

  let matrixTimer = null;
  const history = [];
  let historyIndex = 0;

  function scrollToBottom() {
    requestAnimationFrame(() => {
      terminalContent.scrollTop = terminalContent.scrollHeight;
    });
  }

  function print(text = '', className = '') {
    const line = document.createElement('div');
    line.className = className;
    line.textContent = text;
    line.style.whiteSpace = 'pre-wrap';
    output.appendChild(line);
    scrollToBottom();
    return line;
  }

  function printLink(label, href) {
    const line = document.createElement('div');
    const anchor = document.createElement('a');
    anchor.textContent = label;
    anchor.href = href;
    anchor.target = href.startsWith('http') ? '_blank' : '_self';
    anchor.rel = href.startsWith('http') ? 'noreferrer' : '';
    anchor.style.color = 'var(--text-bright)';
    anchor.style.textDecoration = 'none';
    line.appendChild(anchor);
    output.appendChild(line);
    scrollToBottom();
  }

  function separator() {
    print('────────────────────────────────────────────────────────');
  }

  function welcome() {
    print('El Yazid Hammoubel — Software Engineering Student', 'success');
    print('Backend • Distributed Systems • AI Engineering');
    print('Type "help" to explore.');
    separator();
  }

  function showHelp() {
    print('AVAILABLE COMMANDS', 'success');
    print('  about       who I am');
    print('  experience  engineering experience');
    print('  education   education');
    print('  skills      technical stack');
    print('  projects    real projects + repositories');
    print('  contact     email, phone and GitHub');
    print('  calc        arithmetic, e.g. calc (12 * 4) / 3');
    print('  matrix      start a tiny matrix effect');
    print('  stop-matrix stop the matrix effect');
    print('  clear       clear the terminal');
  }

  function showAbout() {
    print('ABOUT', 'success');
    print('I am an engineering student at ENSA Kénitra specializing in backend engineering, distributed systems and AI engineering. I learn by building dependable APIs, exploring concurrency and failure recovery, and making AI-powered systems safer and more useful.');
  }

  function showExperience() {
    print('EXPERIENCE', 'success');
    print('2026 — Engineering Internship @ Atos');
    print('Worked on automation around a Maroc Telecom Jira workflow, including an AI-assisted component using Llama 3 and PostgreSQL-backed data handling.');
    print('');
    print('2026 — Independent Engineering Projects');
    print('Building Barista, Mirage, Rate Limiter and AI tooling to explore backend reliability, distributed coordination and safe agent execution.');
  }

  function showEducation() {
    print('EDUCATION', 'success');
    print('ENSA Kénitra — Cycle Ingénieur, Génie Informatique');
    print('2025 — Present · Kenitra, Morocco');
    print('Coursework spans software development, databases, algorithms, operating systems and software engineering.');
  }

  function showSkills() {
    print('TECHNICAL STACK', 'success');
    print(PROFILE.skills.join(' · '));
    print('');
    print('Engineering focus: Backend Engineering · Distributed Systems · AI Engineering');
  }

  function showProjects() {
    print('PROJECTS', 'success');
    PROFILE.projects.forEach((project, index) => {
      print(`${index + 1}. ${project.name}`);
      print(`   ${project.description}`);
      printLink(`   ${project.repo}`, project.repo);
      if (index < PROFILE.projects.length - 1) print('');
    });
  }

  function showContact() {
    print('CONTACT', 'success');
    printLink('Email: hammoubelyazid@gmail.com', 'mailto:hammoubelyazid@gmail.com');
    printLink('Phone: +212 649247160', 'tel:+212649247160');
    printLink('GitHub: github.com/MrGray17', 'https://github.com/MrGray17');
  }

  function calculate(expression) {
    if (!expression) {
      print('Usage: calc <arithmetic expression>', 'error');
      return;
    }
    if (!/^[0-9+\-*/().%\s]+$/.test(expression)) {
      print('Calculator accepts numbers and arithmetic operators only.', 'error');
      return;
    }
    try {
      const result = Function(`"use strict"; return (${expression});`)();
      if (typeof result !== 'number' || !Number.isFinite(result)) throw new Error('Invalid result');
      print(`${expression} = ${result}`, 'success');
    } catch {
      print('Could not evaluate that expression.', 'error');
    }
  }

  function startMatrix() {
    if (matrixTimer) {
      print('Matrix already running.', 'info');
      return;
    }
    const chars = '01{}[]<>/\\$#@*&';
    print('matrix: online', 'success');
    matrixTimer = window.setInterval(() => {
      let row = '';
      for (let i = 0; i < 48; i += 1) row += chars[Math.floor(Math.random() * chars.length)];
      print(row, 'success');
      while (output.children.length > 45) output.firstElementChild?.remove();
    }, 180);
  }

  function stopMatrix() {
    if (matrixTimer) {
      clearInterval(matrixTimer);
      matrixTimer = null;
      print('matrix: offline', 'info');
    } else {
      print('Matrix is not running.', 'info');
    }
  }

  function clearTerminal() {
    output.replaceChildren();
    welcome();
  }

  function runCommand(rawCommand) {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;
    print(`➜ ${trimmed}`, 'command');
    const [command, ...args] = trimmed.split(/\s+/);
    const cmd = command.toLowerCase();

    switch (cmd) {
      case 'help': showHelp(); break;
      case 'about': showAbout(); break;
      case 'experience': showExperience(); break;
      case 'education': showEducation(); break;
      case 'skills': showSkills(); break;
      case 'projects': showProjects(); break;
      case 'contact': showContact(); break;
      case 'calc':
      case 'calculate': calculate(args.join(' ')); break;
      case 'matrix': startMatrix(); break;
      case 'stop-matrix': stopMatrix(); break;
      case 'clear': clearTerminal(); break;
      default: print(`Command not found: ${cmd}. Type "help".`, 'error');
    }
  }

  function applyTheme(theme) {
    document.body.classList.remove('theme-dracula', 'theme-solarized', 'theme-nord');
    if (theme !== 'default') document.body.classList.add(`theme-${theme}`);
    localStorage.setItem('terminalTheme', theme);
    document.querySelectorAll('.theme-option').forEach((option) => {
      option.classList.toggle('active', option.dataset.theme === theme);
    });
  }

  function openThemeModal() {
    themeModal.classList.add('active');
    themeModal.setAttribute('aria-hidden', 'false');
  }

  function closeThemeModal() {
    themeModal.classList.remove('active');
    themeModal.setAttribute('aria-hidden', 'true');
    input.focus();
  }

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      const command = input.value;
      if (command.trim()) {
        history.push(command);
        historyIndex = history.length;
      }
      input.value = '';
      runCommand(command);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (history.length) {
        historyIndex = Math.max(0, historyIndex - 1);
        input.value = history[historyIndex] || '';
      }
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (history.length) {
        historyIndex = Math.min(history.length, historyIndex + 1);
        input.value = historyIndex === history.length ? '' : history[historyIndex];
      }
    } else if (event.key.toLowerCase() === 'l' && event.ctrlKey) {
      event.preventDefault();
      clearTerminal();
    }
  });

  themeToggle?.addEventListener('click', openThemeModal);
  themeModal?.querySelector('.close-button')?.addEventListener('click', closeThemeModal);
  themeModal?.addEventListener('click', (event) => {
    if (event.target === themeModal) closeThemeModal();
  });
  document.querySelectorAll('.theme-option').forEach((option) => {
    option.addEventListener('click', () => {
      applyTheme(option.dataset.theme || 'default');
      closeThemeModal();
    });
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && themeModal?.classList.contains('active')) closeThemeModal();
  });
  terminalContent.addEventListener('click', () => input.focus());

  applyTheme(localStorage.getItem('terminalTheme') || 'default');
  welcome();
  input.focus();
})();
