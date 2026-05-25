/* ===================================================
   DAZZABLOX AI SWARM — Command Center Engine
   500 Agent Neural Mesh Controller
   =================================================== */

// ==================== DATA ====================
const CATEGORIES = ['reasoning','coding','video','crawling','gaming','analytics','cloud','graphics','security','research'];
const MODELS = ['Claude Opus 4','Gemini 2.5 Pro','OpenAI Codex','Grok 3','Llama 4','DeepSeek R1'];
const MODEL_KEYS = ['claude','gemini','codex','grok','llama','deepseek'];
const STATUSES = ['idle','processing','learning','generating','crawling'];
const STATUS_COLORS = {idle:'#00e5a0',processing:'#0f6fff',learning:'#a855f7',generating:'#f59e0b',crawling:'#ec4899'};
const CATEGORY_COLORS = {reasoning:'#0f6fff',coding:'#00e5a0',video:'#a855f7',crawling:'#ec4899',gaming:'#f59e0b',analytics:'#06b6d4',cloud:'#3b82f6',graphics:'#f472b6',security:'#ef4444',research:'#8b5cf6'};

const GITHUB_REPOS = [
  {name:'langchain-ai/langchain',stars:'95.2k',desc:'Build LLM-powered applications with composable components',lang:'Python',color:'#3572A5',icon:'🔗'},
  {name:'microsoft/autogen',stars:'40.8k',desc:'Multi-agent conversational AI framework (AG2)',lang:'Python',color:'#3572A5',icon:'🤖'},
  {name:'crewAI-Inc/crewAI',stars:'25.4k',desc:'Role-based AI agent orchestration for complex tasks',lang:'Python',color:'#3572A5',icon:'👥'},
  {name:'langchain-ai/langgraph',stars:'12.1k',desc:'Stateful, multi-actor agent graphs with checkpointing',lang:'Python',color:'#3572A5',icon:'📊'},
  {name:'openai/codex',stars:'15.3k',desc:'AI-powered cloud coding agent by OpenAI',lang:'TypeScript',color:'#3178C6',icon:'⚡'},
  {name:'anthropics/claude-code',stars:'8.7k',desc:'Anthropic\'s agentic coding tool with MCP support',lang:'TypeScript',color:'#3178C6',icon:'🧠'},
  {name:'mendableai/firecrawl',stars:'22.6k',desc:'Turn any website into LLM-ready structured data',lang:'TypeScript',color:'#3178C6',icon:'🔥'},
  {name:'huggingface/transformers',stars:'140k',desc:'State-of-the-art ML model hub for NLP, Vision, Audio',lang:'Python',color:'#3572A5',icon:'🤗'},
  {name:'meta-llama/llama',stars:'60.2k',desc:'Meta\'s open-source large language model family',lang:'Python',color:'#3572A5',icon:'🦙'},
  {name:'AUTOMATIC1111/stable-diffusion-webui',stars:'145k',desc:'Stable Diffusion browser UI for AI image generation',lang:'Python',color:'#3572A5',icon:'🎨'},
  {name:'comfyanonymous/ComfyUI',stars:'68.4k',desc:'Modular node-based AI workflow builder',lang:'Python',color:'#3572A5',icon:'🔧'},
  {name:'dazzablox/ai-swarm-engine',stars:'500',desc:'DAZZABLOX 500-agent swarm orchestration engine',lang:'Python',color:'#3572A5',icon:'⚡'},
];

const VIDEO_ENGINES = [
  {name:'Google Veo 3',provider:'Vertex AI',res:'4K',fps:'120fps',dur:'8s-2min',badge:'BEST QUALITY'},
  {name:'Runway Gen-4',provider:'Runway ML',res:'4K',fps:'60fps',dur:'5-40s',badge:'TRENDING',hot:true},
  {name:'Kling AI 2.0',provider:'Kuaishou',res:'1080p',fps:'30fps',dur:'10-120s'},
  {name:'Pika Labs 2.0',provider:'Pika',res:'1080p',fps:'24fps',dur:'3-15s'},
  {name:'Luma Dream Machine',provider:'Luma AI',res:'1080p',fps:'24fps',dur:'5-30s'},
  {name:'Stable Video 3',provider:'Stability AI',res:'1080p',fps:'30fps',dur:'4-25s'},
];

const CLOUD_SERVICES = [
  {id:'vertex',name:'Vertex AI',desc:'ML Platform',stat:'12 endpoints',icon:'brain'},
  {id:'run',name:'Cloud Run',desc:'Serverless',stat:'8 services',icon:'rocket'},
  {id:'gke',name:'GKE',desc:'Kubernetes',stat:'3 clusters',icon:'server'},
  {id:'bigquery',name:'BigQuery',desc:'Analytics',stat:'42TB data',icon:'database'},
  {id:'storage',name:'Cloud Storage',desc:'Object Store',stat:'128 buckets',icon:'hard-drive'},
  {id:'functions',name:'Functions',desc:'Compute',stat:'56 functions',icon:'zap'},
  {id:'vision',name:'Vision AI',desc:'Image Analysis',stat:'Active',icon:'eye'},
  {id:'video-intel',name:'Video Intel',desc:'Video Analysis',stat:'Active',icon:'video'},
  {id:'speech',name:'Speech AI',desc:'STT & TTS',stat:'Active',icon:'mic'},
  {id:'translate',name:'Translation',desc:'130+ Langs',stat:'Active',icon:'languages'},
  {id:'pubsub',name:'Pub/Sub',desc:'Messaging',stat:'24 topics',icon:'radio'},
  {id:'firestore',name:'Firestore',desc:'NoSQL DB',stat:'8 collections',icon:'flame'},
];

