/**
 * Paper-tailored procedural 60fps Embodied AI demo renderer.
 * Automatically replaced by real <video> & <img> files as soon as you fill in
 * `video` and `poster` paths in assets/js/content.js.
 */
(function () {
  function getPalette() {
    const dark =
      document.documentElement.classList.contains("dark") ||
      (!document.documentElement.classList.contains("light") &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);

    return dark
      ? {
          bg0: "#141822",
          bg1: "#1b2232",
          grid: "rgba(130, 175, 220, 0.08)",
          primary: "#52c4f7",
          secondary: "#8eb8e5",
          gold: "#ffc845",
          coral: "#f47a6c",
          mint: "#5ad4a4",
          muted: "rgba(215, 224, 238, 0.3)",
          node: "#eaf2fb",
        }
      : {
          bg0: "#f3f6fa",
          bg1: "#e8eff7",
          grid: "rgba(4, 51, 97, 0.065)",
          primary: "#043361",
          secondary: "#2c6aa0",
          gold: "#d99100",
          coral: "#c8472b",
          mint: "#1d8a68",
          muted: "rgba(4, 51, 97, 0.25)",
          node: "#ffffff",
        };
  }

  function drawGrid(ctx, w, h, p) {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, p.bg0);
    grad.addColorStop(1, p.bg1);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = p.grid;
    ctx.lineWidth = 1;
    const step = Math.max(18, Math.round(w / 13));
    ctx.beginPath();
    for (let x = step; x < w; x += step) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, h);
    }
    for (let y = step; y < h; y += step) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(w, y + 0.5);
    }
    ctx.stroke();
  }

  // 1. Deformable Mesh Manipulation Placeholder
  function drawDeform(ctx, w, h, t, p) {
    drawGrid(ctx, w, h, p);
    const cols = 10;
    const rows = 6;
    const x0 = w * 0.16;
    const y0 = h * 0.34;
    const gw = w * 0.68;
    const gh = h * 0.44;

    // Manipulator pinch trajectory pulling top-center of deformable cloth
    const pullX = w * 0.5 + Math.sin(t * 1.45) * w * 0.14;
    const pullY = h * 0.26 + Math.cos(t * 2.9) * h * 0.05;

    const pts = [];
    for (let r = 0; r < rows; r++) {
      const row = [];
      for (let c = 0; c < cols; c++) {
        const u = c / (cols - 1);
        const v = r / (rows - 1);
        const bx = x0 + u * gw + (v - 0.5) * w * 0.08;
        const by = y0 + v * gh;
        const dx = pullX - bx;
        const dy = pullY - by;
        const dist = Math.hypot(dx, dy);
        const pull = Math.exp(-(dist * dist) / (w * w * 0.055));
        const wave = Math.sin(u * 6.5 - t * 2.4 + v * 2.5) * 4.5 * (1 - pull * 0.5);
        row.push({
          x: bx + dx * pull * 0.42,
          y: by + dy * pull * 0.52 + wave,
          stress: pull,
        });
      }
      pts.push(row);
    }

    // Mesh edges
    ctx.lineWidth = 1.25;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cur = pts[r][c];
        if (c < cols - 1) {
          const nxt = pts[r][c + 1];
          ctx.strokeStyle = cur.stress > 0.35 ? p.gold : p.secondary;
          ctx.globalAlpha = 0.35 + cur.stress * 0.55;
          ctx.beginPath();
          ctx.moveTo(cur.x, cur.y);
          ctx.lineTo(nxt.x, nxt.y);
          ctx.stroke();
        }
        if (r < rows - 1) {
          const dwn = pts[r + 1][c];
          ctx.strokeStyle = cur.stress > 0.35 ? p.gold : p.primary;
          ctx.globalAlpha = 0.3 + cur.stress * 0.55;
          ctx.beginPath();
          ctx.moveTo(cur.x, cur.y);
          ctx.lineTo(dwn.x, dwn.y);
          ctx.stroke();
        }
      }
    }

    // MPM particles
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const pt = pts[r][c];
        ctx.fillStyle = pt.stress > 0.4 ? p.coral : pt.stress > 0.2 ? p.gold : p.primary;
        ctx.globalAlpha = 0.55 + pt.stress * 0.45;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.8 + pt.stress * 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;

    // Gripper end-effector rod
    ctx.strokeStyle = p.primary;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(pullX, 0);
    ctx.lineTo(pullX, pullY);
    ctx.stroke();

    ctx.fillStyle = p.node;
    ctx.strokeStyle = p.coral;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(pullX, pullY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // 2. DexMuse: Vision + Touch + Sound Grounded at Dexterous Fingertips
  function drawDexMuse(ctx, w, h, t, p) {
    drawGrid(ctx, w, h, p);
    const cx = w * 0.5;
    const cy = h * 0.45;
    const r = Math.min(w, h) * 0.165;

    // Acoustic ripples emanating from contact
    for (let k = 0; k < 3; k++) {
      const phase = (t * 0.75 + k / 3) % 1;
      ctx.strokeStyle = p.secondary;
      ctx.globalAlpha = (1 - phase) * 0.4;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, r * (1.1 + phase * 2.1), 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Manipulated object
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.sin(t * 0.9) * 0.45);
    ctx.fillStyle = p.gold;
    ctx.globalAlpha = 0.2;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 0.92;
    ctx.strokeStyle = p.gold;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // 4 robotic fingers with fingertip tactile pulses
    for (let i = 0; i < 4; i++) {
      const baseAngle = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const squeeze = Math.sin(t * 2.1 + i * 1.5) * 0.12;
      const p0 = { x: cx + Math.cos(baseAngle) * r * 2.25, y: cy + Math.sin(baseAngle) * r * 2.25 };
      const p1 = {
        x: cx + Math.cos(baseAngle + 0.18) * r * (1.58 + squeeze * 0.6),
        y: cy + Math.sin(baseAngle + 0.18) * r * (1.58 + squeeze * 0.6),
      };
      const p2 = {
        x: cx + Math.cos(baseAngle + 0.05) * r * (1.04 + squeeze * 0.4),
        y: cy + Math.sin(baseAngle + 0.05) * r * (1.04 + squeeze * 0.4),
      };

      ctx.strokeStyle = p.primary;
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();

      const pulse = Math.sin(t * 2.1 + i * 1.5) * 0.5 + 0.5;
      ctx.strokeStyle = p.coral;
      ctx.globalAlpha = 0.25 + pulse * 0.6;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(p2.x, p2.y, 4 + pulse * 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;

      [p0, p1, p2].forEach((pt, j) => {
        ctx.fillStyle = j === 2 ? p.coral : p.node;
        ctx.strokeStyle = j === 2 ? p.coral : p.primary;
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, j === 2 ? 3.5 : 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
    }

    // Acoustic waveform strip at bottom
    ctx.strokeStyle = p.mint;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (let x = w * 0.16; x <= w * 0.84; x += 4) {
      const k = (x - w * 0.16) / (w * 0.68);
      const env = Math.sin(k * Math.PI);
      const y = h * 0.86 + Math.sin(k * 18 - t * 4.5) * 6.5 * env * (0.6 + 0.4 * Math.sin(t * 2.4));
      x === w * 0.16 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // 3. Trajectory Alignment Placeholder
  function drawTrajectory(ctx, w, h, t, p) {
    drawGrid(ctx, w, h, p);

    // Subtle optical-flow vectors across scene
    ctx.strokeStyle = p.muted;
    ctx.lineWidth = 1.1;
    for (let gx = 1; gx <= 6; gx++) {
      for (let gy = 1; gy <= 3; gy++) {
        const x = (gx / 7) * w;
        const y = (gy / 4) * h;
        const vx = Math.cos(t * 1.1 + gx * 0.6) * 8;
        const vy = Math.sin(t * 1.1 + gy * 0.9) * 5;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + vx, y + vy);
        ctx.stroke();
      }
    }

    // Drifting unaligned baseline path (dashed coral)
    ctx.strokeStyle = p.coral;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const u = i / 40;
      const x = w * (0.14 + u * 0.72);
      const drift = u * u * h * 0.22 * (0.85 + 0.15 * Math.sin(t * 1.8));
      const y = h * 0.64 - Math.sin(u * Math.PI) * h * 0.24 + drift;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    // Stabilized target trajectory (solid navy -> gold)
    const ptAt = (u) => ({
      x: w * (0.14 + u * 0.72),
      y: h * 0.64 - Math.sin(u * Math.PI) * h * 0.28,
    });

    ctx.strokeStyle = p.primary;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const pt = ptAt(i / 40);
      i ? ctx.lineTo(pt.x, pt.y) : ctx.moveTo(pt.x, pt.y);
    }
    ctx.stroke();

    // Target placement zone + temporally weighted alignment rings
    const goal = ptAt(1);
    ctx.strokeStyle = p.gold;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(goal.x, goal.y, 10 + Math.sin(t * 2.5) * 2.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = p.gold;
    ctx.beginPath();
    ctx.arc(goal.x, goal.y, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Moving VLA end-effector token
    const u = (t * 0.36) % 1;
    const cur = ptAt(u);
    ctx.fillStyle = p.node;
    ctx.strokeStyle = p.gold;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cur.x, cur.y, 5.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // 4. Elephant: Blind Tactile Contact Reconstruction
  function drawElephant(ctx, w, h, t, p) {
    drawGrid(ctx, w, h, p);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rx = Math.min(w, h) * 0.3;
    const ry = Math.min(w, h) * 0.24;

    // Hidden object contour faint wireframe
    ctx.strokeStyle = p.muted;
    ctx.lineWidth = 1.2;
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    for (let i = 0; i <= 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      const rr = 1 + 0.14 * Math.sin(a * 3);
      const x = cx + Math.cos(a) * rx * rr;
      const y = cy + Math.sin(a) * ry * rr;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.setLineDash([]);

    // Sparse tactile contacts lighting up sequentially
    const contacts = 14;
    const activeIdx = Math.floor(t * 2.4) % contacts;
    for (let i = 0; i < contacts; i++) {
      const a = (i / contacts) * Math.PI * 2;
      const rr = 1 + 0.14 * Math.sin(a * 3);
      const x = cx + Math.cos(a) * rx * rr;
      const y = cy + Math.sin(a) * ry * rr;
      const age = (activeIdx - i + contacts) % contacts;
      const alpha = Math.max(0.18, 1 - age / 9);

      ctx.fillStyle = age === 0 ? p.gold : p.primary;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(x, y, age === 0 ? 4.8 : 3, 0, Math.PI * 2);
      ctx.fill();

      if (age === 0) {
        ctx.strokeStyle = p.gold;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }

  // 5. RoboGuardian: Fault-Aware Execution & Memory Loop
  function drawGuardian(ctx, w, h, t, p) {
    drawGrid(ctx, w, h, p);
    const nodes = [
      { x: w * 0.22, y: h * 0.5 },
      { x: w * 0.44, y: h * 0.3 },
      { x: w * 0.72, y: h * 0.36 },
      { x: w * 0.62, y: h * 0.7 },
    ];

    ctx.strokeStyle = p.secondary;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    nodes.forEach((n, idx) => {
      const nxt = nodes[(idx + 1) % nodes.length];
      ctx.moveTo(n.x, n.y);
      ctx.lineTo(nxt.x, nxt.y);
    });
    ctx.stroke();

    const step = (t * 0.85) % nodes.length;
    const idx = Math.floor(step);
    const frac = step - idx;
    const a = nodes[idx];
    const b = nodes[(idx + 1) % nodes.length];
    const px = a.x + (b.x - a.x) * frac;
    const py = a.y + (b.y - a.y) * frac;

    nodes.forEach((n, i) => {
      const isFaultCheck = i === 2;
      ctx.fillStyle = isFaultCheck ? p.mint : p.node;
      ctx.strokeStyle = isFaultCheck ? p.mint : p.primary;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(n.x, n.y, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    ctx.fillStyle = p.gold;
    ctx.beginPath();
    ctx.arc(px, py, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  const RENDERERS = {
    deform: drawDeform,
    dexmuse: drawDexMuse,
    trajectory: drawTrajectory,
    elephant: drawElephant,
    guardian: drawGuardian,
  };

  function setupCanvas(canvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(120, Math.round(rect.width || canvas.clientWidth || 320));
    const h = Math.max(75, Math.round(rect.height || canvas.clientHeight || 200));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  window.EmbodiedDemos = {
    renderStill(canvas, kind, t = 1.2) {
      const fn = RENDERERS[kind] || drawDeform;
      const { ctx, w, h } = setupCanvas(canvas);
      fn(ctx, w, h, t, getPalette());
    },

    createController(canvas, kind, { autoPlay = false } = {}) {
      const fn = RENDERERS[kind] || drawDeform;
      let raf = null;
      let running = false;
      let elapsed = 1.2;
      let lastTs = 0;

      const draw = () => {
        const { ctx, w, h } = setupCanvas(canvas);
        fn(ctx, w, h, elapsed, getPalette());
      };

      const step = (ts) => {
        if (!running) return;
        if (!lastTs) lastTs = ts;
        elapsed += Math.min(0.05, (ts - lastTs) / 1000);
        lastTs = ts;
        draw();
        raf = requestAnimationFrame(step);
      };

      const start = () => {
        if (running) return;
        running = true;
        lastTs = 0;
        raf = requestAnimationFrame(step);
      };

      const stop = () => {
        running = false;
        if (raf) cancelAnimationFrame(raf);
        raf = null;
      };

      requestAnimationFrame(() => {
        draw();
        if (autoPlay) start();
      });

      return { start, stop, redraw: draw };
    },
  };
})();
