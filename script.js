const dynamicPhrases = [
  "agent runtimes with tool calling and structured outputs",
  "GPU inference queues tuned for latency and cost",
  "RAG pipelines with evaluation and regression tests",
  "multi-tenant guardrails with RBAC and audit logs",
  "OpenTelemetry traces for LLM decisions and failures",
  "LangGraph, MCP, and cloud-native AI services"
];

const experience = [
  {
    company: "Sprouts AI",
    role: "Software Engineer (AI Agent Platform / GenAI)",
    location: "Chicago, IL",
    dates: "Mar 2025 - Present",
    bullets: [
      "Delivered a production agentic AI hiring platform serving 1K+ daily users at sub-second latency by architecting Python/FastAPI services orchestrating LLM inference, reasoning and planning flows, tool calling, and multi-step task workflows across OpenAI Responses API, Greenhouse ATS, and calendar APIs in partnership with platform, safety, and ML teams.",
      "Improved GPU inference throughput and cost efficiency while preserving p95/p99 latency for LLM, embedding, and ranking workloads by implementing dynamic/micro-batching, queue-based backpressure and admission control, Redis caching, autoscaling, and quantization-aware (FP16/BF16) deployment patterns.",
      "Boosted recommendation accuracy 35% in production GenAI workloads by designing RAG and embedding-based vector retrieval pipelines with prompt design, structured outputs, and context management for candidate matching and Q&A.",
      "Raised production reliability by defining SLIs/SLOs (availability, p95/p99 latency, error rate, queue depth), building OpenTelemetry tracing and Prometheus/Grafana dashboards for throughput, token usage, GPU utilization, and cost, and driving incident response, rollbacks, and LLM evaluation and regression testing.",
      "Secured multi-tenant AI platform services with tenant-scoped data models, RBAC, OAuth/JWT authentication, audit logging, and least-privilege secrets management (Kubernetes Secrets, cloud secret managers), while accelerating delivery with AI-assisted development tools (Claude Code, Cursor, GitHub Copilot)."
    ]
  },
  {
    company: "Resilience Inc",
    role: "Software Engineer (Backend / ML Services)",
    location: "Chicago, IL",
    dates: "Aug 2023 - Mar 2025",
    bullets: [
      "Cut page load time 30% for 10K+ users by architecting and deploying production Python backend services and APIs supporting ML-driven personalization features.",
      "Improved service availability to 99.9%+ and shortened MTTR by instrumenting health checks, structured logging, monitoring dashboards, and automated alerting, feeding incident learnings into architecture, testing, and deployment practices.",
      "Enabled model evaluation and data-driven feature decisions by building data pipelines and backend APIs for product analytics and downstream ML use cases.",
      "Increased release reliability and frequency by adopting CI/CD automation (GitHub Actions), unit and integration testing, and containerized Docker deployments across frontend and backend codebases."
    ]
  },
  {
    company: "Tata Steel",
    role: "Software Engineer (Distributed Systems / Data Platform)",
    location: "",
    dates: "Apr 2018 - Aug 2023",
    bullets: [
      "Achieved 40% faster API response times and 99.99% production uptime against defined availability and latency SLOs by architecting cloud-native Java and Python microservices powering enterprise data pipelines and downstream ML use cases in a mission-critical enterprise environment.",
      "Cut manual processing time 60% by building end-to-end data and training pipelines for Learning & Development, IRIS, and Coaching workflows on Java microservices and the MEAN stack.",
      "Raised engineering standards across frontend and backend teams by spearheading Agile SDLC, CI/CD automation, and automated test pipelines for production-grade cloud deployments.",
      "Owned production outcomes by leading a cross-functional engineering team through the full SDLC with design reviews, technical documentation, deployment monitoring, and post-deployment incident triage at enterprise scale."
    ]
  }
];

