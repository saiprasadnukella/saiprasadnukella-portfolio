// =============================================================
// Clean Minimalist Monochrome 3D Canvas (Soft Silver Particles)
// =============================================================
let scene, camera, renderer, particles;
let mouseX = 0, mouseY = 0;
let targetX = 0, targetY = 0;

const windowHalfX = window.innerWidth / 2;
const windowHalfY = window.innerHeight / 2;

function init3D() {
  try {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 2000);
    camera.position.z = 400;

    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    // Subtle Monochrome Silver Dust Particles
    const count = 750;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#cbd5e1'),
      new THREE.Color('#94a3b8'),
      new THREE.Color('#64748b')
    ];

    for (let i = 0; i < count * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 1000;
      positions[i + 1] = (Math.random() - 0.5) * 1000;
      positions[i + 2] = (Math.random() - 0.5) * 800;

      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i] = c.r;
      colors[i + 1] = c.g;
      colors[i + 2] = c.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 2.2,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });

    particles = new THREE.Points(geometry, material);
    scene.add(particles);

    document.addEventListener('mousemove', onDocumentMouseMove);
    window.addEventListener('resize', onWindowResize);

    animate();
  } catch (err) {
    console.warn("3D Canvas initialization fallback active:", err);
  }
}

function onDocumentMouseMove(event) {
  mouseX = (event.clientX - windowHalfX) * 0.08;
  mouseY = (event.clientY - windowHalfY) * 0.08;
}

function onWindowResize() {
  if (!camera || !renderer) return;
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
  requestAnimationFrame(animate);

  targetX += (mouseX - targetX) * 0.04;
  targetY += (mouseY - targetY) * 0.04;

  if (particles) {
    particles.rotation.y += 0.0005;
    particles.rotation.x += 0.0002;
    particles.position.x = -targetX * 0.4;
    particles.position.y = targetY * 0.4;
  }

  if (camera && scene) {
    camera.lookAt(scene.position);
    renderer.render(scene, camera);
  }
}

// =============================================================
// Clean Professional Typewriter Subtitle Animation
// =============================================================
const roles = [
  "Full Stack Java Developer",
  "Spring Boot & Database Specialist",
  "ECE Student at Vishnu Institute of Technology",
  "Building High-Performance Web Applications"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
  const typewriterSpan = document.getElementById('typewriter');
  if (!typewriterSpan) return;
  
  const currentRole = roles[roleIndex];
  
  if (isDeleting) {
    typewriterSpan.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typewriterSpan.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 35 : 75;

  if (!isDeleting && charIndex === currentRole.length) {
    speed = 2200;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 400;
  }

  setTimeout(type, speed);
}

// =============================================================
// Scroll Reveal & Active Navigation
// =============================================================
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.scroll-reveal');
  revealElements.forEach(el => el.classList.add('active'));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    revealElements.forEach(el => observer.observe(el));
  }
}

function initNav() {
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    let currentSection = 'hero';
    
    sections.forEach(sec => {
      const top = sec.offsetTop - 150;
      if (window.scrollY >= top) {
        currentSection = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });

  const mobileMenu = document.getElementById('mobile-menu');
  const navLinksList = document.querySelector('.nav-links');

  if (mobileMenu && navLinksList) {
    mobileMenu.addEventListener('click', () => {
      navLinksList.classList.toggle('mobile-active');
      const isOpened = navLinksList.classList.contains('mobile-active');
      mobileMenu.innerHTML = isOpened ? '<i class="bi bi-x-lg"></i>' : '<i class="bi bi-list"></i>';
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinksList.classList.remove('mobile-active');
        mobileMenu.innerHTML = '<i class="bi bi-list"></i>';
      });
    });
  }
}

// =============================================================
// Project Detail Modal Data & Handler
// =============================================================
const projectData = {
  waste: {
    title: "Smart Waste Management & Analytics",
    tech: ["Java", "Spring Boot", "MySQL", "Leaflet Maps API", "Arduino", "HTML/CSS/JS"],
    desc: "An intelligent web application and IoT-based waste sorting portal that monitors garbage bin levels in real-time, calculates collection logistics, and offers rewards for recycling.",
    liveLink: "https://smart-waste-management-system-production.up.railway.app",
    features: [
      "Built an IoT sorting portal giving dynamic recycling tips and displaying a 4-stage breakdown process.",
      "Engineered an interactive reward system allowing users to earn points, redeem gifts, and track daily streaks.",
      "Powered by a custom multithreaded Java server handling real-time backend updates and sensor session data.",
      "Visual dashboard styled with glassmorphism displaying real-time resource savings charts (carbon, water, energy)."
    ]
  },
  inventory: {
    title: "Advertise Inventory Pro",
    tech: ["Java 17", "Spring Boot 2.2", "Spring Security", "JPA/Hibernate", "H2 DB", "Thymeleaf", "Bootstrap 5"],
    desc: "A high-performance inventory, order processing, and analytics stock logistics application featuring secure fallback configurations and quick adjustment metrics.",
    liveLink: "https://inventory-management-system-production-05d5.up.railway.app",
    features: [
      "🔐 Secure Authentication: Powered by Spring Security and BCrypt password hashing with fallback admin profiles.",
      "📦 Automated Deductions: Double-checks stocks in real-time before checkout, preventing overselling.",
      "🎨 Glassmorphic Interface: Clean typography with responsive layouts built using Bootstrap 5 and custom CSS.",
      "📊 Spreadsheets Export: Built-in feature to generate instant CSV logs for catalogs and customer order sheets."
    ]
  }
};