const API_LIST = [
  {name:'Claude API',category:'LLM',endpoint:'api.anthropic.com'},
  {name:'Gemini API',category:'LLM',endpoint:'generativelanguage.googleapis.com'},
  {name:'OpenAI / Codex',category:'LLM',endpoint:'api.openai.com'},
  {name:'Grok API',category:'LLM',endpoint:'api.x.ai'},
  {name:'Llama API',category:'LLM',endpoint:'llama-api.meta.com'},
  {name:'DeepSeek API',category:'LLM',endpoint:'api.deepseek.com'},
  {name:'Firecrawl',category:'Crawl',endpoint:'api.firecrawl.dev'},
  {name:'GitHub API',category:'DevOps',endpoint:'api.github.com'},
  {name:'Google Vision',category:'Vision',endpoint:'vision.googleapis.com'},
  {name:'Google Video',category:'Video',endpoint:'videointelligence.googleapis.com'},
  {name:'Google Speech',category:'Audio',endpoint:'speech.googleapis.com'},
  {name:'Google Translate',category:'NLP',endpoint:'translate.googleapis.com'},
  {name:'Runway ML',category:'Video',endpoint:'api.runwayml.com'},
  {name:'Pika Labs',category:'Video',endpoint:'api.pika.art'},
  {name:'Luma AI',category:'Video',endpoint:'api.lumalabs.ai'},
  {name:'Kling AI',category:'Video',endpoint:'api.klingai.com'},
  {name:'Stable Diffusion',category:'Image',endpoint:'api.stability.ai'},
  {name:'Vertex AI',category:'Cloud',endpoint:'aiplatform.googleapis.com'},
  {name:'BigQuery',category:'Data',endpoint:'bigquery.googleapis.com'},
  {name:'Cloud Run',category:'Deploy',endpoint:'run.googleapis.com'},
];

const AI_MODELS_DATA = [
  {key:'claude',name:'Claude Opus 4',provider:'Anthropic',ctx:'200K',lat:'0.8s',acc:'98%',tags:['Reasoning','Code','Analysis','MCP'],gradient:'claude-gradient',letter:'C'},
  {key:'gemini',name:'Gemini 2.5 Pro',provider:'Google',ctx:'1M',lat:'0.6s',acc:'97%',tags:['Multimodal','Video','Code','Thinking'],gradient:'gemini-gradient',letter:'G'},
  {key:'codex',name:'OpenAI Codex',provider:'OpenAI',ctx:'128K',lat:'1.2s',acc:'96%',tags:['Code Gen','Debug','Refactor','Deploy'],gradient:'codex-gradient',letter:'X'},
  {key:'grok',name:'Grok 3',provider:'xAI',ctx:'256K',lat:'0.5s',acc:'95%',tags:['Real-time','Research','Math','Code'],gradient:'grok-gradient',letter:'Ξ'},
  {key:'llama',name:'Llama 4 Maverick',provider:'Meta',ctx:'1M',lat:'0.7s',acc:'94%',tags:['Open Source','Fine-tune','Deploy'],gradient:'llama-gradient',letter:'🦙'},
  {key:'deepseek',name:'DeepSeek R1',provider:'DeepSeek',ctx:'64K',lat:'2.1s',acc:'97%',tags:['Deep Think','Math','Science','Code'],gradient:'deepseek-gradient',letter:'DS'},
];

const HEALTH_SERVICES = [
  {name:'Claude',ms:82},{name:'Gemini',ms:45},{name:'Codex',ms:120},{name:'Grok',ms:38},
  {name:'Firecrawl',ms:230},{name:'Google Cloud',ms:52},{name:'Runway',ms:340},{name:'GitHub',ms:95},
];

// ==================== AGENTS ====================
let agents = [];
function generateAgents() {
  for (let i = 0; i < 500; i++) {
    agents.push({
      id: `SWRM-${String(i).padStart(4,'0')}`,
      name: `Agent-${CATEGORIES[i%10].charAt(0).toUpperCase()+CATEGORIES[i%10].slice(1)}-${i}`,
      category: CATEGORIES[i % 10],
      model: MODEL_KEYS[i % 6],
      modelName: MODELS[i % 6],
      status: STATUSES[Math.floor(Math.random() * 5)],
      tasksCompleted: Math.floor(Math.random() * 500) + 10,
      uptime: (95 + Math.random() * 5).toFixed(1) + '%',
      performance: (80 + Math.random() * 20).toFixed(0),
      lastAction: 'Initialized',
    });
  }
}