const projects = [
  {
    name: "AskMyStore",
    category: "agents",
    kicker: "Agentic RAG application",
    description: "Production-style agentic RAG application with embedding retrieval, LLM inference, serverless backend patterns, and model artifact flow.",
    tags: ["LangGraph", "RAG", "DynamoDB"],
    source: "https://github.com/devthedevil/AskMyStore",
    demo: "https://ask-my-store.vercel.app/"
  },
  {
    name: "AgentStore MCP Server",
    category: "agents",
    kicker: "MCP tool integration",
    description: "Model Context Protocol work showing standardized tool surfaces for agent orchestration and safe external actions.",
    tags: ["MCP", "Agents", "Tools"],
    source: "https://github.com/devthedevil/MCP",
    demo: "https://github.com/devthedevil/MCP"
  },
  {
    name: "AgentFlow",
    category: "agents",
    kicker: "Agent SDK",
    description: "Agent orchestration project focused on handoffs, tool calls, structured workflow execution, and autonomous task routing.",
    tags: ["OpenAI", "Agents", "Tools"],
    source: "https://github.com/devthedevil/openAI-Agent-SDK",
    demo: "https://github.com/devthedevil/openAI-Agent-SDK"
  },
  {
    name: "LangChain Chat with Search",
    category: "agents",
    kicker: "Search-augmented LLM app",
    description: "Conversational search system using retrieval, external search tools, and context-aware response generation.",
    tags: ["LangChain", "RAG", "Search"],
    source: "https://github.com/devthedevil/LangChain-Chat-with-Search",
    demo: "https://github.com/devthedevil/LangChain-Chat-with-Search"
  },
  {
    name: "Movie Recommendation Systems",
    category: "ml",
    kicker: "IEEE publication",
    description: "Comparative study of recommendation systems using feature engineering, model comparison, and evaluation.",
    tags: ["ML", "Research", "Recommendations"],
    source: "https://github.com/devthedevil/Comparative-Study-of-Movie-Recommendation-System/blob/main/Netflix_Movie.ipynb",
    demo: "https://ieeexplore.ieee.org/document/10094480",
    extra: {
      label: "Certificate",
      href: "https://drive.google.com/file/d/1rayr6Cht6quyLUJOXWOAcBi_rxQp2Ol0/view"
    }
  },
  {
    name: "HireLoop",
    category: "data",
    kicker: "Hiring workflows",
    description: "Distributed hiring workflow service with backend APIs, workflow state, and deployment foundations for recruiting operations.",
    tags: ["Go", "PostgreSQL", "Docker"],
    source: "https://github.com/devthedevil/hireloop",
    demo: "https://github.com/devthedevil/hireloop"
  },
  {
    name: "TradeSentinel",
    category: "data",
    kicker: "Risk analytics",
    description: "Market intelligence interface combining signal dashboards, analytics, live deployment polish, and product-ready UX.",
    tags: ["React", "Analytics", "Markets"],
    source: "https://github.com/devthedevil/tradesentinel",
    demo: "https://tradesentinel.vercel.app/"
  },
  {
    name: "Real-time Stock Market Analysis Pipeline",
    category: "data",
    kicker: "Streaming data",
    description: "Real-time market analysis pipeline built around event processing, analytics flow, and production-style data movement.",
    tags: ["Kafka", "Python", "Streaming"],
    source: "https://github.com/devthedevil/Realtime-Stock-Market-Analysis",
    demo: "https://github.com/devthedevil/Realtime-Stock-Market-Analysis"
  },
  {
    name: "CME MDP 3.0 Multicast Feed Handler",
    category: "systems",
    kicker: "Low-latency C++",
    description: "C++ multicast market data feed handler for binary protocol parsing, order book reconstruction, and network throughput.",
    tags: ["C++", "UDP", "Low latency"],
    source: "https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-",
    demo: "https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-"
  },
  {
    name: "EXPOS Experimental Operating System",
    category: "systems",
    kicker: "Operating systems",
    description: "Experimental operating system work covering systems concepts, process behavior, and low-level execution mechanics.",
    tags: ["OS", "Systems", "C"],
    source: "https://github.com/devthedevil/EXPOS",
    demo: "https://github.com/devthedevil/EXPOS"
  },
  {
    name: "Character Device Driver",
    category: "systems",
    kicker: "Kernel interface",
    description: "Linux character device driver implementation for device-level programming and kernel/user-space interaction.",
    tags: ["Linux", "Kernel", "C"],
    source: "https://github.com/devthedevil/Character-Device-Driver",
    demo: "https://github.com/devthedevil/Character-Device-Driver"
  },
  {
    name: "16-Bit RISC Processor",
    category: "systems",
    kicker: "Computer architecture",
    description: "Hardware lab project implementing processor concepts across instruction flow, datapath behavior, and digital design.",
    tags: ["Verilog", "RISC", "Hardware"],
    source: "https://github.com/devthedevil/Hardware-lab",
    demo: "https://github.com/devthedevil/Hardware-lab"
  },
  {
    name: "Oxide HV",
    category: "systems",
    kicker: "Rust virtualization",
    description: "Rust systems project exploring hypervisor concepts with a polished live interface for architecture walkthroughs.",
    tags: ["Rust", "Systems", "Virtualization"],
    source: "https://github.com/devthedevil/oxide-hv",
    demo: "https://oxide-hv.vercel.app/"
  },
  {
    name: "STRANGERS",
    category: "data",
    kicker: "Full-stack app",
    description: "React application with live deployment, interface state, and product-style UI delivery.",
    tags: ["React", "Frontend", "Deployment"],
    source: "https://github.com/devthedevil/Strangers",
    demo: "https://strangers-react.vercel.app/"
  },
  {
    name: "Voting App on Kubernetes",
    category: "systems",
    kicker: "Cloud deployment",
    description: "Containerized voting application demonstrating Kubernetes deployment patterns and service orchestration.",
    tags: ["Kubernetes", "Docker", "DevOps"],
    source: "https://github.com/devthedevil/Kubernetes-K8",
    demo: "https://github.com/devthedevil/Kubernetes-K8"
  },
  {
    name: "Pitch Perfect",
    category: "data",
    kicker: "iOS audio app",
    description: "iOS application exploring audio capture, transformation, and mobile interaction patterns.",
    tags: ["iOS", "Swift", "Audio"],
    source: "https://github.com/devthedevil/Pitch_Perfect",
    demo: "https://github.com/devthedevil/Pitch_Perfect"
  },
  {
    name: "Tic Tac Toe",
    category: "data",
    kicker: "Android app",
    description: "Android game project demonstrating mobile UI, state handling, and application logic.",
    tags: ["Android", "Mobile", "Game"],
    source: "https://github.com/devthedevil/TicTacToe-Game",
    demo: "https://github.com/devthedevil/TicTacToe-Game"
  }
];

