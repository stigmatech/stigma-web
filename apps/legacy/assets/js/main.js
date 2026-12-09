(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var q = function (sel, root) { return (root || document).querySelector(sel); };
  var qa = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------------- navigation ---------------- */
  var nav = q('[data-nav]');
  var navToggle = q('[data-nav-toggle]');
  var accHead = q('[data-acc-toggle]');
  var accCol = q('.nav__col--services');

  function closeServices() {
    if (!accCol) return;
    accCol.removeAttribute('data-open');
    if (accHead) accHead.setAttribute('aria-expanded', 'false');
  }

  function closeNav() {
    if (!nav) return;
    nav.classList.remove('is-open');
    if (navToggle) {
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open menu');
    }
    closeServices();
  }

  if (nav && navToggle) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (!open) closeServices();
    });

    qa('a', nav).forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('click', function (e) {
      if (nav.classList.contains('is-open') && !nav.contains(e.target)) closeNav();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        closeNav();
        navToggle.focus();
      }
    });
  }

  if (accHead) {
    accHead.addEventListener('click', function () {
      var open = accCol.hasAttribute('data-open');
      if (open) {
        closeServices();
      } else {
        accCol.setAttribute('data-open', '');
        accHead.setAttribute('aria-expanded', 'true');
      }
    });
  }

  /* ---------------- hero glass mark (multi-variant 3D canvas) ---------------- */
  qa('[data-glass]').forEach(function (canvas) {
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var variant = (canvas.getAttribute('data-glass') || 'cluster').toLowerCase();
    var blocks = [
      [71.7754, 127.672, 15.6527],
      [48.8608, 104.752, 22.3661],
      [72.0176, 72.0092, 31.9494],
      [105.109, 105.091, 45.641],
      [127.686, 168.401, 15.652],
      [104.759, 184.613, 22.366],
      [72.0176, 151.87, 31.9494],
      [168.426, 112.499, 15.653],
      [184.636, 128.71, 22.366],
      [151.889, 151.87, 31.949],
      [112.521, 71.7696, 15.653],
      [128.732, 48.8495, 22.366],
      [151.889, 72.0092, 31.949]
    ];
    var w = 0, h = 0, dpr = 1, unit = 3, cx = 0, cy = 0;
    var px = 0, py = 0, tx = 0, ty = 0;

    function roundedRect(x, y, s, r) {
      r = Math.min(r, s / 2);
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + s, y, x + s, y + s, r);
      ctx.arcTo(x + s, y + s, x, y + s, r);
      ctx.arcTo(x, y + s, x, y, r);
      ctx.arcTo(x, y, x + s, y, r);
      ctx.closePath();
    }

    function drawGlassBlock(x, y, size, alphaScale, accentBoost) {
      var a = alphaScale == null ? 1 : alphaScale;
      var boost = accentBoost || 0;
      ctx.save();
      ctx.globalAlpha = 0.55 * a;
      ctx.fillStyle = 'rgba(0,3,60,0.9)';
      roundedRect(x + size * 0.055, y + size * 0.075, size, size * 0.2);
      ctx.fill();
      ctx.restore();

      var grad = ctx.createLinearGradient(x, y, x + size, y + size);
      grad.addColorStop(0, boost > 0.2 ? '#a8b4ff' : '#7d8cff');
      grad.addColorStop(0.32, '#2330ff');
      grad.addColorStop(0.68, '#0009cf');
      grad.addColorStop(1, '#000233');

      ctx.save();
      ctx.shadowColor = boost > 0.2 ? 'rgba(90,115,255,0.85)' : 'rgba(20,42,255,0.6)';
      ctx.shadowBlur = size * (0.55 + boost * 0.35);
      ctx.globalAlpha = 0.94 * a;
      ctx.fillStyle = grad;
      roundedRect(x, y, size, size * 0.22);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = (0.5 + boost * 0.35) * a;
      ctx.strokeStyle = 'rgba(185,198,255,0.65)';
      ctx.lineWidth = Math.max(1, size * 0.014);
      roundedRect(x, y, size, size * 0.22);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = (0.34 + boost * 0.2) * a;
      var shine = ctx.createLinearGradient(x, y, x + size * 0.7, y + size * 0.7);
      shine.addColorStop(0, 'rgba(255,255,255,0.88)');
      shine.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = shine;
      roundedRect(x + size * 0.1, y + size * 0.09, size * 0.34, size * 0.1);
      ctx.fill();
      ctx.restore();
    }

    function resize() {
      var host = canvas.parentElement;
      var rect = host.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      unit = Math.min(w, h) / 230;
      cx = w > 900 ? w * 0.66 : w * 0.5;
      cy = h * 0.52;
    }

    function drawOrbit(t) {
      var scale = unit * 1.15;
      var tiltY = 0.62 + py * 0.08;
      var rot = (reduceMotion ? 0.4 : t * 0.00032) + px * 0.45;
      var r1 = 56 * scale;
      var r2 = 96 * scale;

      /* Subtle glowing orbital rings */
      [r1, r2].forEach(function (rad, idx) {
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(cx, cy, rad, rad * tiltY, -0.22, 0, Math.PI * 2);
        ctx.strokeStyle = idx === 0 ? 'rgba(110,130,255,0.28)' : 'rgba(70,95,255,0.18)';
        ctx.lineWidth = idx === 0 ? 1.5 : 1;
        if (idx === 1) ctx.setLineDash([6, 8]);
        ctx.stroke();
        ctx.restore();
      });

      var items = [];
      /* Central MIP Core */
      var corePulse = reduceMotion ? 0 : Math.sin(t * 0.0015) * 3;
      items.push({
        x: cx + px * 14,
        y: cy + py * 14 + corePulse,
        z: 0,
        size: 50 * scale,
        alpha: 1,
        boost: 0.35
      });

      /* Inner ring: 4 specialist nodes rotating clockwise */
      for (var i = 0; i < 4; i++) {
        var a1 = rot + (i * Math.PI) / 2;
        var cos1 = Math.cos(a1), sin1 = Math.sin(a1);
        var ox = cos1 * r1;
        var oy = sin1 * r1 * tiltY;
        var rx = ox * Math.cos(-0.22) - oy * Math.sin(-0.22);
        var ry = ox * Math.sin(-0.22) + oy * Math.cos(-0.22);
        var depth = (sin1 + 1) * 0.5;
        /* Connect node to core */
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(cx + px * 14, cy + py * 14 + corePulse);
        ctx.lineTo(cx + rx, cy + ry);
        ctx.strokeStyle = 'rgba(120,140,255,' + (0.12 + depth * 0.16).toFixed(3) + ')';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();

        items.push({
          x: cx + rx,
          y: cy + ry,
          z: sin1,
          size: (24 + depth * 7) * scale,
          alpha: 0.72 + depth * 0.28,
          boost: depth * 0.25
        });
      }

      /* Outer ring: 8 autonomous agent satellites rotating counter-clockwise */
      for (var j = 0; j < 8; j++) {
        var a2 = -rot * 0.75 + (j * Math.PI) / 4;
        var cos2 = Math.cos(a2), sin2 = Math.sin(a2);
        var ox2 = cos2 * r2;
        var oy2 = sin2 * r2 * tiltY;
        var rx2 = ox2 * Math.cos(-0.22) - oy2 * Math.sin(-0.22);
        var ry2 = ox2 * Math.sin(-0.22) + oy2 * Math.cos(-0.22);
        var depth2 = (sin2 + 1) * 0.5;
        items.push({
          x: cx + rx2,
          y: cy + ry2,
          z: sin2 - 0.1,
          size: (13.5 + depth2 * 5.5) * scale,
          alpha: 0.55 + depth2 * 0.42,
          boost: 0
        });
      }

      /* Painter's algorithm sort by Z depth */
      items.sort(function (a, b) { return a.z - b.z; });
      for (var k = 0; k < items.length; k++) {
        var it = items[k];
        drawGlassBlock(it.x - it.size / 2, it.y - it.size / 2, it.size, it.alpha, it.boost);
      }
    }

    function drawLoop(t) {
      var scale = unit * 1.15;
      var radius = 68 * scale;
      var baseRot = -Math.PI / 2 + (reduceMotion ? 0 : Math.sin(t * 0.0003) * 0.12) + px * 0.25;
      var hubs = [];
      for (var i = 0; i < 3; i++) {
        var ang = baseRot + (i * Math.PI * 2) / 3;
        var floatY = reduceMotion ? 0 : Math.sin(t * 0.0012 + i * 2.1) * 6;
        hubs.push({
          x: cx + Math.cos(ang) * radius * 1.12,
          y: cy + Math.sin(ang) * radius * 0.88 + floatY + py * 18,
          size: 38 * scale
        });
      }

      /* Draw triangular loop circuit & animated energy pulses */
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(hubs[0].x, hubs[0].y);
      ctx.lineTo(hubs[1].x, hubs[1].y);
      ctx.lineTo(hubs[2].x, hubs[2].y);
      ctx.closePath();
      ctx.strokeStyle = 'rgba(105,128,255,0.28)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      /* Travelling pulses along the 3 edges */
      var prog = reduceMotion ? 0.5 : (t * 0.00055) % 1;
      for (var e = 0; e < 3; e++) {
        var h1 = hubs[e], h2 = hubs[(e + 1) % 3];
        var lx = h1.x + (h2.x - h1.x) * prog;
        var ly = h1.y + (h2.y - h1.y) * prog;
        var pSize = 11 * scale;
        drawGlassBlock(lx - pSize / 2, ly - pSize / 2, pSize, 0.9, 0.45);
      }

      /* Render the 3 main stage hubs + orbiting micro-blocks */
      for (var m = 0; m < 3; m++) {
        var hub = hubs[m];
        drawGlassBlock(hub.x - hub.size / 2, hub.y - hub.size / 2, hub.size, 1, 0.25);
        var satAng = (reduceMotion ? 0.8 : t * 0.0011) + m * 2.09;
        var sx = hub.x + Math.cos(satAng) * (34 * scale);
        var sy = hub.y + Math.sin(satAng) * (24 * scale);
        var sSize = 16 * scale;
        drawGlassBlock(sx - sSize / 2, sy - sSize / 2, sSize, 0.88, 0.1);
      }
    }

    function draw(t) {
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);

      var glowRadius = Math.min(w, h) * 0.62;
      var glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowRadius);
      glow.addColorStop(0, 'rgba(30,48,255,0.34)');
      glow.addColorStop(0.42, 'rgba(8,18,190,0.18)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      if (variant === 'orbit') {
        drawOrbit(t);
        return;
      }
      if (variant === 'loop') {
        drawLoop(t);
        return;
      }

      var angle = (-18 + Math.sin(t * 0.00022) * 2.4) * Math.PI / 180 + px * 0.09;
      var bob = Math.sin(t * 0.0006) * 7 + py * 22;
      var scale = unit * 1.18;
      var cos = Math.cos(angle), sin = Math.sin(angle);

      for (var i = 0; i < blocks.length; i++) {
        var b = blocks[i];
        var bx = (b[0] - 116.7) * scale;
        var by = (b[1] - 116.7) * scale;
        var rx = bx * cos - by * sin;
        var ry = bx * sin + by * cos;
        var size = b[2] * scale;
        var float = reduceMotion ? 0 : Math.sin(t * 0.0011 + i * 0.75) * 5;
        var x = cx + rx - size / 2;
        var y = cy + ry - size / 2 + bob + float;
        drawGlassBlock(x, y, size, 1, 0);
      }
    }

    resize();
    if (window.ResizeObserver) {
      new ResizeObserver(function () {
        resize();
        if (reduceMotion) draw(0);
      }).observe(canvas.parentElement);
    } else {
      window.addEventListener('resize', function () { resize(); if (reduceMotion) draw(0); });
    }

    if (reduceMotion) {
      draw(0);
    } else {
      var hero = canvas.closest('section') || canvas.parentElement;
      var visible = true;
      if (hero) {
        hero.addEventListener('pointermove', function (e) {
          var r = hero.getBoundingClientRect();
          tx = (e.clientX - r.left) / r.width - 0.5;
          ty = (e.clientY - r.top) / r.height - 0.5;
        });
        hero.addEventListener('pointerleave', function () { tx = 0; ty = 0; });
        if ('IntersectionObserver' in window) {
          new IntersectionObserver(function (entries) {
            visible = entries[0].isIntersecting;
          }, { threshold: 0.01 }).observe(hero);
        }
      }
      var frame = function (t) {
        px += (tx - px) * 0.06;
        py += (ty - py) * 0.06;
        if (visible && !document.hidden) draw(t);
        window.requestAnimationFrame(frame);
      };
      window.requestAnimationFrame(frame);
    }
  });

  /* ---------------- stat counters ---------------- */
  qa('[data-stats]').forEach(function (section) {
    var numbers = qa('[data-count]', section);
    var run = function () {
      var duration = 1200;
      var start = performance.now();
      var tick = function (now) {
        var p = Math.min(1, (now - start) / duration);
        var eased = 1 - Math.pow(1 - p, 3);
        numbers.forEach(function (el) {
          var value = Math.round(Number(el.getAttribute('data-count')) * eased);
          el.textContent = (el.getAttribute('data-prefix') || '') + value + (el.getAttribute('data-suffix') || '');
        });
        if (p < 1) window.requestAnimationFrame(tick);
      };
      window.requestAnimationFrame(tick);
    };

    if (reduceMotion) return;

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          io.disconnect();
          run();
        }
      }, { threshold: 0.25 });
      io.observe(section);
    } else {
      run();
    }
  });

  /* ---------------- tier accordions ---------------- */
  qa('[data-tier-toggle]').forEach(function (btn) {
    var card = btn.closest('.tier');
    var body = document.getElementById(btn.getAttribute('aria-controls'));
    if (!body) return;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      body.hidden = open;
      card.classList.toggle('is-collapsed', open);
    });
  });

  /* ---------------- FAQ accordions ---------------- */
  qa('[data-faq]').forEach(function (group) {
    var buttons = qa('.faq__btn', group);
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var isOpen = btn.getAttribute('aria-expanded') === 'true';
        buttons.forEach(function (other) { other.setAttribute('aria-expanded', 'false'); });
        btn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      });
    });
  });

  /* ---------------- testimonials ---------------- */
  var track = q('[data-track]');
  if (track) {
    var slides = qa('.testimonials__slide', track);
    var position = q('[data-position]');
    var prev = q('[data-prev]');
    var next = q('[data-next]');

    var update = function () {
      var index = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
      index = Math.max(0, Math.min(slides.length - 1, index));
      if (position) position.textContent = (index + 1) + ' / ' + slides.length;
      if (prev) prev.disabled = index <= 0;
      if (next) next.disabled = index >= slides.length - 1;
    };

    var go = function (dir) {
      track.scrollBy({ left: dir * track.clientWidth, behavior: reduceMotion ? 'auto' : 'smooth' });
    };

    if (prev) prev.addEventListener('click', function () { go(-1); });
    if (next) next.addEventListener('click', function () { go(1); });
    track.addEventListener('scroll', function () { window.requestAnimationFrame(update); }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* ---------------- separates visuals ---------------- */
  var sepItems = qa('.separates__item');
  var sepVisuals = qa('.separates__visual');
  if (sepItems.length && sepVisuals.length) {
    var activate = function (index) {
      sepItems.forEach(function (item, i) {
        item.classList.toggle('is-active', i === index);
        item.setAttribute('aria-expanded', i === index ? 'true' : 'false');
      });
      sepVisuals.forEach(function (visual, i) { visual.classList.toggle('is-active', i === index); });
    };
    sepItems.forEach(function (item, i) {
      item.addEventListener('mouseenter', function () { activate(i); });
      item.addEventListener('focusin', function () { activate(i); });
      item.addEventListener('click', function () { activate(i); });
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate(i);
        }
      });
    });
    activate(0);
  }

  /* ---------------- case studies filters ---------------- */
  var gallery = q('[data-case-gallery]');
  if (gallery) {
    var filters = qa('[data-case-filter]', gallery);
    var workCards = qa('[data-case-category]', gallery);
    var workCount = q('[data-case-count]', gallery);

    filters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var value = btn.getAttribute('data-case-filter');
        filters.forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        var shown = 0;
        workCards.forEach(function (card) {
          var match = value === 'all' || card.getAttribute('data-case-category') === value;
          card.hidden = !match;
          if (match) shown += 1;
        });
        if (workCount) workCount.textContent = shown + (shown === 1 ? ' project' : ' projects');
      });
    });
  }

  /* ---------------- blog filters ---------------- */
  var blogFilters = qa('[data-filter-target]');
  if (blogFilters.length) {
    var blogItems = qa('[data-filter-name]');
    var applyFilter = function (value) {
      blogFilters.forEach(function (btn) {
        btn.setAttribute('data-filter-status', btn.getAttribute('data-filter-target') === value ? 'active' : 'inactive');
      });
      blogItems.forEach(function (item) {
        item.hidden = value !== 'all' && item.getAttribute('data-filter-name') !== value;
      });
    };
    blogFilters.forEach(function (btn) {
      btn.addEventListener('click', function () { applyFilter(btn.getAttribute('data-filter-target')); });
    });
    applyFilter('all');
  }

  /* ---------------- dithered about artwork ---------------- */
  qa('[data-dither]').forEach(function (el) {
    var canvas = q('canvas', el);
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;
    var mode = el.getAttribute('data-dither');
    var bayer = [0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21];
    var w = 0, h = 0, img = null, phase = 0, visible = true, last = 0, raf = 0, ready = false;

    function resize() {
      var r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return;
      var step = mode === 'band' ? 6 : 5;
      w = Math.max(1, Math.ceil(r.width / step));
      h = Math.max(1, Math.ceil(r.height / step));
      canvas.width = w;
      canvas.height = h;
      img = ctx.createImageData(w, h);
      ready = true;
    }

    function render() {
      if (!ready || !img) return;
      var data = img.data;
      var ar = w / h;
      for (var y = 0; y < h; y++) {
        var ny = y / h;
        for (var x = 0; x < w; x++) {
          var nx = x / w;
          var v = 0;
          if (mode === 'badge') {
            var dx = (nx - 0.52) * ar;
            var dy = ny - 0.5;
            var d = Math.sqrt(dx * dx + dy * dy);
            var ring = Math.abs(d - (0.42 + Math.sin(phase * 0.35) * 0.035));
            v = Math.max(0, 1 - ring / 0.16);
            v *= v;
            var d2 = Math.sqrt((dx + 0.2) * (dx + 0.2) * 1.4 + (dy - 0.06) * (dy - 0.06));
            var ring2 = Math.abs(d2 - 0.6);
            v = Math.max(v, Math.max(0, 1 - ring2 / 0.12) * 0.55);
            v *= 0.92;
          } else {
            var wave = 0.5 + 0.16 * Math.sin(nx * 5.2 + phase * 0.4) + 0.06 * Math.sin(nx * 12 - phase * 0.3);
            var band = Math.abs(ny - wave);
            v = Math.max(0, 1 - band / 0.14);
            v = Math.pow(v, 0.85);
            var band2 = Math.abs(ny - (wave + 0.22));
            v = Math.max(v, Math.max(0, 1 - band2 / 0.06) * 0.4);
            v *= Math.min(1, nx * 4, (1 - nx) * 4);
          }
          var threshold = (bayer[(y % 8) * 8 + (x % 8)] + 0.5) / 64;
          var on = v > threshold;
          var i = (y * w + x) * 4;
          if (on) {
            var lift = Math.min(1, Math.max(0, v));
            data[i] = Math.round(4 + 40 * lift);
            data[i + 1] = Math.round(6 + 52 * lift);
            data[i + 2] = Math.round(40 + 215 * lift);
          } else {
            data[i] = 6;
            data[i + 1] = 6;
            data[i + 2] = 12;
          }
          data[i + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    }

    function tick(t) {
      raf = window.requestAnimationFrame(tick);
      if (!visible || document.hidden) {
        last = t;
        return;
      }
      if (t - last < 60) return;
      phase += (t - last) / 1000;
      last = t;
      render();
    }

    resize();
    if (reduceMotion) {
      render();
    } else {
      last = performance.now();
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
          visible = entries[0].isIntersecting;
          last = performance.now();
        }, { threshold: 0 }).observe(el);
      }
      raf = window.requestAnimationFrame(tick);
    }

    if (window.ResizeObserver) {
      new ResizeObserver(function () {
        resize();
        if (reduceMotion) render();
      }).observe(el);
    } else {
      window.addEventListener('resize', function () {
        resize();
        if (reduceMotion) render();
      });
    }
  });

  /* ---------------- article table of contents ---------------- */
  qa('[data-toc-content]').forEach(function (content) {
    var wrap = content.closest('[data-toc-wrap]') || content.parentElement;
    var list = q('[data-toc-list]', wrap);
    if (!wrap || !list) return;

    var levels = (wrap.getAttribute('data-toc-levels') || 'h2,h3').split(',')
      .map(function (s) { return s.trim(); })
      .filter(Boolean);
    var offset = parseInt(wrap.getAttribute('data-toc-offset'), 10);
    if (isNaN(offset)) offset = 120;

    var slug = function (text) {
      return text.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim()
        .replace(/\s+/g, '-').replace(/-+/g, '-');
    };

    var heads = [];
    qa(levels.join(','), content).forEach(function (h) {
      var text = (h.textContent || '').replace(/\s+/g, ' ').trim();
      if (!text) return;
      var id = h.id || slug(text) || 'section';
      var base = id;
      var n = 2;
      while (document.getElementById(id) && document.getElementById(id) !== h) {
        id = base + '-' + n;
        n += 1;
      }
      h.id = id;
      heads.push({ el: h, id: id, text: text, depth: parseInt(h.tagName.slice(1), 10) });
    });

    if (!heads.length) return;

    var build = function () {
      var frag = document.createDocumentFragment();
      heads.forEach(function (item) {
        var a = document.createElement('a');
        a.className = 'toc-link';
        a.href = '#' + item.id;
        a.setAttribute('data-toc-link', '');
        if (item.depth > 2) a.setAttribute('data-toc-depth', String(item.depth));
        var span = document.createElement('span');
        span.setAttribute('data-toc-text', '');
        span.textContent = item.text;
        a.appendChild(span);
        frag.appendChild(a);
      });
      return frag;
    };

    list.textContent = '';
    list.appendChild(build());

    var panel = document.createElement('details');
    panel.className = 'toc-panel';
    var summary = document.createElement('summary');
    summary.textContent = 'On this page';
    panel.appendChild(summary);
    var panelNav = document.createElement('nav');
    panelNav.className = 'toc-list';
    panelNav.setAttribute('aria-label', 'On this page');
    panelNav.appendChild(build());
    panel.appendChild(panelNav);
    content.parentNode.insertBefore(panel, content);

    var links = qa('[data-toc-link]', wrap);

    var setActive = function (id) {
      links.forEach(function (a) {
        var on = a.getAttribute('href') === '#' + id;
        if (on) {
          a.setAttribute('data-toc-status', 'active');
          a.setAttribute('aria-current', 'true');
        } else {
          a.removeAttribute('data-toc-status');
          a.removeAttribute('aria-current');
        }
      });
    };

    var ticking = false;
    var update = function () {
      ticking = false;
      var current = heads[0];
      for (var i = 0; i < heads.length; i += 1) {
        if (heads[i].el.getBoundingClientRect().top - offset <= 2) current = heads[i];
        else break;
      }
      if (window.innerHeight + window.pageYOffset >= document.body.offsetHeight - 4) {
        current = heads[heads.length - 1];
      }
      setActive(current.id);
    };

    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);

    links.forEach(function (a) {
      a.addEventListener('click', function (e) {
        var href = a.getAttribute('href') || '';
        if (href.charAt(0) !== '#') return;
        var target = document.getElementById(href.slice(1));
        if (!target) return;
        e.preventDefault();
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset + 4;
        window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
        if (history.replaceState) history.replaceState(null, '', href);
        if (panel.open) panel.open = false;
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        setActive(href.slice(1));
      });
    });

    update();

    if (location.hash.length > 1) {
      var start = document.getElementById(location.hash.slice(1));
      if (start) window.setTimeout(function () { start.scrollIntoView(); }, 60);
    }
  });

  /* ---------------- review filters, ratings and sorting ---------------- */
  qa('[data-review-filter]').forEach(function (bar) {
    var buttons = qa('[data-review-type]', bar);
    var scope = bar.closest('.greviews__inner') || bar.parentElement;
    var items = qa('[data-review-types]', scope);
    var counter = q('[data-review-count]', bar);
    var sort = q('[data-review-sort]', scope);
    var total = items.length;
    var list = items.length ? items[0].parentElement : null;
    var original = items.slice();
    var activeType = 'all';
    var activeRating = null;
    var sortLabel = '';

    var rating = function (item) {
      var stars = q('.greview__stars', item);
      var label = stars ? stars.getAttribute('aria-label') || '' : '';
      var m = label.match(/([0-9](?:\.[0-9])?)-star/);
      if (m) return parseFloat(m[1]);
      return qa('.is-filled', stars || item).length;
    };

    var counts = { all: total };
    var byRating = {};
    items.forEach(function (item) {
      (item.getAttribute('data-review-types') || '').split(/\s+/).forEach(function (t) {
        if (!t) return;
        counts[t] = (counts[t] || 0) + 1;
      });
      var r = rating(item);
      byRating[r] = (byRating[r] || 0) + 1;
    });

    buttons.forEach(function (btn) {
      var type = btn.getAttribute('data-review-type') || 'all';
      var count = counts[type] || 0;
      var badge = q('.greview-chip__count', btn);
      if (badge) badge.textContent = String(count);

      var named = btn.getAttribute('data-review-label');
      if (!named) {
        var copy = btn.cloneNode(true);
        qa('.greview-chip__count', copy).forEach(function (n) { n.parentNode.removeChild(n); });
        named = copy.textContent.replace(/\s+/g, ' ').trim();
        btn.setAttribute('data-review-label', named);
      }
      btn.setAttribute('aria-label', named + ', ' + count + (count === 1 ? ' review' : ' reviews'));

      if (type !== 'all' && count === 0) {
        btn.hidden = true;
      } else {
        btn.hidden = false;
      }
    });

    /* -- rating distribution bars -- */
    var dist = q('[data-rating-dist]', scope);
    var bars = q('[data-rating-bars]', scope);
    if (dist && bars) {
      var rows = [];
      var pctOf = function (n) { return total ? (n / total) * 100 : 0; };
      var fmtPct = function (n) {
        var v = pctOf(n);
        var rounded = Math.round(v);
        return (Math.abs(v - rounded) < 0.05 ? rounded : Math.round(v * 10) / 10) + '%';
      };
      for (var stars = 5; stars >= 1; stars -= 1) {
        var n = byRating[stars] || 0;
        var pct = pctOf(n);
        var row = document.createElement('div');
        row.className = 'greview-bar' + (n ? '' : ' is-empty');
        row.innerHTML = '<span class="greview-bar__label">' + stars + '★</span>'
          + '<span class="greview-bar__track"><span class="greview-bar__fill" style="width:' + pct + '%"></span></span>'
          + '<span class="greview-bar__count">' + fmtPct(n) + ' <span class="greview-bar__n">(' + n + ')</span></span>';
        bars.appendChild(row);
        rows.push(stars + ' star' + (stars === 1 ? '' : 's') + ': ' + n + ' (' + fmtPct(n) + ')');
      }
      bars.setAttribute('aria-label', 'Rating distribution of published reviews. ' + rows.join('. ') + '.');
      dist.removeAttribute('hidden');
    }

    /* -- rating distribution -- */
    var ratingBar = q('[data-rating-filter]', scope);
    var ratingButtons = [];
    if (ratingBar) {
      Object.keys(byRating)
        .map(function (k) { return parseFloat(k); })
        .sort(function (a, b) { return b - a; })
        .forEach(function (value) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'greview-chip greview-chip--rating';
          btn.setAttribute('data-review-rating', String(value));
          btn.setAttribute('aria-pressed', 'false');
          btn.setAttribute('aria-label', value + ' stars, ' + byRating[value] + (byRating[value] === 1 ? ' review' : ' reviews'));
          btn.innerHTML = '<span class="greview-chip__stars" aria-hidden="true">' + (value % 1 === 0 ? value : value.toFixed(1)) + '★</span><span class="greview-chip__count">' + byRating[value] + '</span>';
          ratingBar.appendChild(btn);
          ratingButtons.push(btn);
        });

      ratingBar.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-review-rating]');
        if (!btn) return;
        var value = parseFloat(btn.getAttribute('data-review-rating'));
        activeRating = activeRating === value ? null : value;
        apply();
      });
    }

    var announce = function (message) {
      if (!counter) return;
      counter.textContent = message;
    };

    var selectionLabel = function () {
      var parts = [];
      if (activeType !== 'all') {
        var chip = buttons.filter(function (b) { return b.getAttribute('data-review-type') === activeType; })[0];
        if (chip) parts.push(chip.getAttribute('data-review-label') || '');
      }
      if (activeRating) parts.push(activeRating + ' stars');
      return parts.filter(Boolean).join(' · ');
    };

    var apply = function () {
      var shown = 0;
      items.forEach(function (item) {
        var types = (item.getAttribute('data-review-types') || '').split(/\s+/);
        var typeMatch = activeType === 'all' || types.indexOf(activeType) !== -1;
        var ratingMatch = !activeRating || rating(item) === activeRating;
        if (typeMatch && ratingMatch) {
          item.hidden = false;
          item.classList.remove('is-entering');
          item.classList.add('is-entering');
          window.setTimeout(function () { item.classList.remove('is-entering'); }, 260);
          shown += 1;
        } else {
          item.hidden = true;
        }
      });

      buttons.forEach(function (btn) {
        var on = btn.getAttribute('data-review-type') === activeType;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      ratingButtons.forEach(function (btn) {
        var on = parseFloat(btn.getAttribute('data-review-rating')) === activeRating;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      var message = activeType === 'all' && !activeRating
        ? 'Showing ' + total + ' of ' + total + ' reviews'
        : 'Showing ' + shown + ' of ' + total + ' reviews';
      var label = [selectionLabel(), sortLabel].filter(Boolean).join(' · ');
      announce(message + (label ? ' · ' + label : ''));
    };

    var sortItems = function (mode) {
      if (!list) return;
      var ranked = original.slice();
      if (mode === 'high' || mode === 'low') {
        ranked.sort(function (a, b) {
          var diff = rating(b) - rating(a);
          return mode === 'high' ? diff : -diff;
        });
      }
      ranked.forEach(function (item) { list.appendChild(item); });
      items = ranked;
    };

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeType = btn.getAttribute('data-review-type') || 'all';
        apply();
      });
    });

    bar.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var visible = buttons.filter(function (btn) { return !btn.hidden; });
      var i = visible.indexOf(document.activeElement);
      if (i === -1) return;
      e.preventDefault();
      var next = e.key === 'ArrowRight' ? (i + 1) % visible.length : (i - 1 + visible.length) % visible.length;
      visible[next].focus();
      activeType = visible[next].getAttribute('data-review-type') || 'all';
      apply();
    });

    if (ratingBar) {
      ratingBar.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        var i = ratingButtons.indexOf(document.activeElement);
        if (i === -1) return;
        e.preventDefault();
        var next = e.key === 'ArrowRight' ? (i + 1) % ratingButtons.length : (i - 1 + ratingButtons.length) % ratingButtons.length;
        ratingButtons[next].focus();
        activeRating = parseFloat(ratingButtons[next].getAttribute('data-review-rating'));
        apply();
      });
    }

    if (sort) {
      var labels = { featured: '', high: 'Highest rated first', low: 'Lowest rated first' };
      sort.addEventListener('change', function () {
        sortLabel = labels[sort.value] || '';
        sortItems(sort.value);
        apply();
      });
    }

    apply();
  });

  /* ---------------- consent ---------------- */
  var consent = q('[data-consent]');
  var customise = q('[data-consent-customise]');
  var customisePanel = q('[data-consent-panel]');
  var key = 'legency-demo-consent';

  var store = function (value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* demo only */ }
  };

  if (consent) {
    var saved = null;
    try { saved = window.localStorage.getItem(key); } catch (e) { saved = null; }
    if (!saved) {
      window.setTimeout(function () { consent.hidden = false; }, 1100);
    }

    var openConsent = q('[data-open-consent]');
    if (openConsent) {
      openConsent.addEventListener('click', function () {
        consent.hidden = false;
        var first = q('[data-consent-choice]', consent);
        if (first) first.focus();
      });
    }

    if (customise && customisePanel) {
      customise.addEventListener('click', function () {
        var open = !customisePanel.hidden;
        customisePanel.hidden = open;
        customise.setAttribute('aria-expanded', open ? 'false' : 'true');
      });
    }

    qa('[data-consent-choice]', consent).forEach(function (btn) {
      btn.addEventListener('click', function () {
        store(btn.getAttribute('data-consent-choice'));
        consent.hidden = true;
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !consent.hidden) consent.hidden = true;
    });
  }
})();