// ==================== BOOT SEQUENCE ====================
function runBootSequence() {
  const overlay = document.getElementById('boot-overlay');
  const bar = document.getElementById('boot-bar');
  const agentCount = document.getElementById('boot-agent-count');
  const linkCount = document.getElementById('boot-link-count');
  const iqCount = document.getElementById('boot-iq');
  const logEl = document.getElementById('boot-log');

  const logMessages = [
    'Initializing neural mesh...',
    'Loading Claude Opus 4 engine...',
    'Loading Gemini 2.5 Pro...',
    'Loading Codex engine...',
    'Loading Grok 3...',
    'Connecting Firecrawl network...',
    'Deploying to Google Cloud...',
    'GitHub repositories linked...',
    'Video AI engines online...',
    'DAZZABLOX gaming agents active...',
    'Swarm intelligence calibrated...',
    '✅ ALL 500 AGENTS ONLINE',
  ];

  let progress = 0;
  const totalDuration = 3500;
  const step = 16;
  let elapsed = 0;

  const interval = setInterval(() => {
    elapsed += step;
    progress = Math.min((elapsed / totalDuration) * 100, 100);
    bar.style.width = progress + '%';

    const agentNum = Math.floor((progress / 100) * 500);
    agentCount.textContent = agentNum;
    linkCount.textContent = Math.floor(agentNum * (agentNum - 1) / 2).toLocaleString();
    iqCount.textContent = Math.floor((progress / 100) * 9999);

    const msgIdx = Math.floor((progress / 100) * logMessages.length);
    if (logEl.children.length < msgIdx + 1 && msgIdx < logMessages.length) {
      const line = document.createElement('div');
      line.className = 'log-line' + (msgIdx === logMessages.length - 1 ? ' success' : '');
      line.textContent = '> ' + logMessages[msgIdx];
      logEl.appendChild(line);
      logEl.scrollTop = logEl.scrollHeight;
    }

    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        overlay.classList.add('fade-out');
        document.getElementById('app').classList.remove('hidden');
        setTimeout(() => { overlay.style.display = 'none'; initApp(); }, 800);
      }, 600);
    }
  }, step);
}

// ==================== PARTICLE SYSTEM ====================
function initParticles() {
  const canvas = document.getElementById('swarm-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  const colors = ['#00e5a0','#0f6fff','#a855f7','#ec4899','#f59e0b'];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 150; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 0.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: Math.random() * 0.5 + 0.1,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = 0.04 * (1 - dist / 120);
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }
  draw();
}

// ==================== TOAST ====================
function showToast(msg, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = msg;
  container.appendChild(toast);
  setTimeout(() => { toast.classList.add('fade-out'); setTimeout(() => toast.remove(), 300); }, 4000);
}

// ==================== CONSOLE LOG ====================
let consoleCount = 0;
function logConsole(msg, level = 'info') {
  const body = document.getElementById('console-body');
  const now = new Date();
  const ts = [now.getHours(),now.getMinutes(),now.getSeconds()].map(n=>String(n).padStart(2,'0')).join(':');
  const line = document.createElement('div');
  line.className = `console-line ${level}`;
  line.innerHTML = `<span class="console-time">${ts}</span><span class="console-level">${level.toUpperCase()}</span><span class="console-msg">${msg}</span>`;
  body.appendChild(line);
  body.scrollTop = body.scrollHeight;
  consoleCount++;
  document.getElementById('console-count').textContent = consoleCount;
}

// ==================== NAVIGATION ====================
function initNavigation() {
  const navItems = document.querySelectorAll('.nav-item[data-view]');
  const views = document.querySelectorAll('.view-section');

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const viewId = item.dataset.view;
      navItems.forEach(n => n.classList.remove('active'));
      item.classList.add('active');
      views.forEach(v => { v.classList.remove('active'); v.classList.toggle('active', v.id === `view-${viewId}`); });
      animateCounters();
      logConsole(`Switched to ${viewId} view`);
    });
  });

  document.getElementById('sidebar-toggle').addEventListener('click', () => {
    document.getElementById('app').classList.toggle('sidebar-collapsed');
  });

  document.getElementById('ai-panel-toggle').addEventListener('click', () => {
    document.getElementById('app').classList.toggle('panel-open');
  });

  document.getElementById('console-toggle').addEventListener('click', () => {
    document.getElementById('console-panel').classList.toggle('expanded');
  });
}

