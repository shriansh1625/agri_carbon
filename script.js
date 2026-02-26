/* ═══════════════════════════════════════════════════════════ */
/* AGRI-CARBON NEXUS — Advanced Interactive Script             */
/* ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── LOADER ── */
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    initAllAnimations();
    // Refresh AOS after loader hides and layout settles
    setTimeout(() => AOS.refresh(), 200);
  }, 2400);
  document.body.style.overflow = 'hidden';

  /* ── AOS INIT ── */
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
      disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    });
  }

  /* ── TYPED.JS (with fallback) ── */
  function initTyped() {
    const el = document.getElementById('typed-output');
    if (!el) return;
    if (typeof Typed !== 'undefined') {
      new Typed('#typed-output', {
        strings: [
          'Carbon Credits via AI Satellite Verification',
          '"Uber-for-Stubble" Logistics Network',
          'USSD/IVR Access — Works on Any Phone',
          'Blockchain-Backed MRV for CCTS Compliance',
          'Circular Economy: Waste → Compost → Soil Carbon',
          '₹150–200/quintal Direct Farmer Income',
          'Net Zero 2070 Alignment'
        ],
        typeSpeed: 35,
        backSpeed: 20,
        backDelay: 2200,
        loop: true,
        showCursor: true,
        cursorChar: '▋',
      });
    } else {
      // Fallback: simple rotating text if Typed.js fails to load
      const strings = [
        'Carbon Credits via AI Satellite Verification',
        '"Uber-for-Stubble" Logistics Network',
        'USSD/IVR Access — Works on Any Phone',
        'Blockchain-Backed MRV for CCTS Compliance',
        'Circular Economy: Waste → Compost → Soil Carbon',
      ];
      let idx = 0;
      el.textContent = strings[0];
      setInterval(() => {
        idx = (idx + 1) % strings.length;
        el.style.opacity = '0';
        setTimeout(() => { el.textContent = strings[idx]; el.style.opacity = '1'; }, 400);
      }, 3500);
    }
  }
  initTyped();

  /* ═══════════════════════════════════════════ */
  /* THREE.JS HERO BACKGROUND                    */
  /* ═══════════════════════════════════════════ */
  function initHeroCanvas() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Particles
    const particleCount = 1200;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    const palette = [
      new THREE.Color(0x22c55e),
      new THREE.Color(0xeab308),
      new THREE.Color(0x3b82f6),
      new THREE.Color(0xa855f7),
      new THREE.Color(0x06b6d4),
    ];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20 - 5;
      const color = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3]     = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
      sizes[i] = Math.random() * 2.5 + 0.5;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const material = new THREE.PointsMaterial({
      size: 1.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Wireframe Torus
    const torusGeo = new THREE.TorusGeometry(4, 1.2, 16, 50);
    const torusMat = new THREE.MeshBasicMaterial({ color: 0x22c55e, wireframe: true, transparent: true, opacity: 0.04 });
    const torus = new THREE.Mesh(torusGeo, torusMat);
    torus.position.set(6, 2, -10);
    scene.add(torus);

    // Wireframe Icosahedron
    const icoGeo = new THREE.IcosahedronGeometry(3, 1);
    const icoMat = new THREE.MeshBasicMaterial({ color: 0x3b82f6, wireframe: true, transparent: true, opacity: 0.03 });
    const ico = new THREE.Mesh(icoGeo, icoMat);
    ico.position.set(-6, -3, -12);
    scene.add(ico);

    camera.position.z = 8;

    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    function animate() {
      requestAnimationFrame(animate);
      const t = Date.now() * 0.0005;
      particles.rotation.y = t * 0.15 + mouseX * 0.08;
      particles.rotation.x = mouseY * 0.05;
      torus.rotation.x = t * 0.3;
      torus.rotation.y = t * 0.2;
      ico.rotation.x = -t * 0.2;
      ico.rotation.y = t * 0.15;
      camera.position.x += (mouseX * 0.8 - camera.position.x) * 0.02;
      camera.position.y += (-mouseY * 0.4 - camera.position.y) * 0.02;
      camera.lookAt(scene.position);
      renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  /* ═══════════════════════════════════════════ */
  /* CURSOR FOLLOWER                              */
  /* ═══════════════════════════════════════════ */
  function initCursorFollower() {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;

    let px = -100, py = -100, rx = -100, ry = -100;

    document.addEventListener('mousemove', (e) => {
      px = e.clientX; py = e.clientY;
    });

    function loop() {
      rx += (px - rx) * 0.12;
      ry += (py - ry) * 0.12;
      dot.style.left = px + 'px';
      dot.style.top = py + 'px';
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      requestAnimationFrame(loop);
    }
    loop();

    const interactives = document.querySelectorAll('a, button, .tilt-card, .magnetic-btn, .bento-item, .nav-pill, .arch-chip');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('hovering'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hovering'));
    });
  }

  /* ═══════════════════════════════════════════ */
  /* SCROLL PROGRESS BAR                          */
  /* ═══════════════════════════════════════════ */
  function initScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) * 100;
      bar.style.width = scrolled + '%';
    }, { passive: true });
  }

  /* ═══════════════════════════════════════════ */
  /* NAVBAR SCROLL                                */
  /* ═══════════════════════════════════════════ */
  function initNavbarScroll() {
    const nav = document.getElementById('navbar');
    if (!nav) return;
    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  /* ═══════════════════════════════════════════ */
  /* MOBILE MENU                                  */
  /* ═══════════════════════════════════════════ */
  function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    if (!btn || !menu) return;
    const hamburger = btn.querySelector('.hamburger');

    btn.addEventListener('click', () => {
      menu.classList.toggle('hidden');
      hamburger.classList.toggle('active');
    });

    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.add('hidden');
        hamburger.classList.remove('active');
      });
    });
  }

  /* ═══════════════════════════════════════════ */
  /* COUNTER ANIMATIONS                           */
  /* ═══════════════════════════════════════════ */
  function initCounters() {
    const counters = document.querySelectorAll('.counter-up');
    if (!counters.length) return;

    const animateCounter = (el) => {
      const target = parseInt(el.getAttribute('data-target'));
      if (isNaN(target)) return;
      const duration = 2000;
      const start = performance.now();

      function step(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target.toLocaleString();
      }
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    counters.forEach(c => observer.observe(c));
  }

  /* ═══════════════════════════════════════════ */
  /* TILT CARD EFFECT                             */
  /* ═══════════════════════════════════════════ */
  function initTiltCards() {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    document.querySelectorAll('.tilt-card').forEach(card => {
      const inner = card.querySelector('.tilt-card-inner');
      if (!inner) return;

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotateX = (0.5 - y) * 12;
        const rotateY = (x - 0.5) * 12;
        inner.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02,1.02,1.02)`;
      });

      card.addEventListener('mouseleave', () => {
        inner.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale3d(1,1,1)';
      });
    });
  }

  /* ═══════════════════════════════════════════ */
  /* MAGNETIC BUTTONS                             */
  /* ═══════════════════════════════════════════ */
  function initMagneticButtons() {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    document.querySelectorAll('.magnetic-btn').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        btn.style.transform = `translate(${dx * 0.2}px, ${dy * 0.2}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0, 0)';
      });
    });
  }

  /* ═══════════════════════════════════════════ */
  /* GSAP SCROLL ANIMATIONS                       */
  /* ═══════════════════════════════════════════ */
  function initGSAPAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    // Hero entrance (delays relative to initAllAnimations call, after loader)
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }});
      tl.from('.hero-badge', { y: 30, opacity: 0, duration: 0.8 }, 0.1)
        .from('.hero-title', { y: 60, opacity: 0, duration: 1 }, 0.3)
        .from('.hero-stats', { y: 40, opacity: 0, duration: 0.8 }, 0.7)
        .from('.hero-cta', { y: 40, opacity: 0, duration: 0.8 }, 1.0)
        .from('.scroll-cue', { y: 20, opacity: 0, duration: 0.6 }, 1.3);
    }

    // Pipeline fill
    const pipelineFill = document.getElementById('pipeline-fill');
    if (pipelineFill) {
      gsap.to(pipelineFill, {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: '.pipeline-container',
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 1,
        }
      });
    }

    // Section headings parallax
    document.querySelectorAll('section h2').forEach(h2 => {
      gsap.from(h2, {
        scrollTrigger: { trigger: h2, start: 'top 85%', toggleActions: 'play none none none' },
        y: 40, opacity: 0, duration: 1, ease: 'power3.out'
      });
    });

    // Parallax floating blobs
    document.querySelectorAll('.absolute.rounded-full[class*="blur"]').forEach(blob => {
      gsap.to(blob, {
        y: -60,
        scrollTrigger: {
          trigger: blob.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2,
        }
      });
    });

    // AI terminal lines — trigger on scroll into view
    const aiTerminal = document.querySelector('.ai-terminal-body');
    if (aiTerminal) {
      const lines = aiTerminal.querySelectorAll('.ai-line');
      lines.forEach(l => { l.style.animation = 'none'; l.style.opacity = '0'; l.style.transform = 'translateY(4px)'; });
      ScrollTrigger.create({
        trigger: aiTerminal,
        start: 'top 75%',
        once: true,
        onEnter: () => {
          lines.forEach((line, i) => {
            gsap.to(line, { opacity: 1, y: 0, duration: 0.3, delay: i * 0.25, ease: 'power2.out' });
          });
        }
      });
    }
  }

  /* ═══════════════════════════════════════════ */
  /* CHART.JS                                     */
  /* ═══════════════════════════════════════════ */
  function initCharts() {
    if (typeof Chart === 'undefined') return;

    Chart.defaults.color = 'rgba(255,255,255,0.3)';
    Chart.defaults.borderColor = 'rgba(255,255,255,0.04)';
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.font.size = 11;

    // Burning vs Intercepted line chart
    const burningCtx = document.getElementById('chart-burning');
    if (burningCtx) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            new Chart(burningCtx, {
              type: 'line',
              data: {
                labels: ['Oct W1','Oct W2','Oct W3','Oct W4','Nov W1','Nov W2','Nov W3','Nov W4'],
                datasets: [
                  {
                    label: 'Burning Events',
                    data: [1200, 2800, 5500, 8200, 9800, 7600, 4200, 1800],
                    borderColor: 'rgba(239,68,68,0.7)',
                    backgroundColor: 'rgba(239,68,68,0.05)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 3,
                    pointBackgroundColor: '#ef4444',
                  },
                  {
                    label: 'Intercepted (ACN)',
                    data: [200, 800, 2200, 4100, 5800, 5200, 3600, 1500],
                    borderColor: 'rgba(34,197,94,0.7)',
                    backgroundColor: 'rgba(34,197,94,0.05)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 3,
                    pointBackgroundColor: '#22c55e',
                  }
                ]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { intersect: false, mode: 'index' },
                plugins: {
                  legend: { position: 'bottom', labels: { usePointStyle: true, padding: 15 }},
                  tooltip: { backgroundColor: 'rgba(0,0,0,0.8)', padding: 12, cornerRadius: 10, titleFont: { weight: '600' }}
                },
                scales: {
                  x: { grid: { display: false }},
                  y: { grid: { color: 'rgba(255,255,255,0.03)' }, ticks: { callback: v => v >= 1000 ? (v / 1000) + 'K' : v }}
                },
                animation: { duration: 2000, easing: 'easeOutQuart' }
              }
            });
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });
      observer.observe(burningCtx);
    }

    // Credits by district bar chart
    const creditsCtx = document.getElementById('chart-credits');
    if (creditsCtx) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            new Chart(creditsCtx, {
              type: 'bar',
              data: {
                labels: ['Ludhiana','Patiala','Amritsar','Karnal','Hisar','Panipat'],
                datasets: [{
                  label: 'Carbon Credits Minted',
                  data: [2100, 1800, 1450, 1200, 980, 870],
                  backgroundColor: [
                    'rgba(34,197,94,0.6)',
                    'rgba(59,130,246,0.6)',
                    'rgba(168,85,247,0.6)',
                    'rgba(234,179,8,0.6)',
                    'rgba(6,182,212,0.6)',
                    'rgba(249,115,22,0.6)',
                  ],
                  borderRadius: 8,
                  borderSkipped: false,
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: { display: false },
                  tooltip: { backgroundColor: 'rgba(0,0,0,0.8)', padding: 12, cornerRadius: 10 }
                },
                scales: {
                  x: { grid: { display: false }},
                  y: { grid: { color: 'rgba(255,255,255,0.03)' }}
                },
                animation: { duration: 2000, easing: 'easeOutQuart', delay: (ctx) => ctx.dataIndex * 150 }
              }
            });
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });
      observer.observe(creditsCtx);
    }
  }

  /* ═══════════════════════════════════════════ */
  /* BLOCKCHAIN TRANSACTION FEED                   */
  /* ═══════════════════════════════════════════ */
  function initBlockchainFeed() {
    const feed = document.getElementById('tx-feed');
    if (!feed) return;

    const txTypes = [
      { type: 'mint',    action: 'MINT Carbon Credit #',    dotClass: 'mint' },
      { type: 'verify',  action: 'VERIFY Parcel PB-LDH-',   dotClass: 'verify' },
      { type: 'payment', action: 'PAYMENT ₹4,920 to farmer@', dotClass: 'payment' },
      { type: 'collect', action: 'COLLECT 24.6q from farm#',  dotClass: 'collect' },
    ];

    function randomHex(len) {
      return '0x' + Array.from({ length: len }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    }

    function addTx() {
      const tx = txTypes[Math.floor(Math.random() * txTypes.length)];
      const id = Math.floor(Math.random() * 9000 + 1000);
      const item = document.createElement('div');
      item.className = 'tx-item';
      item.innerHTML = `
        <span class="tx-dot ${tx.dotClass}"></span>
        <span class="tx-hash">${randomHex(4)}…${randomHex(2)}</span>
        <span class="tx-action">${tx.action}${id}</span>
        <span class="tx-time">just now</span>
      `;
      feed.prepend(item);

      // Remove old items
      while (feed.children.length > 8) {
        feed.removeChild(feed.lastChild);
      }

      // Update timestamps on older items
      Array.from(feed.children).forEach((child, i) => {
        const time = child.querySelector('.tx-time');
        if (time && i > 0) {
          const secs = i * 3;
          time.textContent = secs < 60 ? `${secs}s ago` : `${Math.floor(secs / 60)}m ago`;
        }
      });
    }

    // Initial population
    for (let i = 0; i < 5; i++) {
      setTimeout(() => addTx(), i * 200);
    }

    // Feed observer — only feed when visible
    const feedObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          feed._interval = setInterval(addTx, 3500);
        } else {
          clearInterval(feed._interval);
        }
      });
    }, { threshold: 0.1 });
    feedObserver.observe(feed);
  }

  /* ═══════════════════════════════════════════ */
  /* USSD DEMO ANIMATION                          */
  /* ═══════════════════════════════════════════ */
  function initUSSDDemo() {
    const content = document.getElementById('ussd-content');
    if (!content) return;

    const screens = [
      {
        title: '🌾 Agri-Carbon Nexus',
        menu: '1. Register Land\n2. Request Stubble Pickup\n3. Check Earnings\n4. Carbon Credit Status\n5. Help (IVR Callback)',
        input: 'Enter choice: ',
      },
      {
        title: '📋 Register Land',
        menu: 'Khasra Number: __\nVillage: __\nDistrict: Ludhiana\n\nArea (acres): __',
        input: 'Enter Khasra: ',
      },
      {
        title: '✅ Registration Success',
        menu: 'Parcel ID: PB-LDH-2024-0847\nArea: 4.2 acres\nStatus: ACTIVE\n\nPickup will be scheduled\nautomatically via satellite.',
        input: '0. Back to menu',
      },
      {
        title: '💰 Your Earnings',
        menu: 'Season: Kharif 2024\nStubble Collected: 24.6q\nCash Paid: ₹4,920\nCarbon Dividend: Pending\n\nTotal Credits: 2.4 tCO₂',
        input: '0. Back to menu',
      }
    ];

    let currentScreen = 0;
    function showScreen(idx) {
      const s = screens[idx % screens.length];
      content.innerHTML = `
        <div class="ussd-title">${s.title}</div>
        <div class="ussd-menu">${s.menu.split('\n').map(l => `<div>${l}</div>`).join('')}</div>
        <div class="ussd-input">
          <span class="ussd-prompt">${s.input}</span>
          <span class="ussd-cursor">|</span>
        </div>
      `;
    }

    // Auto-cycle screens
    const ussdObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          content._interval = setInterval(() => {
            currentScreen++;
            showScreen(currentScreen);
          }, 4000);
        } else {
          clearInterval(content._interval);
        }
      });
    }, { threshold: 0.3 });
    ussdObserver.observe(content);
  }

  /* ═══════════════════════════════════════════ */
  /* SMOOTH SCROLL FOR NAV LINKS                  */
  /* ═══════════════════════════════════════════ */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
          e.preventDefault();
          const navH = document.getElementById('navbar')?.offsetHeight || 80;
          const y = target.getBoundingClientRect().top + window.scrollY - navH;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      });
    });
  }

  /* ═══════════════════════════════════════════ */
  /* ACTIVE NAV PILL HIGHLIGHTING                 */
  /* ═══════════════════════════════════════════ */
  function initActiveNav() {
    const pills = document.querySelectorAll('.nav-pill');
    const sections = [];
    pills.forEach(p => {
      const id = p.getAttribute('href');
      if (id) { const s = document.querySelector(id); if (s) sections.push({ el: s, link: p }); }
    });
    if (!sections.length) return;

    function update() {
      const scrollY = window.scrollY + 200;
      let active = sections[0];
      sections.forEach(s => { if (s.el.offsetTop <= scrollY) active = s; });
      pills.forEach(p => p.classList.remove('active'));
      active.link.classList.add('active');
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ═══════════════════════════════════════════ */
  /* BACK TO TOP BUTTON                           */
  /* ═══════════════════════════════════════════ */
  function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 600);
    }, { passive: true });
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ═══════════════════════════════════════════ */
  /* AMBIENT PARTICLE RAIN                        */
  /* ═══════════════════════════════════════════ */
  function initParticleRain() {
    const container = document.getElementById('particle-rain');
    if (!container) return;
    const count = 35;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'rain-particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDuration = (Math.random() * 8 + 6) + 's';
      p.style.animationDelay = (Math.random() * 10) + 's';
      p.style.opacity = (Math.random() * 0.3 + 0.05).toString();
      p.style.width = p.style.height = (Math.random() * 3 + 1) + 'px';
      container.appendChild(p);
    }
  }

  /* ═══════════════════════════════════════════ */
  /* STATS MARQUEE TICKER                         */
  /* ═══════════════════════════════════════════ */
  function initMarquee() {
    const track = document.querySelector('.marquee-track');
    if (!track) return;
    // Clone content for seamless loop
    track.innerHTML += track.innerHTML;
  }

  /* ═══════════════════════════════════════════ */
  /* FAQ ACCORDION                                */
  /* ═══════════════════════════════════════════ */
  function initFAQ() {
    document.querySelectorAll('.faq-item').forEach(item => {
      const btn = item.querySelector('.faq-q');
      const answer = item.querySelector('.faq-a');
      const icon = item.querySelector('.faq-icon');
      if (!btn || !answer) return;
      btn.addEventListener('click', () => {
        const open = answer.classList.toggle('open');
        if (icon) icon.textContent = open ? '−' : '+';
        // Close other items
        document.querySelectorAll('.faq-item').forEach(other => {
          if (other !== item) {
            other.querySelector('.faq-a')?.classList.remove('open');
            const ic = other.querySelector('.faq-icon');
            if (ic) ic.textContent = '+';
          }
        });
      });
    });
  }

  /* ═══════════════════════════════════════════ */
  /* KEYBOARD NAVIGATION                          */
  /* ═══════════════════════════════════════════ */
  function initKeyboardNav() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const menu = document.getElementById('mobile-menu');
        if (menu && !menu.classList.contains('hidden')) {
          menu.classList.add('hidden');
          document.querySelector('.hamburger')?.classList.remove('active');
        }
      }
    });
  }

  /* ═══════════════════════════════════════════ */
  /* INIT ALL                                     */
  /* ═══════════════════════════════════════════ */
  function initAllAnimations() {
    initHeroCanvas();
    initCursorFollower();
    initScrollProgress();
    initNavbarScroll();
    initMobileMenu();
    initCounters();
    initTiltCards();
    initMagneticButtons();
    initGSAPAnimations();
    initCharts();
    initBlockchainFeed();
    initUSSDDemo();
    initSmoothScroll();
    initActiveNav();
    initBackToTop();
    initParticleRain();
    initMarquee();
    initFAQ();
    initKeyboardNav();
  }

});
