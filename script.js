/* ====================================================
   SECUREPAY - JavaScript: 3D Animations & Interactions
   ==================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ====================================================
     NAVBAR - scroll effect + hamburger
     ==================================================== */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  hamburger.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '70px';
    navLinks.style.left = '0';
    navLinks.style.right = '0';
    navLinks.style.background = 'rgba(5, 7, 20, 0.95)';
    navLinks.style.padding = '20px';
    navLinks.style.borderBottom = '1px solid rgba(255,255,255,0.08)';
    navLinks.style.backdropFilter = 'blur(20px)';
  });

  /* ====================================================
     HERO CANVAS — Particle Field (Three.js)
     ==================================================== */
  const canvas = document.getElementById('heroCanvas');
  if (canvas && typeof THREE !== 'undefined') {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvas.parentElement.clientWidth, canvas.parentElement.clientHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, canvas.parentElement.clientWidth / canvas.parentElement.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    // Particles
    const particleCount = 180;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const mat = new THREE.PointsMaterial({
      color: 0x6C63FF,
      size: 0.04,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true
    });

    const particles = new THREE.Points(geo, mat);
    scene.add(particles);

    // Lines connecting nearby particles
    const lineMat = new THREE.LineBasicMaterial({ color: 0x6C63FF, transparent: true, opacity: 0.1 });
    const lineGeo = new THREE.BufferGeometry();
    const linePositions = [];
    const threshold = 4;

    for (let i = 0; i < particleCount; i++) {
      for (let j = i + 1; j < particleCount; j++) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < threshold) {
          linePositions.push(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]);
          linePositions.push(positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]);
        }
      }
    }

    lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(linePositions), 3));
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lines);

    window.addEventListener('resize', () => {
      renderer.setSize(canvas.parentElement.clientWidth, canvas.parentElement.clientHeight);
      camera.aspect = canvas.parentElement.clientWidth / canvas.parentElement.clientHeight;
      camera.updateProjectionMatrix();
    });

    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.5;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.5;
    });

    const clock = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      particles.rotation.y = t * 0.04 + mouseX * 0.3;
      particles.rotation.x = mouseY * 0.3;
      lines.rotation.copy(particles.rotation);
      renderer.render(scene, camera);
    };
    animate();
  }

  /* ====================================================
     HERO — 3D Card Tilt
     ==================================================== */
  const mainCard = document.getElementById('mainCard');
  const heroVisual = document.getElementById('heroVisual');

  if (mainCard && heroVisual) {
    heroVisual.addEventListener('mousemove', (e) => {
      const rect = heroVisual.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);

      mainCard.style.transition = 'transform 0.1s ease';
      mainCard.style.transform = `translate(-50%, -50%) rotateX(${-dy * 15}deg) rotateY(${dx * 15}deg) rotateZ(0deg)`;
    });

    heroVisual.addEventListener('mouseleave', () => {
      mainCard.style.transition = 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
      mainCard.style.transform = 'translate(-50%, -50%) rotateX(10deg) rotateY(-15deg)';
      mainCard.style.animation = 'cardFloat 6s ease-in-out infinite';
    });

    heroVisual.addEventListener('mouseenter', () => {
      mainCard.style.animation = 'none';
    });
  }

  /* ====================================================
     FLOATING PARTICLES (CSS) in Hero
     ==================================================== */
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    for (let i = 0; i < 20; i++) {
      const p = document.createElement('div');
      const size = Math.random() * 4 + 2;
      p.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: rgba(108, 99, 255, ${Math.random() * 0.5 + 0.2});
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: partFloat ${Math.random() * 8 + 6}s ease-in-out infinite;
        animation-delay: -${Math.random() * 8}s;
        pointer-events: none;
      `;
      particlesContainer.appendChild(p);
    }

    const style = document.createElement('style');
    style.textContent = `
      @keyframes partFloat {
        0%, 100% { transform: translateY(0) translateX(0) scale(1); opacity: 0.6; }
        33% { transform: translateY(-30px) translateX(15px) scale(1.2); opacity: 1; }
        66% { transform: translateY(15px) translateX(-10px) scale(0.8); opacity: 0.4; }
      }
    `;
    document.head.appendChild(style);
  }

  /* ====================================================
     SCROLL ANIMATIONS — Intersection Observer
     ==================================================== */
  const animateObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.classList.add('animate');
        }, delay);
        animateObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('[data-animate]').forEach(el => {
    animateObserver.observe(el);
  });

  /* ====================================================
     STATS COUNTER
     ==================================================== */
  const formatStat = (value, target, isDecimal, prefix, suffix) => {
    let display = '';

    if (prefix === '$') {
      // Billions
      if (target >= 1000000000) {
        display = prefix + (value / 1000000000).toFixed(1) + 'B+';
        return display;
      }
    }

    if (target >= 1000000) {
      display = (value / 1000000).toFixed(1) + 'M+';
    } else if (isDecimal) {
      display = value.toFixed(2) + (suffix || '');
    } else {
      display = Math.round(value) + (suffix || '');
    }

    return display;
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      statsObserver.unobserve(entry.target);

      const el = entry.target;
      const target = parseFloat(el.dataset.target);
      const isDecimal = el.dataset.decimal !== undefined;
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const duration = 2000;
      const start = performance.now();

      const tick = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic
        const current = eased * target;

        el.textContent = formatStat(current, target, isDecimal, prefix, suffix);

        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-number').forEach(el => {
    statsObserver.observe(el);
  });

  /* ====================================================
     SPEED BAR animation
     ==================================================== */
  const speedObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = document.getElementById('speedFill');
        if (fill) fill.style.width = '95%';
        speedObserver.disconnect();
      }
    });
  }, { threshold: 0.5 });

  const speedFill = document.getElementById('speedFill');
  if (speedFill) speedObserver.observe(speedFill.parentElement.parentElement);

  /* ====================================================
     TESTIMONIALS CAROUSEL
     ==================================================== */
  const track = document.getElementById('testimonialsTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dots = document.querySelectorAll('.dot');
  let currentSlide = 0;

  if (track && prevBtn && nextBtn) {
    const cards = track.querySelectorAll('.testimonial-card');
    const totalSlides = cards.length;

    const updateCarousel = () => {
      const cardWidth = cards[0].offsetWidth + 24; // gap
      track.style.transform = `translateX(-${currentSlide * cardWidth}px)`;
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
      });
    };

    nextBtn.addEventListener('click', () => {
      currentSlide = (currentSlide + 1) % totalSlides;
      updateCarousel();
    });

    prevBtn.addEventListener('click', () => {
      currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
      updateCarousel();
    });

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        currentSlide = i;
        updateCarousel();
      });
    });

    // Auto-advance
    setInterval(() => {
      currentSlide = (currentSlide + 1) % totalSlides;
      updateCarousel();
    }, 5000);

    window.addEventListener('resize', updateCarousel);
  }

  /* ====================================================
     STATS CANVAS — Animated wave/glow background
     ==================================================== */
  const statsCanvas = document.getElementById('statsCanvas');
  if (statsCanvas) {
    const ctx = statsCanvas.getContext('2d');
    const resizeStats = () => {
      statsCanvas.width = statsCanvas.parentElement.clientWidth;
      statsCanvas.height = statsCanvas.parentElement.clientHeight;
    };
    resizeStats();
    window.addEventListener('resize', resizeStats);

    let t = 0;
    const drawStats = () => {
      const w = statsCanvas.width;
      const h = statsCanvas.height;
      ctx.clearRect(0, 0, w, h);

      // Draw glowing orbs
      const orbs = [
        { x: 0.15, y: 0.5, r: 180, color: [108, 99, 255, 0.07] },
        { x: 0.5, y: 0.3, r: 150, color: [255, 107, 107, 0.05] },
        { x: 0.85, y: 0.6, r: 200, color: [78, 205, 196, 0.06] },
      ];

      orbs.forEach((orb, i) => {
        const px = w * (orb.x + Math.sin(t * 0.5 + i * 2) * 0.04);
        const py = h * (orb.y + Math.cos(t * 0.4 + i * 1.5) * 0.05);
        const grad = ctx.createRadialGradient(px, py, 0, px, py, orb.r);
        grad.addColorStop(0, `rgba(${orb.color.join(',')})`);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      });

      t += 0.01;
      requestAnimationFrame(drawStats);
    };
    drawStats();
  }

  /* ====================================================
     CTA CANVAS — Flowing gradient mesh
     ==================================================== */
  const ctaCanvas = document.getElementById('ctaCanvas');
  if (ctaCanvas) {
    const ctx = ctaCanvas.getContext('2d');
    const resize = () => {
      ctaCanvas.width = ctaCanvas.parentElement.clientWidth;
      ctaCanvas.height = ctaCanvas.parentElement.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let t2 = 0;
    const drawCta = () => {
      const w = ctaCanvas.width;
      const h = ctaCanvas.height;
      ctx.clearRect(0, 0, w, h);

      // Animated gradient circles
      const pts = [
        { x: 0.3 + Math.sin(t2 * 0.3) * 0.15, y: 0.4 + Math.cos(t2 * 0.4) * 0.2, c: [108, 99, 255, 0.15] },
        { x: 0.7 + Math.cos(t2 * 0.25) * 0.12, y: 0.6 + Math.sin(t2 * 0.35) * 0.18, c: [255, 107, 107, 0.1] },
        { x: 0.5 + Math.sin(t2 * 0.2) * 0.08, y: 0.2 + Math.cos(t2 * 0.45) * 0.15, c: [78, 205, 196, 0.08] },
      ];

      pts.forEach(p => {
        const grad = ctx.createRadialGradient(w * p.x, h * p.y, 0, w * p.x, h * p.y, 300);
        grad.addColorStop(0, `rgba(${p.c.join(',')})`);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      });

      t2 += 0.008;
      requestAnimationFrame(drawCta);
    };
    drawCta();
  }

  /* ====================================================
     SMOOTH NAV LINKS
     ==================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ====================================================
     BUTTON RIPPLE
     ==================================================== */
  document.querySelectorAll('.btn-primary, .btn-outline').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height) * 2;
      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${e.clientX - rect.left - size / 2}px;
        top: ${e.clientY - rect.top - size / 2}px;
        background: rgba(255,255,255,0.15);
        border-radius: 50%;
        transform: scale(0);
        animation: rippleAnim 0.6s ease-out forwards;
        pointer-events: none;
      `;
      btn.style.position = 'relative';
      btn.style.overflow = 'hidden';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  const rippleStyle = document.createElement('style');
  rippleStyle.textContent = `
    @keyframes rippleAnim {
      to { transform: scale(1); opacity: 0; }
    }
  `;
  document.head.appendChild(rippleStyle);

  /* ====================================================
     CURSOR GLOW (desktop only)
     ==================================================== */
  if (window.innerWidth > 900) {
    const glow = document.createElement('div');
    glow.style.cssText = `
      position: fixed;
      width: 400px;
      height: 400px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(108,99,255,0.06) 0%, transparent 70%);
      pointer-events: none;
      transform: translate(-50%, -50%);
      z-index: 9999;
      transition: left 0.15s ease, top 0.15s ease;
    `;
    document.body.appendChild(glow);

    document.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
  }

  /* ====================================================
     FEATURE CARD hover micro-animation
     ==================================================== */
  document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
      card.style.transform = `translateY(-6px) rotateX(${-y}deg) rotateY(${x}deg)`;
      card.style.transition = 'transform 0.1s ease, box-shadow 0.3s ease, border-color 0.3s ease';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s ease, box-shadow 0.3s ease, border-color 0.3s ease';
    });
  });

  /* ====================================================
     SECTION ENTRANCE — stagger children
     ==================================================== */
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const children = entry.target.querySelectorAll('.stat-card, .feature-card, .step, .testimonial-card, .pricing-card');
        children.forEach((child, i) => {
          setTimeout(() => {
            child.style.opacity = '1';
            child.style.transform = 'translateY(0)';
          }, i * 80);
        });
        sectionObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.stats-grid, .features-grid, .pricing-grid').forEach(section => {
    const children = section.querySelectorAll('.stat-card, .feature-card, .pricing-card');
    children.forEach(child => {
      child.style.opacity = '0';
      child.style.transform = 'translateY(30px)';
      child.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    sectionObserver.observe(section);
  });

  /* ====================================================
     MINI GLOBE (Canvas 2D)
     ==================================================== */
  const miniGlobeEl = document.getElementById('miniGlobe');
  if (miniGlobeEl) {
    const gc = document.createElement('canvas');
    gc.width = 120;
    gc.height = 60;
    gc.style.cssText = 'display: block; margin: 0 auto; opacity: 0.7;';
    miniGlobeEl.appendChild(gc);

    const gctx = gc.getContext('2d');
    let gAngle = 0;

    const drawGlobe = () => {
      gctx.clearRect(0, 0, 120, 60);
      const cx = 60, cy = 30, radius = 26;

      // Outline circle
      gctx.strokeStyle = 'rgba(108,99,255,0.4)';
      gctx.lineWidth = 1.5;
      gctx.beginPath();
      gctx.arc(cx, cy, radius, 0, Math.PI * 2);
      gctx.stroke();

      // Longitude lines (animated)
      for (let i = 0; i < 6; i++) {
        const lon = (i / 6 * Math.PI * 2) + gAngle;
        const xScale = Math.cos(lon);
        gctx.strokeStyle = `rgba(108,99,255,${Math.abs(xScale) * 0.35 + 0.1})`;
        gctx.lineWidth = 1;
        gctx.beginPath();
        for (let lat = -Math.PI / 2; lat <= Math.PI / 2; lat += 0.1) {
          const x = cx + radius * Math.cos(lat) * xScale;
          const y = cy + radius * Math.sin(lat);
          if (lat === -Math.PI / 2) gctx.moveTo(x, y);
          else gctx.lineTo(x, y);
        }
        gctx.stroke();
      }

      // Latitude lines
      for (let j = -2; j <= 2; j++) {
        const lat = (j / 3) * Math.PI / 2;
        const r2 = radius * Math.cos(lat);
        const yoff = cy + radius * Math.sin(lat);
        gctx.strokeStyle = 'rgba(108,99,255,0.2)';
        gctx.lineWidth = 1;
        gctx.beginPath();
        gctx.ellipse(cx, yoff, r2, r2 * 0.3, 0, 0, Math.PI * 2);
        gctx.stroke();
      }

      gAngle += 0.01;
      requestAnimationFrame(drawGlobe);
    };
    drawGlobe();
  }

  console.log('%c🔐 SecurePay — Built with care.', 'color: #6C63FF; font-size: 16px; font-weight: 700; font-family: sans-serif;');
});