// ==================== COUNTER ANIMATION ====================
function animateCounters() {
  document.querySelectorAll('.counter').forEach(el => {
    const target = parseInt(el.dataset.target);
    if (!target || el.dataset.animated === 'true') return;
    el.dataset.animated = 'true';
    let current = 0;
    const duration = 1500;
    const startTime = performance.now();
    
    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      current = Math.floor(eased * target);
      el.textContent = current.toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

// ==================== CLUSTER VISUALIZATION ====================
function initClusterViz() {
  const container = document.getElementById('cluster-viz');
  if (!container) return;
  const canvas = document.createElement('canvas');
  container.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  function resize() { canvas.width = container.clientWidth; canvas.height = container.clientHeight; }
  resize();
  window.addEventListener('resize', resize);

  const dots = agents.map((a, i) => {
    const angle = (i / 500) * Math.PI * 2 + Math.random() * 0.5;
    const radius = 40 + Math.random() * (Math.min(canvas.width, canvas.height) / 2 - 60);
    return {
      x: canvas.width / 2 + Math.cos(angle) * radius,
      y: canvas.height / 2 + Math.sin(angle) * radius,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      agent: a,
    };
  });

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    dots.forEach(d => {
      d.x += d.vx; d.y += d.vy;
      if (d.x < 10 || d.x > canvas.width - 10) d.vx *= -1;
      if (d.y < 10 || d.y > canvas.height - 10) d.vy *= -1;
      ctx.beginPath();
      ctx.arc(d.x, d.y, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = STATUS_COLORS[d.agent.status] || '#00e5a0';
      ctx.globalAlpha = 0.7;
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }
  draw();
}

// ==================== DASHBOARD DATA ====================
function renderCategoryList() {
  const container = document.getElementById('category-list');
  if (!container) return;
  container.innerHTML = '';
  CATEGORIES.forEach(cat => {
    const count = agents.filter(a => a.category === cat).length;
    const color = CATEGORY_COLORS[cat];
    container.innerHTML += `
      <div class="category-item">
        <span class="category-name">${cat}</span>
        <div class="category-bar"><div class="category-bar-fill" style="width:${count/5}%;background:${color}"></div></div>
        <span class="category-count">${count}</span>
      </div>`;
  });
}

function renderTopAgents() {
  const container = document.getElementById('top-agents-list');
  if (!container) return;
  const sorted = [...agents].sort((a, b) => b.tasksCompleted - a.tasksCompleted).slice(0, 10);
  container.innerHTML = sorted.map((a, i) => `
    <div class="top-agent">
      <span class="top-agent-rank">#${i + 1}</span>
      <span class="top-agent-name">${a.name}</span>
      <span class="top-agent-score">${a.tasksCompleted} tasks</span>
    </div>`).join('');
}

function renderHealthGrid() {
  const container = document.getElementById('health-grid');
  if (!container) return;
  container.innerHTML = HEALTH_SERVICES.map(s => `
    <div class="health-item">
      <span class="health-dot green"></span>
      <span class="health-name">${s.name}</span>
      <span class="health-ms">${s.ms}ms</span>
    </div>`).join('');
}

const feedActions = [
  'completed code review','generated 4K video clip','crawled 50 pages','analyzed market data',
  'deployed microservice','optimized database query','trained ML model','validated security scan',
  'processed image batch','translated 1000 documents','generated game odds','synced cloud data',
  'refactored API endpoint','published research summary','rendered 3D animation','built CI/CD pipeline',
];

function addFeedItem() {
  const container = document.getElementById('feed-stream');
  if (!container) return;
  const agent = agents[Math.floor(Math.random() * agents.length)];
  const action = feedActions[Math.floor(Math.random() * feedActions.length)];
  const now = new Date();
  const ts = [now.getHours(),now.getMinutes(),now.getSeconds()].map(n=>String(n).padStart(2,'0')).join(':');
  const item = document.createElement('div');
  item.className = 'feed-item';
  item.innerHTML = `<span class="feed-time">${ts}</span><span class="feed-agent">${agent.id}</span><span class="feed-action">${action}</span>`;
  container.insertBefore(item, container.firstChild);
  if (container.children.length > 40) container.lastChild.remove();
}

// ==================== SWARM GRID ====================
function renderSwarmGrid(filter = 'all') {
  const container = document.getElementById('swarm-grid');
  if (!container) return;
  container.innerHTML = '';
  const filtered = filter === 'all' ? agents : agents.filter(a => a.category === filter);
  filtered.forEach(a => {
    const cell = document.createElement('div');
    cell.className = 'swarm-cell';
    cell.dataset.status = a.status;
    cell.dataset.id = a.id;
    cell.title = `${a.id} | ${a.category} | ${a.status}`;
    cell.textContent = a.id.slice(-3);
    cell.addEventListener('click', () => showAgentDetail(a));
    container.appendChild(cell);
  });
}

function showAgentDetail(agent) {
  const panel = document.getElementById('agent-detail');
  const body = document.getElementById('agent-detail-body');
  panel.classList.remove('hidden');
  body.innerHTML = `
    <div style="text-align:center;margin-bottom:20px">
      <div style="width:64px;height:64px;border-radius:16px;background:${STATUS_COLORS[agent.status]};margin:0 auto 12px;display:flex;align-items:center;justify-content:center;font-size:1.5rem;opacity:0.8">🤖</div>
      <h2 style="font-size:1.1rem">${agent.name}</h2>
      <p style="color:var(--text-muted);font-size:0.8rem">${agent.id}</p>
    </div>
    <div class="glass-card" style="padding:16px;margin-bottom:12px">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <div><span style="font-size:0.65rem;color:var(--text-muted)">CATEGORY</span><br><strong style="text-transform:capitalize">${agent.category}</strong></div>
        <div><span style="font-size:0.65rem;color:var(--text-muted)">MODEL</span><br><strong>${agent.modelName}</strong></div>
        <div><span style="font-size:0.65rem;color:var(--text-muted)">STATUS</span><br><strong style="color:${STATUS_COLORS[agent.status]};text-transform:capitalize">${agent.status}</strong></div>
        <div><span style="font-size:0.65rem;color:var(--text-muted)">TASKS</span><br><strong>${agent.tasksCompleted}</strong></div>
        <div><span style="font-size:0.65rem;color:var(--text-muted)">UPTIME</span><br><strong>${agent.uptime}</strong></div>
        <div><span style="font-size:0.65rem;color:var(--text-muted)">PERFORMANCE</span><br><strong>${agent.performance}%</strong></div>
      </div>
    </div>
    <button class="btn-primary btn-block" onclick="showToast('Task deployed to ${agent.id}','success')"><i data-lucide="send"></i> Deploy Task</button>
  `;
  lucide.createIcons();
}

function initSwarmFilters() {
  document.querySelectorAll('.swarm-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.swarm-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderSwarmGrid(btn.dataset.filter);
    });
  });
  document.getElementById('close-agent-detail')?.addEventListener('click', () => {
    document.getElementById('agent-detail').classList.add('hidden');
  });
}

// ==================== AI MODELS ====================
function renderAIModels() {
  const container = document.getElementById('ai-model-grid');
  if (!container) return;
  container.innerHTML = AI_MODELS_DATA.map(m => `
    <div class="ai-model-card glass-card" data-model="${m.key}">
      <div class="model-card-header">
        <div class="model-icon ${m.gradient}">${m.letter}</div>
        <div class="model-info"><h3>${m.name}</h3><p>${m.provider}</p></div>
        <span class="model-status online">Online</span>
      </div>
      <div class="model-stats-row">
        <div class="model-stat"><span class="stat-num">${m.ctx}</span><span class="stat-lbl">Context</span></div>
        <div class="model-stat"><span class="stat-num">${m.lat}</span><span class="stat-lbl">Latency</span></div>
        <div class="model-stat"><span class="stat-num">${m.acc}</span><span class="stat-lbl">Accuracy</span></div>
      </div>
      <div class="model-tasks">${m.tags.map(t=>`<span class="task-tag">${t}</span>`).join('')}</div>
      <button class="btn-primary btn-block" onclick="launchAgents('${m.name}')">Launch 50 Agents</button>
    </div>`).join('');
}

function launchAgents(model) {
  showToast(`🚀 Deploying 50 agents on ${model}...`, 'success');
  logConsole(`Deployed 50 agents on ${model}`, 'success');
}

// ==================== GITHUB REPOS ====================
function renderGitHubRepos() {
  const container = document.getElementById('github-repos');
  if (!container) return;
  container.innerHTML = GITHUB_REPOS.map(r => `
    <div class="glass-card repo-card" onclick="window.open('https://github.com/${r.name}','_blank')">
      <div class="repo-header">
        <div class="repo-icon">${r.icon}</div>
        <span class="repo-name">${r.name.split('/')[1]}</span>
        <span class="repo-stars">⭐ ${r.stars}</span>
      </div>
      <p class="repo-desc">${r.desc}</p>
      <div class="repo-meta">
        <span><span class="repo-lang-dot" style="background:${r.color}"></span>${r.lang}</span>
        <span>by ${r.name.split('/')[0]}</span>
      </div>
    </div>`).join('');
}

// ==================== VIDEO ENGINES ====================
function renderVideoEngines() {
  const container = document.getElementById('video-engines-grid');
  if (!container) return;
  container.innerHTML = VIDEO_ENGINES.map(e => `
    <div class="video-engine-card glass-card">
      ${e.badge ? `<div class="engine-badge${e.hot?' hot':''}">${e.badge}</div>` : ''}
      <h3>${e.name}</h3><p>${e.provider}</p>
      <div class="engine-specs"><span>${e.res}</span><span>${e.fps}</span><span>${e.dur}</span></div>
    </div>`).join('');
}

// ==================== GOOGLE CLOUD ====================
function renderCloudServices() {
  const container = document.getElementById('cloud-services-grid');
  if (!container) return;
  container.innerHTML = CLOUD_SERVICES.map(s => `
    <div class="cloud-mega-card glass-card">
      <div class="cloud-mega-icon"><i data-lucide="${s.icon}"></i></div>
      <h3>${s.name}</h3><p>${s.desc}</p>
      <span class="cloud-stat">${s.stat}</span>
    </div>`).join('');
}

function initCloudCLI() {
  document.querySelectorAll('.cli-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = document.getElementById('cloud-cli-input');
      if (input) input.value = btn.dataset.cmd;
    });
  });
  document.getElementById('cloud-cli-run')?.addEventListener('click', () => {
    const input = document.getElementById('cloud-cli-input');
    const output = document.getElementById('cloud-cli-output');
    if (!input || !output) return;
    const cmd = input.value;
    if (!cmd) return;
    const ts = new Date().toTimeString().slice(0, 8);
    output.innerHTML += `<div class="cli-line"><span class="cli-ts">${ts}</span> <span style="color:var(--secondary)">❯</span> ${cmd}</div>`;
    setTimeout(() => {
      output.innerHTML += `<div class="cli-line"><span class="cli-ts">${ts}</span> <span class="cli-ok">✓</span> Command executed successfully</div>`;
      output.scrollTop = output.scrollHeight;
    }, 800);
    logConsole(`Cloud CLI: ${cmd}`);
  });
}