function startTypewriter() {
  const target = document.querySelector("#typewriter");
  if (!target) return;

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const phrase = dynamicPhrases[phraseIndex];
    if (deleting) {
      charIndex -= 1;
    } else {
      charIndex += 1;
    }

    target.textContent = phrase.slice(0, charIndex);

    let delay = deleting ? 28 : 54;
    if (!deleting && charIndex === phrase.length) {
      delay = 1450;
      deleting = true;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % dynamicPhrases.length;
      delay = 280;
    }

    window.setTimeout(tick, delay);
  };

  tick();
}

function renderExperience() {
  const list = document.querySelector("#experience-list");
  if (!list) return;

  list.innerHTML = experience
    .map(
      (item) => `
        <article class="experience-card">
          <div class="experience-meta">
            <h3>${item.company}</h3>
            <p class="role">${item.role}</p>
            <p>${item.location ? `${item.location} | ` : ""}${item.dates}</p>
          </div>
          <ul>
            ${item.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
          </ul>
        </article>
      `
    )
    .join("");
}

function renderProjects(filter = "all") {
  const grid = document.querySelector("#project-grid");
  if (!grid) return;

  grid.innerHTML = projects
    .map((project, index) => {
      const hidden = filter !== "all" && project.category !== filter ? " is-hidden" : "";
      const accent = ["#58f3df", "#9b7cff", "#ffb55e", "#78e2a5", "#ff7e96"][index % 5];
      return `
        <article class="project-card${hidden}" style="--accent: ${accent}">
          <span class="project-kicker">${project.kicker}</span>
          <h3>${project.name}</h3>
          <p>${project.description}</p>
          <div class="tag-list">
            ${project.tags.map((tag) => `<span>${tag}</span>`).join("")}
          </div>
          <div class="project-links">
            <a href="${project.source}" target="_blank" rel="noreferrer">Source</a>
            <a href="${project.demo}" target="_blank" rel="noreferrer">Demo</a>
            ${project.extra ? `<a href="${project.extra.href}" target="_blank" rel="noreferrer">${project.extra.label}</a>` : ""}
          </div>
        </article>
      `;
    })
    .join("");
}

function setupFilters() {
  const buttons = document.querySelectorAll(".filter-button");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderProjects(button.dataset.filter);
    });
  });
}

function animateMetrics() {
  const metrics = document.querySelectorAll(".metric-number");
  if (!metrics.length) return;

  const run = (entry) => {
    const node = entry.target;
    const value = Number(node.dataset.count || "0");
    const duration = 1100;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      node.textContent = Math.round(value * eased).toString();
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || entry.target.dataset.done) return;
        entry.target.dataset.done = "true";
        run(entry);
      });
    },
    { threshold: 0.5 }
  );

  metrics.forEach((metric) => observer.observe(metric));
}

function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((item) => observer.observe(item));
}

function setupCanvas() {
  const canvas = document.querySelector("#agent-canvas");
  if (!canvas) return;

  const context = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let particles = [];

  const colors = ["rgba(88, 243, 223, 0.75)", "rgba(155, 124, 255, 0.58)", "rgba(255, 181, 94, 0.56)", "rgba(120, 226, 165, 0.58)"];

  const resize = () => {
    width = canvas.width = window.innerWidth * window.devicePixelRatio;
    height = canvas.height = window.innerHeight * window.devicePixelRatio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;

    const count = Math.min(94, Math.max(38, Math.floor(window.innerWidth / 18)));
    particles = Array.from({ length: count }, (_, index) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25 * window.devicePixelRatio,
      vy: (Math.random() - 0.5) * 0.25 * window.devicePixelRatio,
      size: (Math.random() * 1.7 + 0.7) * window.devicePixelRatio,
      color: colors[index % colors.length]
    }));
  };

  const draw = () => {
    context.clearRect(0, 0, width, height);
    context.globalCompositeOperation = "lighter";

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      if (!reduceMotion) {
        p.x += p.vx;
        p.y += p.vy;
      }
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      context.beginPath();
      context.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      context.fillStyle = p.color;
      context.fill();

      for (let j = i + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDistance = 145 * window.devicePixelRatio;
        if (distance < maxDistance) {
          context.beginPath();
          context.moveTo(p.x, p.y);
          context.lineTo(q.x, q.y);
          context.strokeStyle = `rgba(88, 243, 223, ${0.11 * (1 - distance / maxDistance)})`;
          context.lineWidth = window.devicePixelRatio;
          context.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  };

  resize();
  window.addEventListener("resize", resize);
  draw();
}

document.addEventListener("DOMContentLoaded", () => {
  startTypewriter();
  renderExperience();
  renderProjects();
  setupFilters();
  animateMetrics();
  setupReveal();
  setupCanvas();
});