function initModals() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.querySelector('.close-modal');
  const modalBody = document.getElementById('modal-body-content');
  const cards = document.querySelectorAll('.project-card');

  if (!modal || !modalBody) return;

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const type = card.getAttribute('data-project');
      const data = projectData[type];
      
      if (!data) return;

      let techHTML = data.tech.map(t => `<span class="tech-pill">${t}</span>`).join('');
      let featuresHTML = data.features.map(f => `<li><i class="bi bi-check-circle-fill"></i> ${f}</li>`).join('');

      modalBody.innerHTML = `
        <div class="modal-body">
          <span class="section-tag">Project Detail</span>
          <h3>${data.title}</h3>
          <div class="modal-tech-pills">${techHTML}</div>
          <p>${data.desc}</p>
          <h4>Key Features implemented:</h4>
          <ul class="modal-features-list">${featuresHTML}</ul>
          <a href="${data.liveLink}" target="_blank" class="btn-primary" style="margin-top: 1rem; width: auto; display: inline-flex; text-decoration: none;">Visit Live Demo <i class="bi bi-box-arrow-up-right"></i></a>
        </div>
      `;

      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

// =============================================================
// Certificate Live Modal Viewer - All 5 Google Drive Links
// =============================================================
const certData = {
  java: {
    title: "Programming in Java",
    issuer: "NPTEL",
    driveLink: "https://drive.google.com/file/d/18KclWWI1qVOWa4ag9EMsrY4f_wOL0g9e/view?usp=sharing",
    embedLink: "https://drive.google.com/file/d/18KclWWI1qVOWa4ag9EMsrY4f_wOL0g9e/preview",
    desc: "Official NPTEL Certification in Programming in Java."
  },
  cloud: {
    title: "Cloud Computing",
    issuer: "NPTEL",
    driveLink: "https://drive.google.com/file/d/1HUnoJWpJeuhVA9ehrRQl99_gKM1em4Wg/view?usp=sharing",
    embedLink: "https://drive.google.com/file/d/1HUnoJWpJeuhVA9ehrRQl99_gKM1em4Wg/preview",
    desc: "Official NPTEL Certification in Cloud Computing."
  },
  iot: {
    title: "Introduction to IoT",
    issuer: "NPTEL",
    driveLink: "https://drive.google.com/file/d/1kShbm-jpmFc3PKq7vPK6sZaziT33qZyG/view?usp=sharing",
    embedLink: "https://drive.google.com/file/d/1kShbm-jpmFc3PKq7vPK6sZaziT33qZyG/preview",
    desc: "Official NPTEL Certification in Introduction to Internet of Things."
  },
  web: {
    title: "Web Development",
    issuer: "SkillDzire",
    driveLink: "https://drive.google.com/file/d/1EmKISPNv_U9mSJPQnARuFWILooGaKFEb/view?usp=sharing",
    embedLink: "https://drive.google.com/file/d/1EmKISPNv_U9mSJPQnARuFWILooGaKFEb/preview",
    desc: "Professional Certificate in Web Development."
  },
  embedded: {
    title: "Embedded System Dev",
    issuer: "AICTE & Microchip",
    driveLink: "https://drive.google.com/file/d/1xpeHoCzohlBB4QnpD4eEEE93Hn3xgNVh/view?usp=sharing",
    embedLink: "https://drive.google.com/file/d/1xpeHoCzohlBB4QnpD4eEEE93Hn3xgNVh/preview",
    desc: "Professional Internship Certificate in Embedded Systems Development."
  }
};

function initCertModals() {
  const modal = document.getElementById('cert-modal');
  const closeBtn = document.querySelector('.close-cert-modal');
  const modalBody = document.getElementById('cert-modal-body');
  const certCards = document.querySelectorAll('.cert-card[data-cert]');

  if (!modal || !modalBody) return;

  certCards.forEach(card => {
    card.addEventListener('click', () => {
      const type = card.getAttribute('data-cert');
      const data = certData[type];
      
      if (!data) return;

      let previewHTML = `
        <div class="cert-iframe-container" style="margin: 1rem 0; background: #0d1117; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.12); box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);">
          <iframe src="${data.embedLink}" width="100%" height="480" style="border: none; display: block;" allow="autoplay"></iframe>
        </div>
        <a href="${data.driveLink}" target="_blank" class="btn-primary" style="width: auto; display: inline-flex; text-decoration: none; margin-top: 0.5rem;">
          Open in Google Drive <i class="bi bi-box-arrow-up-right"></i>
        </a>
      `;

      modalBody.innerHTML = `
        <div class="modal-body">
          <span class="section-tag">${data.issuer} Certificate</span>
          <h3>${data.title}</h3>
          <p style="margin-bottom: 0.5rem; color: #94a3b8;">${data.desc}</p>
          ${previewHTML}
        </div>
      `;

      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

// Initialize on DOM Load
document.addEventListener('DOMContentLoaded', () => {
  init3D();
  type();
  initScrollReveal();
  initNav();
  initModals();
  initCertModals();
});