// ==================== API REGISTRY ====================
function renderAPIRegistry() {
  const container = document.getElementById('api-registry');
  if (!container) return;
  container.innerHTML = API_LIST.map(a => `
    <div class="glass-card api-card">
      <div class="api-card-header"><span class="api-dot"></span><span class="api-name">${a.name}</span></div>
      <div class="api-category">${a.category}</div>
      <div class="api-endpoint">${a.endpoint}</div>
    </div>`).join('');
}

// ==================== SETTINGS ====================
function renderSettings() {
  const container = document.getElementById('key-entries');
  if (!container) return;
  const keys = ['Claude API|sk-ant-...','Gemini API|AIza...','OpenAI/Codex|sk-...','Firecrawl|fc-...','Google Cloud|project-id','Runway ML|rw-...','GitHub PAT|ghp_...','Grok/xAI|xai-...'];
  container.innerHTML = keys.map(k => {
    const [name, ph] = k.split('|');
    return `<div class="key-entry"><label>${name}</label><input type="password" class="input-field" placeholder="${ph}"><button class="btn-icon" onclick="this.previousElementSibling.type=this.previousElementSibling.type==='password'?'text':'password'"><i data-lucide="eye"></i></button></div>`;
  }).join('');
}

// ==================== ORCHESTRATOR ====================
function initOrchestrator() {
  const templates = {
    'tmpl-cicd': [
      {type:'code',name:'Code Agent',x:60,y:80,icon:'code-2'},
      {type:'code',name:'Test Agent',x:280,y:80,icon:'bug'},
      {type:'deploy',name:'Deploy Agent',x:500,y:80,icon:'rocket'},
    ],
    'tmpl-content': [
      {type:'llm',name:'Research Agent',x:60,y:80,icon:'search'},
      {type:'llm',name:'Writer Agent',x:280,y:80,icon:'pen-tool'},
      {type:'llm',name:'Editor Agent',x:500,y:80,icon:'check-circle'},
    ],
    'tmpl-gaming': [
      {type:'data',name:'Data Agent',x:60,y:80,icon:'database'},
      {type:'gaming',name:'Gaming Agent',x:280,y:80,icon:'gamepad-2'},
      {type:'security',name:'Security Agent',x:500,y:80,icon:'shield'},
    ],
  };

  Object.keys(templates).forEach(id => {
    document.getElementById(id)?.addEventListener('click', () => {
      const canvas = document.getElementById('orch-canvas-content');
      if (!canvas) return;
      canvas.innerHTML = '';
      const nodes = templates[id];
      nodes.forEach((n, i) => {
        const node = document.createElement('div');
        node.className = 'orch-node';
        node.style.left = n.x + 'px';
        node.style.top = n.y + 'px';
        node.innerHTML = `<i data-lucide="${n.icon}"></i><span>${n.name}</span>`;
        canvas.appendChild(node);

        if (i < nodes.length - 1) {
          const arrow = document.createElement('div');
          arrow.className = 'orch-arrow';
          arrow.style.cssText = `left:${n.x + 140}px;top:${n.y + 16}px;width:${nodes[i+1].x - n.x - 140}px;height:2px;background:linear-gradient(90deg,var(--secondary),var(--primary));`;
          canvas.appendChild(arrow);
        }
      });
      lucide.createIcons();
      showToast('Workflow template loaded', 'success');
      logConsole(`Loaded orchestrator template: ${id}`);
    });
  });
}

// ==================== CHAT ====================
function initChat() {
  const responses = [
    "I've analyzed the data across all 500 agents. The swarm consensus indicates optimal performance with the current configuration. Shall I deploy additional agents to the bottleneck areas?",
    "Running distributed analysis... The DAZZABLOX gaming engines show 99.97% fairness scores. Cross-market odds recalculation is operating within expected parameters. All 247 Keno agents and 253 CrossLotto agents are performing optimally.",
    "Swarm intelligence report: 12,847 tasks completed this hour. Token usage is 42M/day across 6 model providers. I recommend scaling the Codex agents for the upcoming deployment cycle.",
    "I've coordinated with the Firecrawl agents to extract structured data from 500 pages. The results are being processed by the analytics cluster. ETA: 2 minutes.",
    "The Google Cloud infrastructure is running at 99.9% uptime. All 12 Cloud Run instances are healthy. Vertex AI endpoints are responding within 45ms latency.",
  ];

  function handleChat(inputId, messagesId) {
    const input = document.getElementById(inputId);
    const messages = document.getElementById(messagesId);
    if (!input || !messages) return;

    function send() {
      const text = input.value.trim();
      if (!text) return;
      
      const welcome = messages.querySelector('.chat-welcome-swarm, .chat-welcome');
      if (welcome) welcome.remove();

      const userMsg = document.createElement('div');
      userMsg.className = 'chat-msg user';
      userMsg.innerHTML = `<div class="chat-msg-header">👤 Commander</div><div class="chat-msg-body">${text}</div>`;
      messages.appendChild(userMsg);
      input.value = '';

      setTimeout(() => {
        const aiMsg = document.createElement('div');
        aiMsg.className = 'chat-msg ai';
        const resp = responses[Math.floor(Math.random() * responses.length)];
        aiMsg.innerHTML = `<div class="chat-msg-header">🧠 Swarm AI</div><div class="chat-msg-body">${resp}</div>`;
        messages.appendChild(aiMsg);
        messages.scrollTop = messages.scrollHeight;
      }, 1000 + Math.random() * 1000);

      messages.scrollTop = messages.scrollHeight;
    }

    input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
  }

  handleChat('swarm-prompt', 'multi-chat-messages');
  handleChat('panel-input', 'panel-messages');

  document.getElementById('swarm-send')?.addEventListener('click', () => {
    const input = document.getElementById('swarm-prompt');
    if (input) { input.dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter'})); }
  });
  document.getElementById('panel-send')?.addEventListener('click', () => {
    const input = document.getElementById('panel-input');
    if (input) { input.dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter'})); }
  });
}

// ==================== ANALYTICS CHARTS ====================
function renderCharts() {
  // Activity Bar Chart
  renderBarChart('chart-activity', 24, i => 200 + Math.random() * 300, '#00e5a0', '#0f6fff');
  // Token Donut
  renderDonutChart('chart-tokens', ['Claude','Gemini','Codex','Grok','Llama','DeepSeek'], [30,25,18,12,10,5], ['#f59e0b','#0f6fff','#10b981','#a855f7','#ec4899','#0ea5e9']);
  // Task Line Chart
  renderLineChart('chart-tasks', 24, i => 60 + Math.sin(i * 0.5) * 20 + Math.random() * 15, '#a855f7');
  // Latency Bars
  renderHorizontalBars('chart-latency', HEALTH_SERVICES.map(s=>s.name), HEALTH_SERVICES.map(s=>s.ms), 400);
}

function renderBarChart(containerId, count, valueFn, color1, color2) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const canvas = document.createElement('canvas');
  container.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  canvas.width = container.clientWidth;
  canvas.height = container.clientHeight;
  const w = canvas.width, h = canvas.height;
  const barW = (w - 40) / count;
  const maxVal = 500;

  for (let i = 0; i < count; i++) {
    const val = valueFn(i);
    const barH = (val / maxVal) * (h - 30);
    const gradient = ctx.createLinearGradient(0, h - barH, 0, h);
    gradient.addColorStop(0, color1);
    gradient.addColorStop(1, color2);
    ctx.fillStyle = gradient;
    ctx.globalAlpha = 0.7;
    ctx.fillRect(20 + i * barW + 2, h - barH - 10, barW - 4, barH);
  }
  ctx.globalAlpha = 1;
}

function renderDonutChart(containerId, labels, values, colors) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const canvas = document.createElement('canvas');
  container.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  canvas.width = container.clientWidth;
  canvas.height = container.clientHeight;
  const cx = canvas.width / 2, cy = canvas.height / 2;
  const r = Math.min(cx, cy) - 30;
  const total = values.reduce((a, b) => a + b, 0);
  let angle = -Math.PI / 2;

  values.forEach((v, i) => {
    const slice = (v / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, angle, angle + slice);
    ctx.arc(cx, cy, r * 0.6, angle + slice, angle, true);
    ctx.closePath();
    ctx.fillStyle = colors[i];
    ctx.globalAlpha = 0.8;
    ctx.fill();
    angle += slice;
  });

  ctx.globalAlpha = 1;
  ctx.fillStyle = '#e8eaf2';
  ctx.font = '12px Inter';
  ctx.textAlign = 'left';
  labels.forEach((l, i) => {
    const y = 20 + i * 18;
    ctx.fillStyle = colors[i];
    ctx.fillRect(10, y - 6, 10, 10);
    ctx.fillStyle = '#9a9ca4';
    ctx.fillText(`${l} (${values[i]}%)`, 26, y + 3);
  });
}

function renderLineChart(containerId, count, valueFn, color) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const canvas = document.createElement('canvas');
  container.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  canvas.width = container.clientWidth;
  canvas.height = container.clientHeight;
  const w = canvas.width, h = canvas.height;
  const stepX = (w - 40) / (count - 1);

  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.8;
  for (let i = 0; i < count; i++) {
    const x = 20 + i * stepX;
    const y = h - 20 - (valueFn(i) / 100) * (h - 40);
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.stroke();

  const gradient = ctx.createLinearGradient(0, 0, 0, h);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, 'transparent');
  ctx.lineTo(20 + (count - 1) * stepX, h - 20);
  ctx.lineTo(20, h - 20);
  ctx.closePath();
  ctx.fillStyle = gradient;
  ctx.globalAlpha = 0.1;
  ctx.fill();
  ctx.globalAlpha = 1;
}

function renderHorizontalBars(containerId, labels, values, maxVal) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const canvas = document.createElement('canvas');
  container.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  canvas.width = container.clientWidth;
  canvas.height = container.clientHeight;
  const h = canvas.height, w = canvas.width;
  const barH = (h - 20) / labels.length;
  const colors = ['#00e5a0','#0f6fff','#a855f7','#f59e0b','#ec4899','#06b6d4','#ef4444','#8b5cf6'];

  labels.forEach((l, i) => {
    const barW = (values[i] / maxVal) * (w - 120);
    const y = 10 + i * barH;
    ctx.fillStyle = '#5a5d6b';
    ctx.font = '11px Inter';
    ctx.textAlign = 'right';
    ctx.fillText(l, 70, y + barH / 2 + 4);
    ctx.fillStyle = colors[i % colors.length];
    ctx.globalAlpha = 0.6;
    ctx.fillRect(80, y + 4, barW, barH - 10);
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#9a9ca4';
    ctx.textAlign = 'left';
    ctx.font = '10px JetBrains Mono';
    ctx.fillText(values[i] + 'ms', 80 + barW + 6, y + barH / 2 + 4);
  });
}

// ==================== SYSTEM METRICS ====================
function updateMetrics() {
  setInterval(() => {
    const cpu = document.getElementById('cpu-metric');
    const mem = document.getElementById('mem-metric');
    if (cpu) cpu.textContent = (15 + Math.random() * 20).toFixed(0) + '%';
    if (mem) mem.textContent = (7 + Math.random() * 3).toFixed(1) + 'GB';
  }, 3000);
}

// ==================== AGENT STATUS SIMULATION ====================
function simulateAgentActivity() {
  setInterval(() => {
    for (let i = 0; i < 20; i++) {
      const idx = Math.floor(Math.random() * agents.length);
      agents[idx].status = STATUSES[Math.floor(Math.random() * STATUSES.length)];
      agents[idx].tasksCompleted += Math.floor(Math.random() * 3);
    }
    // Update visible swarm cells
    document.querySelectorAll('.swarm-cell').forEach(cell => {
      const agent = agents.find(a => a.id === cell.dataset.id);
      if (agent) cell.dataset.status = agent.status;
    });
  }, 2000);
}

// ==================== VIDEO GEN HANDLER ====================
function initVideoGen() {
  document.getElementById('video-gen-btn')?.addEventListener('click', () => {
    const prompt = document.getElementById('video-prompt')?.value;
    if (!prompt) { showToast('Please enter a video prompt', 'warning'); return; }
    showToast('🎬 Deploying 10 agents for video generation...', 'info');
    logConsole('Video generation started', 'info');
    setTimeout(() => showToast('🎬 Video generation in progress...', 'info'), 2000);
    setTimeout(() => showToast('✅ Video generated successfully!', 'success'), 6000);
  });
}

// ==================== FIRECRAWL ====================
function initFirecrawl() {
  document.getElementById('fc-start')?.addEventListener('click', () => {
    const url = document.getElementById('fc-url')?.value;
    if (!url) { showToast('Please enter a URL', 'warning'); return; }
    showToast(`🔥 Deploying crawl agents to ${url}...`, 'info');
    logConsole(`Firecrawl started: ${url}`);
    const feed = document.getElementById('crawl-live-feed');
    if (feed) {
      feed.innerHTML = '';
      let pages = 0;
      const interval = setInterval(() => {
        pages++;
        const item = document.createElement('div');
        item.className = 'feed-item';
        item.innerHTML = `<span class="feed-time">${new Date().toTimeString().slice(0,8)}</span><span class="feed-agent">Crawl-${String(pages).padStart(3,'0')}</span><span class="feed-action">Page ${pages} extracted</span>`;
        feed.insertBefore(item, feed.firstChild);
        if (pages >= 20) { clearInterval(interval); showToast('✅ Crawl complete — 20 pages extracted', 'success'); }
      }, 500);
    }
  });
}

// ==================== INIT APP ====================
function initApp() {
  generateAgents();
  initParticles();
  initNavigation();
  animateCounters();

  // Dashboard
  renderCategoryList();
  renderTopAgents();
  renderHealthGrid();
  initClusterViz();

  // Swarm Grid
  renderSwarmGrid();
  initSwarmFilters();

  // AI Models
  renderAIModels();

  // Other sections
  renderGitHubRepos();
  renderVideoEngines();
  renderCloudServices();
  renderAPIRegistry();
  renderSettings();
  renderCharts();

  // Interactive
  initCloudCLI();
  initOrchestrator();
  initChat();
  initVideoGen();
  initFirecrawl();

  // Live updates
  updateMetrics();
  simulateAgentActivity();
  setInterval(addFeedItem, 1500);

  // Lucide icons
  lucide.createIcons();

  // Welcome toasts
  setTimeout(() => showToast('⚡ 500 agents online and operational', 'success'), 500);
  setTimeout(() => showToast('🌐 Connected to Ai-dazzablox.online', 'info'), 1500);
  setTimeout(() => logConsole('All systems operational — Swarm IQ: 9999', 'success'), 2000);
}

// ==================== START ====================
document.addEventListener('DOMContentLoaded', () => {
  runBootSequence();
});
