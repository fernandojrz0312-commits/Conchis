/* ==========================================================================
   TULIPANES PARA SALALI - ROMPECABEZAS (18) + CUENTOS NARRADOS ILUSTRADOS (5)
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. MOTOR DE AUDIO SINTETIZADO (SIN DEPENDENCIAS EXTERNAS)
// --------------------------------------------------------------------------
class SoundEngine {
  constructor() {
    this.enabled = true;
    this.ctx = null;
    this.lullabyTimer = null;
    this.lullabyPlaying = false;
  }

  ensureCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  playTone(freq, duration = 0.25, type = "sine", gainVal = 0.12, delay = 0) {
    if (!this.enabled) return;
    this.ensureCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  playSnap() {
    this.playTone(587.33, 0.18, "sine", 0.13, 0);      // D5
    this.playTone(880.00, 0.24, "triangle", 0.10, 0.06); // A5
  }

  playGentleError() {
    this.playTone(260, 0.16, "sine", 0.06, 0);
  }

  playVictorySparkle() {
    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5 E5 G5 C6 E6
    notes.forEach((n, idx) => {
      this.playTone(n, 0.55, "sine", 0.12, idx * 0.11);
      this.playTone(n * 1.5, 0.45, "triangle", 0.04, idx * 0.11 + 0.04);
    });
  }

  startLullaby() {
    this.stopLullaby();
    this.lullabyPlaying = true;
    const melody = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.00, 698.46];
    let step = 0;
    this.lullabyTimer = setInterval(() => {
      if (!this.enabled || !this.lullabyPlaying) return;
      const note = melody[step % melody.length];
      this.playTone(note, 0.9, "sine", 0.035, 0);
      step++;
    }, 950);
  }

  stopLullaby() {
    this.lullabyPlaying = false;
    if (this.lullabyTimer) {
      clearInterval(this.lullabyTimer);
      this.lullabyTimer = null;
    }
  }
}

const soundFX = new SoundEngine();

// --------------------------------------------------------------------------
// 2. GENERADOR DE ILUSTRACIONES HD PARA LOS 18 ROMPECABEZAS
// --------------------------------------------------------------------------
function drawTulipBloom(ctx, x, y, scale, colorMain, colorLight, angle = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);

  // Tallo
  ctx.strokeStyle = "#2e7d32";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, 18);
  ctx.quadraticCurveTo(6, 85, 0, 165);
  ctx.stroke();

  // Hoja
  ctx.fillStyle = "#43a047";
  ctx.beginPath();
  ctx.moveTo(2, 95);
  ctx.quadraticCurveTo(45, 62, 34, 24);
  ctx.quadraticCurveTo(10, 56, 2, 95);
  ctx.fill();

  // Pétalo central
  const grad = ctx.createLinearGradient(0, -38, 0, 24);
  grad.addColorStop(0, colorLight);
  grad.addColorStop(1, colorMain);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(0, -8, 17, 30, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pétalo izquierdo
  ctx.beginPath();
  ctx.moveTo(-4, 22);
  ctx.bezierCurveTo(-30, 14, -28, -26, -8, -34);
  ctx.bezierCurveTo(-2, -16, -2, 8, -4, 22);
  ctx.fill();

  // Pétalo derecho
  ctx.beginPath();
  ctx.moveTo(4, 22);
  ctx.bezierCurveTo(30, 14, 28, -26, 8, -34);
  ctx.bezierCurveTo(2, -16, 2, 8, 4, 22);
  ctx.fill();

  ctx.restore();
}

function drawSalaliRibbonTag(ctx, text = "Tulipanes para Salali") {
  ctx.save();
  ctx.fillStyle = "rgba(255, 255, 255, 0.86)";
  ctx.shadowColor = "rgba(190, 50, 100, 0.22)";
  ctx.shadowBlur = 14;
  roundRectPath(ctx, 185, 646, 350, 46, 23);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "rgba(232, 74, 127, 0.45)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#be185d";
  ctx.font = "bold 21px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`🌷 ${text} ✨`, 360, 670);
  ctx.restore();
}

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawLegoStuds(ctx, x, y, w, h, cols, rows, color) {
  ctx.save();
  ctx.fillStyle = color;
  roundRectPath(ctx, x, y, w, h, 8);
  ctx.fill();
  ctx.strokeStyle = "rgba(0,0,0,0.16)";
  ctx.lineWidth = 2;
  ctx.stroke();

  const cellW = w / cols;
  const cellH = h / rows;
  const r = Math.min(cellW, cellH) * 0.27;
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const cx = x + cellW * (i + 0.5);
      const cy = y + cellH * (j + 0.5);
      ctx.fillStyle = "rgba(0,0,0,0.18)";
      ctx.beginPath();
      ctx.arc(cx + 2, cy + 3, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(255,255,255,0.38)";
      ctx.beginPath();
      ctx.arc(cx - r * 0.28, cy - r * 0.28, r * 0.42, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawPorscheCar(ctx, bodyColor, accentColor, bgTop, bgBottom, label) {
  // Fondo escénico
  const bg = ctx.createLinearGradient(0, 0, 0, 720);
  bg.addColorStop(0, bgTop);
  bg.addColorStop(0.66, bgBottom);
  bg.addColorStop(0.67, "#2a2d3a");
  bg.addColorStop(1, "#181a22");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 720, 720);

  // Sol / Luna decorativa
  ctx.fillStyle = "rgba(255, 250, 220, 0.35)";
  ctx.beginPath();
  ctx.arc(540, 175, 78, 0, Math.PI * 2);
  ctx.fill();

  // Líneas de pista / carretera
  ctx.strokeStyle = "rgba(255,255,255,0.28)";
  ctx.lineWidth = 6;
  ctx.setLineDash([34, 26]);
  ctx.beginPath();
  ctx.moveTo(0, 565);
  ctx.lineTo(720, 565);
  ctx.stroke();
  ctx.setLineDash([]);

  // Sombra bajo el Porsche
  ctx.fillStyle = "rgba(0, 0, 0, 0.48)";
  ctx.beginPath();
  ctx.ellipse(360, 505, 275, 26, 0, 0, Math.PI * 2);
  ctx.fill();

  // Alerón trasero estilo GT3
  ctx.fillStyle = "#1f2937";
  ctx.beginPath();
  ctx.moveTo(115, 360);
  ctx.lineTo(148, 326);
  ctx.lineTo(176, 330);
  ctx.lineTo(156, 366);
  ctx.closePath();
  ctx.fill();
  roundRectPath(ctx, 94, 316, 98, 13, 6);
  ctx.fill();

  // Carrocería Porsche 911 silueta fluida
  const carGrad = ctx.createLinearGradient(0, 290, 0, 495);
  carGrad.addColorStop(0, bodyColor);
  carGrad.addColorStop(1, accentColor);
  ctx.fillStyle = carGrad;
  ctx.beginPath();
  ctx.moveTo(105, 455);
  ctx.quadraticCurveTo(98, 392, 145, 368);
  ctx.quadraticCurveTo(235, 304, 342, 298);
  ctx.quadraticCurveTo(432, 298, 498, 358);
  ctx.quadraticCurveTo(598, 372, 625, 418);
  ctx.quadraticCurveTo(632, 464, 598, 474);
  ctx.lineTo(125, 474);
  ctx.closePath();
  ctx.fill();

  // Ventanas polarizadas deportivas
  ctx.fillStyle = "#1e293b";
  ctx.beginPath();
  ctx.moveTo(222, 356);
  ctx.quadraticCurveTo(285, 312, 355, 312);
  ctx.quadraticCurveTo(418, 312, 468, 356);
  ctx.closePath();
  ctx.fill();

  // Reflejo cristal
  ctx.strokeStyle = "rgba(255,255,255,0.45)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(255, 346);
  ctx.lineTo(315, 320);
  ctx.stroke();

  // Faro delantero ovalado clásico Porsche
  ctx.fillStyle = "#fef9c3";
  ctx.beginPath();
  ctx.ellipse(575, 396, 22, 13, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Luz trasera LED continua
  ctx.fillStyle = "#ef4444";
  roundRectPath(ctx, 106, 396, 48, 9, 4);
  ctx.fill();

  // Toma de aire lateral
  ctx.fillStyle = "rgba(15, 23, 42, 0.65)";
  roundRectPath(ctx, 275, 412, 58, 22, 10);
  ctx.fill();

  // Ruedas y rines deportivos
  [210, 505].forEach((wx) => {
    ctx.fillStyle = "#111827";
    ctx.beginPath();
    ctx.arc(wx, 472, 54, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#d1d5db";
    ctx.beginPath();
    ctx.arc(wx, 472, 36, 0, Math.PI * 2);
    ctx.fill();

    // Pinza de freno dorada/rosa
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath();
    ctx.arc(wx - 12, 462, 11, 0, Math.PI * 2);
    ctx.fill();

    // Radios del rin
    ctx.strokeStyle = "#374151";
    ctx.lineWidth = 4;
    for (let a = 0; a < 5; a++) {
      const ang = (a * Math.PI * 2) / 5;
      ctx.beginPath();
      ctx.moveTo(wx, 472);
      ctx.lineTo(wx + Math.cos(ang) * 33, 472 + Math.sin(ang) * 33);
      ctx.stroke();
    }

    ctx.fillStyle = "#1f2937";
    ctx.beginPath();
    ctx.arc(wx, 472, 9, 0, Math.PI * 2);
    ctx.fill();
  });

  drawSalaliRibbonTag(ctx, label);
}

// Catálogo de 18 Rompecabezas (6 Tulipanes para Salali, 6 LEGO, 6 Carritos Porsche)
const PUZZLES_DATA = [
  // --- 6 TULIPANES PARA SALALI ---
  {
    id: "tulip-1",
    category: "tulipanes",
    categoryLabel: "🌷 Tulipanes para Salali",
    title: "Ramo de Tulipanes en Florero",
    dedication: "Tulipanes para Salali · Edición Especial",
    description: "Un hermoso florero lleno de tulipanes amarillos, rosas y coral junto a la ventana.",
    imageUrl: "assets/tulipanes-salali-1.jpg",
    render(ctx) {
      // Fallback si se abre sin carpeta assets
      const bg = ctx.createLinearGradient(0, 0, 0, 720);
      bg.addColorStop(0, "#f3f4f6");
      bg.addColorStop(1, "#e5e7eb");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 720, 720);

      // Mesa mármol
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.ellipse(360, 620, 270, 70, 0, 0, Math.PI * 2);
      ctx.fill();

      // Florero
      ctx.fillStyle = "rgba(219, 234, 254, 0.72)";
      ctx.beginPath();
      ctx.ellipse(360, 505, 68, 92, 0, 0, Math.PI * 2);
      ctx.fill();

      const palette = [
        ["#e11d48", "#fda4af", -0.35, 250, 240],
        ["#f59e0b", "#fde047", -0.18, 305, 200],
        ["#ec4899", "#f9a8d4", 0.02, 360, 185],
        ["#fb7185", "#fecdd3", 0.20, 415, 205],
        ["#eab308", "#fef08a", 0.36, 470, 245]
      ];
      palette.forEach(([c1, c2, ang, x, y]) => drawTulipBloom(ctx, x, y, 1.35, c1, c2, ang));
      drawSalaliRibbonTag(ctx, "Tulipanes para Salali");
    }
  },
  {
    id: "tulip-2",
    category: "tulipanes",
    categoryLabel: "🌷 Tulipanes para Salali",
    title: "Campo de Tulipanes al Atardecer",
    dedication: "Tulipanes para Salali · Horizonte Dorado",
    description: "Un valle infinito de tulipanes brillando bajo los últimos rayos dorados del sol.",
    render(ctx) {
      const sky = ctx.createLinearGradient(0, 0, 0, 420);
      sky.addColorStop(0, "#ffedd5");
      sky.addColorStop(0.5, "#fbcfe8");
      sky.addColorStop(1, "#fde68a");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, 720, 420);

      ctx.fillStyle = "rgba(255, 251, 235, 0.85)";
      ctx.beginPath();
      ctx.arc(360, 240, 95, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#86efac";
      ctx.beginPath();
      ctx.moveTo(0, 350);
      ctx.quadraticCurveTo(360, 290, 720, 350);
      ctx.lineTo(720, 720);
      ctx.lineTo(0, 720);
      ctx.fill();

      ctx.fillStyle = "#4ade80";
      ctx.fillRect(0, 410, 720, 310);

      const colors = [
        ["#e11d48", "#fda4af"],
        ["#f59e0b", "#fef08a"],
        ["#db2777", "#f9a8d4"],
        ["#ea580c", "#fdba74"]
      ];
      for (let row = 0; row < 4; row++) {
        const y = 375 + row * 68;
        const sc = 0.72 + row * 0.16;
        for (let i = 0; i < 8; i++) {
          const x = 65 + i * 85 + (row % 2) * 24;
          const [c1, c2] = colors[(i + row) % colors.length];
          drawTulipBloom(ctx, x, y, sc, c1, c2, ((i % 3) - 1) * 0.08);
        }
      }
      drawSalaliRibbonTag(ctx, "Tulipanes para Salali");
    }
  },
  {
    id: "tulip-3",
    category: "tulipanes",
    categoryLabel: "🌷 Tulipanes para Salali",
    title: "Bouquet Rosa con Lazo de Seda",
    dedication: "Tulipanes para Salali · Detalle Dulce",
    description: "Tulipanes rosados y magenta envueltos con un moño satinado dedicado a Salali.",
    render(ctx) {
      const bg = ctx.createRadialGradient(360, 340, 40, 360, 360, 480);
      bg.addColorStop(0, "#fff1f2");
      bg.addColorStop(1, "#ffe4e6");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 720, 720);

      // Envoltura pastel
      ctx.fillStyle = "#fed7aa";
      ctx.beginPath();
      ctx.moveTo(190, 280);
      ctx.lineTo(530, 280);
      ctx.lineTo(410, 595);
      ctx.lineTo(310, 595);
      ctx.closePath();
      ctx.fill();

      const spots = [
        [245, 235, -0.32, "#ec4899", "#fbcfe8"],
        [305, 195, -0.15, "#f43f5e", "#fecdd3"],
        [360, 175, 0.00, "#db2777", "#f9a8d4"],
        [418, 198, 0.16, "#fb7185", "#ffe4e6"],
        [475, 240, 0.34, "#e11d48", "#fda4af"],
        [325, 255, -0.08, "#f472b6", "#fce7f3"],
        [398, 255, 0.10, "#ec4899", "#fbcfe8"]
      ];
      spots.forEach(([x, y, ang, c1, c2]) => drawTulipBloom(ctx, x, y, 1.25, c1, c2, ang));

      // Lazo de seda
      ctx.fillStyle = "#e11d48";
      ctx.beginPath();
      ctx.ellipse(322, 470, 42, 22, -0.3, 0, Math.PI * 2);
      ctx.ellipse(398, 470, 42, 22, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(360, 470, 16, 0, Math.PI * 2);
      ctx.fill();

      drawSalaliRibbonTag(ctx, "Tulipanes para Salali");
    }
  },
  {
    id: "tulip-4",
    category: "tulipanes",
    categoryLabel: "🌷 Tulipanes para Salali",
    title: "Jardín Nocturno de Tulipanes y Luciérnagas",
    dedication: "Tulipanes para Salali · Noche Mágica",
    description: "Bajo la luna creciente, los tulipanes brillan rodeados de pequeñas luciérnagas doradas.",
    render(ctx) {
      const sky = ctx.createLinearGradient(0, 0, 0, 720);
      sky.addColorStop(0, "#1e1b4b");
      sky.addColorStop(0.65, "#312e81");
      sky.addColorStop(1, "#064e3b");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, 720, 720);

      // Luna
      ctx.fillStyle = "#fef9c3";
      ctx.beginPath();
      ctx.arc(545, 130, 52, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1e1b4b";
      ctx.beginPath();
      ctx.arc(522, 118, 46, 0, Math.PI * 2);
      ctx.fill();

      // Estrellas
      for (let i = 0; i < 38; i++) {
        ctx.fillStyle = "rgba(255,255,255,0.75)";
        ctx.beginPath();
        ctx.arc((i * 193) % 700 + 10, (i * 97) % 340 + 15, (i % 3) + 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      const rowX = [125, 240, 360, 480, 595];
      rowX.forEach((x, idx) => {
        drawTulipBloom(ctx, x, 390 + (idx % 2) * 28, 1.35, idx % 2 === 0 ? "#fb7185" : "#fbbf24", "#fff1f2", (idx - 2) * 0.06);
      });

      // Luciérnagas
      for (let f = 0; f < 16; f++) {
        const fx = 80 + ((f * 137) % 560);
        const fy = 250 + ((f * 89) % 320);
        const glow = ctx.createRadialGradient(fx, fy, 1, fx, fy, 18);
        glow.addColorStop(0, "#fef08a");
        glow.addColorStop(1, "rgba(254, 240, 138, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(fx, fy, 18, 0, Math.PI * 2);
        ctx.fill();
      }

      drawSalaliRibbonTag(ctx, "Tulipanes para Salali");
    }
  },
  {
    id: "tulip-5",
    category: "tulipanes",
    categoryLabel: "🌷 Tulipanes para Salali",
    title: "Canasta Primaveral de Tulipanes",
    dedication: "Tulipanes para Salali · Mañana Soleada",
    description: "Una canasta tejida rebosante de tulipanes frescos y mariposas primaverales.",
    render(ctx) {
      const bg = ctx.createLinearGradient(0, 0, 0, 720);
      bg.addColorStop(0, "#e0f2fe");
      bg.addColorStop(0.7, "#fef9c3");
      bg.addColorStop(1, "#fde68a");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 720, 720);

      // Asa de canasta
      ctx.strokeStyle = "#b45309";
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.arc(360, 370, 165, Math.PI, 0);
      ctx.stroke();

      const blooms = [
        [235, 315, -0.25, "#f43f5e", "#fecdd3"],
        [295, 285, -0.12, "#f59e0b", "#fef08a"],
        [360, 275, 0, "#ec4899", "#fbcfe8"],
        [425, 285, 0.12, "#fb7185", "#ffe4e6"],
        [485, 315, 0.25, "#eab308", "#fef9c3"]
      ];
      blooms.forEach(([x, y, a, c1, c2]) => drawTulipBloom(ctx, x, y, 1.25, c1, c2, a));

      // Canasta tejida
      ctx.fillStyle = "#d97706";
      ctx.beginPath();
      ctx.moveTo(185, 390);
      ctx.lineTo(535, 390);
      ctx.lineTo(485, 575);
      ctx.lineTo(235, 575);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#92400e";
      ctx.lineWidth = 4;
      for (let y = 420; y <= 550; y += 32) {
        ctx.beginPath();
        ctx.moveTo(205, y);
        ctx.lineTo(515, y);
        ctx.stroke();
      }

      drawSalaliRibbonTag(ctx, "Tulipanes para Salali");
    }
  },
  {
    id: "tulip-6",
    category: "tulipanes",
    categoryLabel: "🌷 Tulipanes para Salali",
    title: "Corazón de Tulipanes sobre Mármol",
    dedication: "Tulipanes para Salali · Hecho con Amor",
    description: "Un corazón formado por decenas de tulipanes coloridos sobre mármol blanco.",
    render(ctx) {
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(0, 0, 720, 720);

      // Vetas suaves de mármol
      ctx.strokeStyle = "rgba(203, 213, 225, 0.55)";
      ctx.lineWidth = 3;
      for (let i = 0; i < 9; i++) {
        ctx.beginPath();
        ctx.moveTo(0, i * 85);
        ctx.bezierCurveTo(240, i * 85 + 40, 480, i * 85 - 35, 720, i * 85 + 20);
        ctx.stroke();
      }

      // Puntos en forma de corazón
      const heartColors = ["#e11d48", "#ec4899", "#fb7185", "#f59e0b", "#f472b6"];
      for (let t = 0; t < Math.PI * 2; t += 0.24) {
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        const px = 360 + hx * 13.5;
        const py = 335 + hy * 13.5;
        const c = heartColors[Math.floor(t * 5) % heartColors.length];
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(px, py, 24, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "rgba(255,255,255,0.45)";
        ctx.beginPath();
        ctx.arc(px - 6, py - 6, 8, 0, Math.PI * 2);
        ctx.fill();
      }

      drawSalaliRibbonTag(ctx, "Tulipanes para Salali");
    }
  },

  // --- 6 COLECCIÓN LEGO ---
  {
    id: "lego-1",
    category: "lego",
    categoryLabel: "🧱 LEGO",
    title: "Ramo Botánico de Tulipanes LEGO",
    dedication: "Colección LEGO para Salali · Set Botánico",
    description: "Tulipanes construidos pieza por pieza con bloques LEGO que nunca se marchitan.",
    render(ctx) {
      const bg = ctx.createLinearGradient(0, 0, 0, 720);
      bg.addColorStop(0, "#eff6ff");
      bg.addColorStop(1, "#fce7f3");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 720, 720);

      // Florero de bloques LEGO blancos y celestes
      drawLegoStuds(ctx, 270, 430, 180, 52, 4, 1, "#bae6fd");
      drawLegoStuds(ctx, 250, 482, 220, 55, 5, 1, "#ffffff");
      drawLegoStuds(ctx, 270, 537, 180, 55, 4, 1, "#e0f2fe");

      // Tallos LEGO verdes
      [285, 360, 435].forEach((sx, idx) => {
        drawLegoStuds(ctx, sx - 12, 245 + (idx % 2) * 20, 24, 185, 1, 5, "#22c55e");
      });

      // Flores LEGO con studs
      drawLegoStuds(ctx, 232, 165, 106, 85, 3, 2, "#f43f5e");
      drawLegoStuds(ctx, 307, 130, 106, 95, 3, 2, "#facc15");
      drawLegoStuds(ctx, 382, 170, 106, 85, 3, 2, "#ec4899");

      drawSalaliRibbonTag(ctx, "Tulipanes LEGO para Salali");
    }
  },
  {
    id: "lego-2",
    category: "lego",
    categoryLabel: "🧱 LEGO",
    title: "Minifigura Astronauta Clásico LEGO",
    dedication: "Colección LEGO para Salali · Aventura Espacial",
    description: "Un simpático astronauta LEGO explorando las estrellas con su traje espacial.",
    render(ctx) {
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, 720, 720);

      for (let i = 0; i < 45; i++) {
        ctx.fillStyle = i % 3 === 0 ? "#fde047" : "#ffffff";
        ctx.beginPath();
        ctx.arc((i * 157) % 700 + 10, (i * 113) % 520 + 10, (i % 3) + 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Base lunar de bloques
      drawLegoStuds(ctx, 140, 560, 440, 55, 8, 1, "#94a3b8");

      // Piernas LEGO
      drawLegoStuds(ctx, 275, 425, 78, 135, 2, 3, "#f8fafc");
      drawLegoStuds(ctx, 367, 425, 78, 135, 2, 3, "#f8fafc");

      // Torso LEGO
      drawLegoStuds(ctx, 260, 275, 200, 150, 4, 3, "#ffffff");
      // Emblema espacial dorado
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath();
      ctx.arc(360, 345, 30, 0, Math.PI * 2);
      ctx.fill();

      // Cabeza amarilla LEGO + casco
      ctx.fillStyle = "#ef4444";
      roundRectPath(ctx, 290, 130, 140, 135, 48);
      ctx.fill();

      ctx.fillStyle = "#facc15";
      roundRectPath(ctx, 308, 155, 104, 92, 26);
      ctx.fill();

      // Ojos y sonrisa clásica LEGO
      ctx.fillStyle = "#111827";
      ctx.beginPath();
      ctx.arc(338, 192, 7, 0, Math.PI * 2);
      ctx.arc(382, 192, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#111827";
      ctx.beginPath();
      ctx.arc(360, 204, 22, 0.2, Math.PI - 0.2);
      ctx.stroke();

      drawSalaliRibbonTag(ctx, "LEGO Espacial para Salali");
    }
  },
  {
    id: "lego-3",
    category: "lego",
    categoryLabel: "🧱 LEGO",
    title: "Súper Auto Deportivo LEGO Rojo",
    dedication: "Colección LEGO para Salali · Velocidad en Bloques",
    description: "Un bólido rojo armado con bloques LEGO Technic listo para cruzar la meta.",
    render(ctx) {
      const bg = ctx.createLinearGradient(0, 0, 0, 720);
      bg.addColorStop(0, "#fef3c7");
      bg.addColorStop(1, "#fde68a");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 720, 720);

      // Pista
      ctx.fillStyle = "#334155";
      ctx.fillRect(0, 470, 720, 250);

      // Chasis LEGO
      drawLegoStuds(ctx, 135, 365, 450, 75, 9, 2, "#ef4444");
      drawLegoStuds(ctx, 235, 290, 220, 75, 5, 2, "#dc2626");
      // Parabrisas azul translúcido
      drawLegoStuds(ctx, 365, 295, 85, 65, 2, 2, "#38bdf8");
      // Alerón LEGO
      drawLegoStuds(ctx, 115, 315, 55, 25, 2, 1, "#1e293b");

      // Llantas LEGO
      [225, 495].forEach((wx) => {
        ctx.fillStyle = "#0f172a";
        ctx.beginPath();
        ctx.arc(wx, 455, 54, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#facc15";
        ctx.beginPath();
        ctx.arc(wx, 455, 24, 0, Math.PI * 2);
        ctx.fill();
      });

      drawSalaliRibbonTag(ctx, "Auto LEGO para Salali");
    }
  },
  {
    id: "lego-4",
    category: "lego",
    categoryLabel: "🧱 LEGO",
    title: "Castillo Encantado de Bloques LEGO",
    dedication: "Colección LEGO para Salali · Reino de Fantasía",
    description: "Torres coloridas, banderines y muros armados con bloques LEGO.",
    render(ctx) {
      const sky = ctx.createLinearGradient(0, 0, 0, 720);
      sky.addColorStop(0, "#bae6fd");
      sky.addColorStop(1, "#e0f2fe");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, 720, 720);

      ctx.fillStyle = "#4ade80";
      ctx.fillRect(0, 530, 720, 190);

      // Torres laterales
      drawLegoStuds(ctx, 145, 250, 115, 290, 3, 6, "#f472b6");
      drawLegoStuds(ctx, 460, 250, 115, 290, 3, 6, "#f472b6");
      // Cuerpo central
      drawLegoStuds(ctx, 260, 320, 200, 220, 5, 5, "#ffffff");
      // Puerta arqueada
      ctx.fillStyle = "#92400e";
      roundRectPath(ctx, 322, 425, 76, 115, 38);
      ctx.fill();

      // Techos triangulares
      [202, 517].forEach((cx) => {
        ctx.fillStyle = "#8b5cf6";
        ctx.beginPath();
        ctx.moveTo(cx - 68, 250);
        ctx.lineTo(cx, 155);
        ctx.lineTo(cx + 68, 250);
        ctx.closePath();
        ctx.fill();
      });

      drawSalaliRibbonTag(ctx, "Castillo LEGO para Salali");
    }
  },
  {
    id: "lego-5",
    category: "lego",
    categoryLabel: "🧱 LEGO",
    title: "Robot Explorador LEGO",
    dedication: "Colección LEGO para Salali · Amigo Mecánico",
    description: "Un robot amigable de bloques amarillos y azules con visor luminoso.",
    render(ctx) {
      ctx.fillStyle = "#f1f5f9";
      ctx.fillRect(0, 0, 720, 720);

      // Antena
      drawLegoStuds(ctx, 348, 95, 24, 55, 1, 2, "#ef4444");
      // Cabeza
      drawLegoStuds(ctx, 265, 150, 190, 110, 4, 2, "#facc15");
      // Visor
      ctx.fillStyle = "#0284c7";
      roundRectPath(ctx, 290, 180, 140, 45, 14);
      ctx.fill();

      // Cuerpo
      drawLegoStuds(ctx, 235, 275, 250, 185, 5, 4, "#3b82f6");
      // Brazos
      drawLegoStuds(ctx, 155, 290, 65, 145, 2, 3, "#facc15");
      drawLegoStuds(ctx, 500, 290, 65, 145, 2, 3, "#facc15");
      // Piernas
      drawLegoStuds(ctx, 265, 470, 75, 125, 2, 3, "#64748b");
      drawLegoStuds(ctx, 380, 470, 75, 125, 2, 3, "#64748b");

      drawSalaliRibbonTag(ctx, "Robot LEGO para Salali");
    }
  },
  {
    id: "lego-6",
    category: "lego",
    categoryLabel: "🧱 LEGO",
    title: "Mosaico Corazón LEGO Art",
    dedication: "Colección LEGO para Salali · Pixel Art",
    description: "Un cuadro artístico armado con cientos de piezas circulares LEGO de colores.",
    render(ctx) {
      ctx.fillStyle = "#1e1b4b";
      ctx.fillRect(0, 0, 720, 720);

      const heartMap = [
        "01100110",
        "11111111",
        "11111111",
        "11111111",
        "01111110",
        "00111100",
        "00011000"
      ];
      const colors = ["#f43f5e", "#ec4899", "#fb7185", "#f59e0b"];
      const startX = 120;
      const startY = 125;
      const step = 60;

      for (let r = 0; r < heartMap.length; r++) {
        for (let c = 0; c < heartMap[r].length; c++) {
          const cx = startX + c * step + 30;
          const cy = startY + r * step + 30;
          const active = heartMap[r][c] === "1";
          ctx.fillStyle = active ? colors[(r + c) % colors.length] : "#312e81";
          ctx.beginPath();
          ctx.arc(cx, cy, 23, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "rgba(255,255,255,0.28)";
          ctx.beginPath();
          ctx.arc(cx - 6, cy - 6, 8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      drawSalaliRibbonTag(ctx, "Mosaico LEGO para Salali");
    }
  },

  // --- 6 CARRITOS PORSCHE ---
  {
    id: "porsche-1",
    category: "porsche",
    categoryLabel: "🏎️ Carritos Porsche",
    title: "Porsche 911 GT3 RS (Rosa Pétalo)",
    dedication: "Edición Porsche para Salali · Rosa Pétalo",
    description: "Un Porsche 911 GT3 RS en tono rosa pétalo inspirado en los tulipanes de Salali.",
    render(ctx) {
      drawPorscheCar(ctx, "#f472b6", "#db2777", "#ffe4e6", "#fed7aa", "Porsche Rosa para Salali");
    }
  },
  {
    id: "porsche-2",
    category: "porsche",
    categoryLabel: "🏎️ Carritos Porsche",
    title: "Porsche Taycan Turbo S (Azul Hielo)",
    dedication: "Edición Porsche para Salali · Azul Hielo",
    description: "Elegancia eléctrica y aerodinámica pura bajo un cielo despejado.",
    render(ctx) {
      drawPorscheCar(ctx, "#38bdf8", "#0284c7", "#e0f2fe", "#bae6fd", "Porsche Taycan para Salali");
    }
  },
  {
    id: "porsche-3",
    category: "porsche",
    categoryLabel: "🏎️ Carritos Porsche",
    title: "Porsche 911 Carrera (Amarillo Racing)",
    dedication: "Edición Porsche para Salali · Amarillo Sol",
    description: "Clásico deportivo amarillo brillante recorriendo la avenida al atardecer.",
    render(ctx) {
      drawPorscheCar(ctx, "#facc15", "#eab308", "#fef9c3", "#fed7aa", "Porsche Amarillo para Salali");
    }
  },
  {
    id: "porsche-4",
    category: "porsche",
    categoryLabel: "🏎️ Carritos Porsche",
    title: "Porsche 718 Cayman GT4 (Rojo Carmín)",
    dedication: "Edición Porsche para Salali · Rojo Carmín",
    description: "Líneas deportivas perfectas en rojo intenso sobre el asfalto nocturno.",
    render(ctx) {
      drawPorscheCar(ctx, "#ef4444", "#b91c1c", "#fee2e2", "#fbcfe8", "Porsche GT4 para Salali");
    }
  },
  {
    id: "porsche-5",
    category: "porsche",
    categoryLabel: "🏎️ Carritos Porsche",
    title: "Porsche 918 Spyder (Plata Metálico)",
    dedication: "Edición Porsche para Salali · Plata Estelar",
    description: "Un superdeportivo plateado con destellos metálicos en pista.",
    render(ctx) {
      drawPorscheCar(ctx, "#e2e8f0", "#94a3b8", "#f1f5f9", "#cbd5e1", "Porsche Spyder para Salali");
    }
  },
  {
    id: "porsche-6",
    category: "porsche",
    categoryLabel: "🏎️ Carritos Porsche",
    title: "Porsche Blanco Perla bajo la Luna",
    dedication: "Edición Porsche para Salali · Paseo Nocturno",
    description: "Un Porsche blanco perla viajando bajo las estrellas y la luz de la luna.",
    render(ctx) {
      drawPorscheCar(ctx, "#ffffff", "#e2e8f0", "#1e1b4b", "#312e81", "Porsche Nocturno para Salali");
    }
  }
];

// Cache de imágenes HD generadas (720x720)
const renderedPuzzleCanvases = new Map();

function getPuzzleSourceCanvas(puzzle) {
  return new Promise((resolve) => {
    if (renderedPuzzleCanvases.has(puzzle.id)) {
      resolve(renderedPuzzleCanvases.get(puzzle.id));
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = 720;
    canvas.height = 720;
    const ctx = canvas.getContext("2d");

    if (puzzle.imageUrl) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, 720, 720);
        drawSalaliRibbonTag(ctx, "Tulipanes para Salali");
        renderedPuzzleCanvases.set(puzzle.id, canvas);
        resolve(canvas);
      };
      img.onerror = () => {
        puzzle.render(ctx);
        renderedPuzzleCanvases.set(puzzle.id, canvas);
        resolve(canvas);
      };
      img.src = puzzle.imageUrl;
    } else {
      puzzle.render(ctx);
      renderedPuzzleCanvases.set(puzzle.id, canvas);
      resolve(canvas);
    }
  });
}

// --------------------------------------------------------------------------
// 3. ESTADO Y LÓGICA DE GALERÍA + TABLERO DE ROMPECABEZAS CON PIEZAS ENCAJABLES
// --------------------------------------------------------------------------
const STORAGE_KEY = "salali_puzzles_completed_v1";
let completedSet = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));

let activeCategory = "all";
let currentPuzzle = PUZZLES_DATA[0];
let gridSize = 3; // 3x3 por defecto
let piecesState = [];
let selectedPieceId = null;
let guideVisible = true;
let activeDrag = null;

const puzzleGridEl = document.getElementById("puzzleGrid");
const completedCountEl = document.getElementById("completedCount");

function updateCompletedCounter() {
  const builtInDone = PUZZLES_DATA.filter((p) => completedSet.has(p.id)).length;
  completedCountEl.textContent = `${builtInDone} / ${PUZZLES_DATA.length}`;
}

async function renderPuzzleGallery() {
  puzzleGridEl.innerHTML = "";
  const list = activeCategory === "all"
    ? PUZZLES_DATA
    : PUZZLES_DATA.filter((p) => p.category === activeCategory);

  for (const puzzle of list) {
    const card = document.createElement("article");
    card.className = "puzzle-card";

    const isDone = completedSet.has(puzzle.id);

    card.innerHTML = `
      <div class="card-thumb-wrap">
        <span class="card-cat-tag">${puzzle.categoryLabel}</span>
        ${isDone ? '<span class="card-done-badge">✨ Completado</span>' : ""}
      </div>
      <div class="card-body">
        <span class="card-dedication">${puzzle.dedication}</span>
        <h3 class="card-title">${puzzle.title}</h3>
        <p class="card-desc">${puzzle.description}</p>
        <button class="card-play-btn" type="button">🧩 Armar rompecabezas</button>
      </div>
    `;

    const thumbWrap = card.querySelector(".card-thumb-wrap");
    const srcCanvas = await getPuzzleSourceCanvas(puzzle);
    const thumbCanvas = document.createElement("canvas");
    thumbCanvas.width = 360;
    thumbCanvas.height = 360;
    thumbCanvas.getContext("2d").drawImage(srcCanvas, 0, 0, 360, 360);
    thumbWrap.prepend(thumbCanvas);

    card.querySelector(".card-play-btn").addEventListener("click", () => openPuzzle(puzzle));
    thumbWrap.addEventListener("click", () => openPuzzle(puzzle));

    puzzleGridEl.appendChild(card);
  }
}

// Filtros por categoría
document.querySelectorAll(".filter-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderPuzzleGallery();
  });
});

// Subir foto personalizada para Salali
document.getElementById("customImageInput").addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      const customCanvas = document.createElement("canvas");
      customCanvas.width = 720;
      customCanvas.height = 720;
      const ctx = customCanvas.getContext("2d");

      // Recorte cuadrado centrado
      const minSide = Math.min(img.width, img.height);
      const sx = (img.width - minSide) / 2;
      const sy = (img.height - minSide) / 2;
      ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, 720, 720);
      drawSalaliRibbonTag(ctx, "Foto Especial para Salali");

      const customPuzzle = {
        id: "custom-" + Date.now(),
        category: "tulipanes",
        categoryLabel: "📸 Foto para Salali",
        title: "Recuerdo Especial para Salali",
        dedication: "Rompecabezas Personalizado para Salali ✨",
        description: "Imagen subida especialmente para armar y hacer brillar."
      };
      renderedPuzzleCanvases.set(customPuzzle.id, customCanvas);
      openPuzzle(customPuzzle);
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
});

// Generar bordes de piezas de rompecabezas encajables (tabs +1 / blanks -1 / plano 0)
function generateEdgeMatrix(n) {
  const horizontal = Array.from({ length: n + 1 }, () => Array(n).fill(0));
  const vertical = Array.from({ length: n }, () => Array(n + 1).fill(0));

  for (let r = 1; r < n; r++) {
    for (let c = 0; c < n; c++) {
      horizontal[r][c] = Math.random() > 0.5 ? 1 : -1;
    }
  }
  for (let r = 0; r < n; r++) {
    for (let c = 1; c < n; c++) {
      vertical[r][c] = Math.random() > 0.5 ? 1 : -1;
    }
  }

  const matrix = [];
  for (let r = 0; r < n; r++) {
    const rowArr = [];
    for (let c = 0; c < n; c++) {
      rowArr.push({
        top: -horizontal[r][c],
        bottom: horizontal[r + 1][c],
        left: -vertical[r][c],
        right: vertical[r][c + 1]
      });
    }
    matrix.push(rowArr);
  }
  return matrix;
}

function drawJigsawPath(ctx, x, y, size, edges) {
  const tab = size * 0.22;
  ctx.beginPath();
  ctx.moveTo(x, y);

  // Borde superior
  if (edges.top === 0) {
    ctx.lineTo(x + size, y);
  } else {
    const dir = edges.top; // -1 hacia afuera arriba, +1 hacia adentro
    ctx.lineTo(x + size * 0.35, y);
    ctx.bezierCurveTo(
      x + size * 0.35, y + dir * tab,
      x + size * 0.65, y + dir * tab,
      x + size * 0.65, y
    );
    ctx.lineTo(x + size, y);
  }

  // Borde derecho
  if (edges.right === 0) {
    ctx.lineTo(x + size, y + size);
  } else {
    const dir = edges.right; // +1 hacia afuera derecha
    ctx.lineTo(x + size, y + size * 0.35);
    ctx.bezierCurveTo(
      x + size + dir * tab, y + size * 0.35,
      x + size + dir * tab, y + size * 0.65,
      x + size, y + size * 0.65
    );
    ctx.lineTo(x + size, y + size);
  }

  // Borde inferior
  if (edges.bottom === 0) {
    ctx.lineTo(x, y + size);
  } else {
    const dir = edges.bottom; // +1 hacia afuera abajo
    ctx.lineTo(x + size * 0.65, y + size);
    ctx.bezierCurveTo(
      x + size * 0.65, y + size + dir * tab,
      x + size * 0.35, y + size + dir * tab,
      x + size * 0.35, y + size
    );
    ctx.lineTo(x, y + size);
  }

  // Borde izquierdo
  if (edges.left === 0) {
    ctx.lineTo(x, y);
  } else {
    const dir = edges.left; // -1 hacia afuera izquierda
    ctx.lineTo(x, y + size * 0.65);
    ctx.bezierCurveTo(
      x + dir * tab, y + size * 0.65,
      x + dir * tab, y + size * 0.35,
      x, y + size * 0.35
    );
    ctx.lineTo(x, y);
  }

  ctx.closePath();
}

function createPieceCanvas(srcCanvas, r, c, n, edges) {
  const cellSrc = 720 / n;
  const padSrc = cellSrc * 0.28;
  const outSize = 220;
  const scale = outSize / (cellSrc + padSrc * 2);
  const padOut = padSrc * scale;
  const cellOut = cellSrc * scale;

  const pCanvas = document.createElement("canvas");
  pCanvas.width = outSize;
  pCanvas.height = outSize;
  const ctx = pCanvas.getContext("2d");

  ctx.save();
  drawJigsawPath(ctx, padOut, padOut, cellOut, edges);
  ctx.clip();

  ctx.drawImage(
    srcCanvas,
    c * cellSrc - padSrc,
    r * cellSrc - padSrc,
    cellSrc + padSrc * 2,
    cellSrc + padSrc * 2,
    0,
    0,
    outSize,
    outSize
  );
  ctx.restore();

  // Contorno sutil 3D de pieza
  ctx.save();
  drawJigsawPath(ctx, padOut, padOut, cellOut, edges);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.strokeStyle = "rgba(130, 40, 75, 0.28)";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();

  return pCanvas;
}

async function openPuzzle(puzzle) {
  currentPuzzle = puzzle;
  document.getElementById("puzzleGalleryView").classList.add("hidden");
  document.getElementById("puzzlePlayView").classList.remove("hidden");

  document.getElementById("playCategoryBadge").textContent = puzzle.categoryLabel;
  document.getElementById("playPuzzleTitle").textContent = puzzle.title;
  document.getElementById("playDedicationText").textContent = puzzle.dedication;

  await initPuzzleBoard();
}

async function initPuzzleBoard() {
  const srcCanvas = await getPuzzleSourceCanvas(currentPuzzle);
  const boardStage = document.getElementById("boardStage");
  const guideCanvas = document.getElementById("guideCanvas");
  const boardSlots = document.getElementById("boardSlots");
  const placedLayer = document.getElementById("placedPiecesLayer");
  const piecesTray = document.getElementById("piecesTray");
  const victoryBanner = document.getElementById("victoryBanner");
  const shineSweep = document.getElementById("shineSweep");

  boardStage.classList.remove("completed-glow");
  shineSweep.classList.remove("active-shine");
  victoryBanner.classList.add("hidden");
  placedLayer.innerHTML = "";
  boardSlots.innerHTML = "";
  piecesTray.innerHTML = "";
  selectedPieceId = null;

  // Dibujar imagen guía
  guideCanvas.width = 720;
  guideCanvas.height = 720;
  guideCanvas.getContext("2d").drawImage(srcCanvas, 0, 0, 720, 720);
  guideCanvas.classList.toggle("guide-hidden", !guideVisible);

  // Configurar cuadrícula del tablero
  boardSlots.style.gridTemplateColumns = `repeat(${gridSize}, 1fr)`;
  boardSlots.style.gridTemplateRows = `repeat(${gridSize}, 1fr)`;

  const edgeMatrix = generateEdgeMatrix(gridSize);
  piecesState = [];

  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      const id = `${r}-${c}`;
      const slot = document.createElement("div");
      slot.className = "board-slot";
      slot.dataset.row = r;
      slot.dataset.col = c;
      slot.addEventListener("click", () => handleSlotClick(r, c));
      boardSlots.appendChild(slot);

      const pieceCanvas = createPieceCanvas(srcCanvas, r, c, gridSize, edgeMatrix[r][c]);
      piecesState.push({
        id,
        row: r,
        col: c,
        placed: false,
        canvas: pieceCanvas
      });
    }
  }

  shuffleTrayPieces();
  updateBoardProgress();
}

function shuffleTrayPieces() {
  const unplaced = piecesState.filter((p) => !p.placed);
  for (let i = unplaced.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [unplaced[i], unplaced[j]] = [unplaced[j], unplaced[i]];
  }

  const tray = document.getElementById("piecesTray");
  tray.innerHTML = "";

  unplaced.forEach((piece) => {
    const item = document.createElement("div");
    item.className = "tray-piece-item";
    if (selectedPieceId === piece.id) item.classList.add("selected-piece");
    item.dataset.pieceId = piece.id;

    const clone = document.createElement("canvas");
    clone.width = piece.canvas.width;
    clone.height = piece.canvas.height;
    clone.getContext("2d").drawImage(piece.canvas, 0, 0);
    item.appendChild(clone);

    // Interacción: clic/tap para seleccionar
    item.addEventListener("click", () => {
      if (selectedPieceId === piece.id) {
        selectedPieceId = null;
      } else {
        selectedPieceId = piece.id;
      }
      renderTraySelection();
    });

    // Interacción: arrastrar y soltar (Pointer Events)
    item.addEventListener("pointerdown", (ev) => startPieceDrag(ev, piece));

    tray.appendChild(item);
  });

  document.getElementById("remainingCountBadge").textContent = unplaced.length;
}

function renderTraySelection() {
  document.querySelectorAll(".tray-piece-item").forEach((el) => {
    el.classList.toggle("selected-piece", el.dataset.pieceId === selectedPieceId);
  });
}

function startPieceDrag(ev, piece) {
  if (ev.button !== undefined && ev.button !== 0) return;
  selectedPieceId = piece.id;
  renderTraySelection();

  const ghost = document.getElementById("dragGhost");
  ghost.innerHTML = "";
  const boardRect = document.getElementById("boardStage").getBoundingClientRect();
  const cellPx = boardRect.width / gridSize;
  const fullPx = cellPx * 1.56;

  const c = document.createElement("canvas");
  c.width = piece.canvas.width;
  c.height = piece.canvas.height;
  c.style.width = `${fullPx}px`;
  c.style.height = `${fullPx}px`;
  c.getContext("2d").drawImage(piece.canvas, 0, 0);
  ghost.appendChild(c);
  ghost.classList.remove("hidden");
  ghost.style.left = `${ev.clientX}px`;
  ghost.style.top = `${ev.clientY}px`;

  activeDrag = { piece };

  const onMove = (moveEv) => {
    if (!activeDrag) return;
    ghost.style.left = `${moveEv.clientX}px`;
    ghost.style.top = `${moveEv.clientY}px`;
    highlightHoveredSlot(moveEv.clientX, moveEv.clientY);
  };

  const onUp = (upEv) => {
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    ghost.classList.add("hidden");
    clearHoveredSlots();

    if (!activeDrag) return;
    const droppedPiece = activeDrag.piece;
    activeDrag = null;

    tryDropPieceAtPoint(droppedPiece, upEv.clientX, upEv.clientY);
  };

  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);
}

function highlightHoveredSlot(clientX, clientY) {
  clearHoveredSlots();
  const slot = getSlotUnderPoint(clientX, clientY);
  if (slot) slot.classList.add("hover-target");
}

function clearHoveredSlots() {
  document.querySelectorAll(".board-slot.hover-target").forEach((s) => s.classList.remove("hover-target"));
}

function getSlotUnderPoint(clientX, clientY) {
  const boardRect = document.getElementById("boardStage").getBoundingClientRect();
  if (
    clientX < boardRect.left ||
    clientX > boardRect.right ||
    clientY < boardRect.top ||
    clientY > boardRect.bottom
  ) {
    return null;
  }
  const col = Math.floor(((clientX - boardRect.left) / boardRect.width) * gridSize);
  const row = Math.floor(((clientY - boardRect.top) / boardRect.height) * gridSize);
  return document.querySelector(`.board-slot[data-row="${row}"][data-col="${col}"]`);
}

function tryDropPieceAtPoint(piece, clientX, clientY) {
  const boardRect = document.getElementById("boardStage").getBoundingClientRect();
  const cellW = boardRect.width / gridSize;
  const cellH = boardRect.height / gridSize;

  const targetCenterX = boardRect.left + (piece.col + 0.5) * cellW;
  const targetCenterY = boardRect.top + (piece.row + 0.5) * cellH;
  const dist = Math.hypot(clientX - targetCenterX, clientY - targetCenterY);

  // Encaje magnético generoso si se suelta cerca de su posición correcta
  if (dist < cellW * 0.65) {
    placePieceOnBoard(piece);
  } else if (
    clientX >= boardRect.left &&
    clientX <= boardRect.right &&
    clientY >= boardRect.top &&
    clientY <= boardRect.bottom
  ) {
    soundFX.playGentleError();
  }
}

function handleSlotClick(row, col) {
  if (!selectedPieceId) return;
  const piece = piecesState.find((p) => p.id === selectedPieceId);
  if (!piece || piece.placed) return;

  if (piece.row === row && piece.col === col) {
    placePieceOnBoard(piece);
  } else {
    soundFX.playGentleError();
  }
}

function placePieceOnBoard(piece) {
  if (piece.placed) return;
  piece.placed = true;
  if (selectedPieceId === piece.id) selectedPieceId = null;

  const placedLayer = document.getElementById("placedPiecesLayer");
  const cellPct = 100 / gridSize;
  const padPct = cellPct * 0.28;
  const fullPct = cellPct + padPct * 2;

  const imgEl = document.createElement("canvas");
  imgEl.className = "placed-piece-canvas";
  imgEl.width = piece.canvas.width;
  imgEl.height = piece.canvas.height;
  imgEl.getContext("2d").drawImage(piece.canvas, 0, 0);

  imgEl.style.left = `${piece.col * cellPct - padPct}%`;
  imgEl.style.top = `${piece.row * cellPct - padPct}%`;
  imgEl.style.width = `${fullPct}%`;
  imgEl.style.height = `${fullPct}%`;

  placedLayer.appendChild(imgEl);
  soundFX.playSnap();

  shuffleTrayPieces();
  updateBoardProgress();

  if (piecesState.every((p) => p.placed)) {
    triggerGrandFinale();
  }
}

function updateBoardProgress() {
  const placedCount = piecesState.filter((p) => p.placed).length;
  document.getElementById("piecesProgressLabel").textContent =
    `Piezas acomodadas: ${placedCount} / ${piecesState.length}`;
}

function triggerGrandFinale() {
  completedSet.add(currentPuzzle.id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...completedSet]));
  updateCompletedCounter();

  const boardStage = document.getElementById("boardStage");
  const shineSweep = document.getElementById("shineSweep");
  const victoryBanner = document.getElementById("victoryBanner");

  // Unificar imagen y activar brillo radiante
  boardStage.classList.add("completed-glow");
  shineSweep.classList.remove("active-shine");
  void shineSweep.offsetWidth; // reflow para reiniciar animación
  shineSweep.classList.add("active-shine");

  document.getElementById("victoryHeading").textContent =
    `¡Hermoso, Salali! "${currentPuzzle.title}" completado ✨`;
  document.getElementById("victoryMessage").textContent =
    `${currentPuzzle.dedication} · La imagen completa brilla especialmente para ti.`;
  victoryBanner.classList.remove("hidden");

  soundFX.playVictorySparkle();
  spawnCelebrationParticles();
}

function spawnCelebrationParticles() {
  const container = document.getElementById("celebrationParticles");
  container.innerHTML = "";
  const symbols = ["🌷", "✨", "💖", "🌸", "⭐", "💫"];

  for (let i = 0; i < 24; i++) {
    const span = document.createElement("span");
    span.className = "sparkle-particle";
    span.textContent = symbols[i % symbols.length];
    span.style.left = `${8 + Math.random() * 84}%`;
    span.style.top = `${45 + Math.random() * 48}%`;
    span.style.animationDelay = `${Math.random() * 0.7}s`;
    container.appendChild(span);
  }
}

// Controles del tablero
document.getElementById("backToGalleryBtn").addEventListener("click", () => {
  document.getElementById("puzzlePlayView").classList.add("hidden");
  document.getElementById("puzzleGalleryView").classList.remove("hidden");
  renderPuzzleGallery();
});

document.querySelectorAll(".diff-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".diff-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    gridSize = parseInt(btn.dataset.grid, 10);
    initPuzzleBoard();
  });
});

document.getElementById("toggleGuideBtn").addEventListener("click", (e) => {
  guideVisible = !guideVisible;
  e.currentTarget.classList.toggle("active-tool", guideVisible);
  document.getElementById("guideCanvas").classList.toggle("guide-hidden", !guideVisible);
});

document.getElementById("shuffleBtn").addEventListener("click", () => {
  shuffleTrayPieces();
});

document.getElementById("hintBtn").addEventListener("click", () => {
  const remaining = piecesState.filter((p) => !p.placed);
  if (remaining.length === 0) return;
  const pick = remaining[Math.floor(Math.random() * remaining.length)];
  placePieceOnBoard(pick);
});

document.getElementById("replayShineBtn").addEventListener("click", () => {
  const shineSweep = document.getElementById("shineSweep");
  shineSweep.classList.remove("active-shine");
  void shineSweep.offsetWidth;
  shineSweep.classList.add("active-shine");
  soundFX.playVictorySparkle();
  spawnCelebrationParticles();
});

document.getElementById("nextPuzzleBtn").addEventListener("click", () => {
  const idx = PUZZLES_DATA.findIndex((p) => p.id === currentPuzzle.id);
  const next = PUZZLES_DATA[(idx + 1) % PUZZLES_DATA.length];
  openPuzzle(next);
});

// --------------------------------------------------------------------------
// 4. SEGUNDO APARTADO: CUENTOS BONITOS Y TIERNOS NARRADOS E ILUSTRADOS
// --------------------------------------------------------------------------
const STORIES_DATA = [
  {
    id: "story-1",
    theme: "🌷 Cuento de Tulipanes",
    title: "El Jardín de los Tulipanes que Susurraban tu Nombre",
    summary: "Una estrellita cae en un jardín silencioso y hace florecer tulipanes luminosos para Salali.",
    scenes: [
      {
        caption: "Una pequeña estrella cae suavemente sobre un jardín dormido...",
        text: "Había una vez un jardín tranquilo donde las flores esperaban algo muy especial para despertar. Una noche tibiecita, una estrellita curiosa bajó del cielo como una gota de luz dorada y se posó justo en el centro de la tierra suave.",
        draw(ctx) {
          const g = ctx.createLinearGradient(0, 0, 0, 460);
          g.addColorStop(0, "#1e1b4b");
          g.addColorStop(1, "#312e81");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, 800, 460);

          ctx.fillStyle = "#064e3b";
          ctx.beginPath();
          ctx.ellipse(400, 450, 460, 110, 0, 0, Math.PI * 2);
          ctx.fill();

          // Estela de estrella fugaz
          const trail = ctx.createLinearGradient(180, 70, 410, 290);
          trail.addColorStop(0, "rgba(254, 240, 138, 0)");
          trail.addColorStop(1, "rgba(254, 240, 138, 0.9)");
          ctx.strokeStyle = trail;
          ctx.lineWidth = 10;
          ctx.beginPath();
          ctx.moveTo(180, 70);
          ctx.lineTo(410, 290);
          ctx.stroke();

          ctx.fillStyle = "#fef08a";
          ctx.beginPath();
          ctx.arc(410, 290, 22, 0, Math.PI * 2);
          ctx.fill();
        }
      },
      {
        caption: "De la luz nacen brotes verdes que crecen con ternura...",
        text: "Al amanecer, donde había caído aquella luz, comenzaron a asomarse pequeños tallos verdes llenos de vida. El viento de la mañana los mecía despacito, cantándoles una canción dulce para que crecieran fuertes y felices.",
        draw(ctx) {
          const g = ctx.createLinearGradient(0, 0, 0, 460);
          g.addColorStop(0, "#fef3c7");
          g.addColorStop(1, "#dcfce7");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, 800, 460);

          ctx.fillStyle = "#4ade80";
          ctx.fillRect(0, 330, 800, 130);

          [240, 340, 440, 540].forEach((x, idx) => {
            ctx.strokeStyle = "#16a34a";
            ctx.lineWidth = 9;
            ctx.beginPath();
            ctx.moveTo(x, 355);
            ctx.quadraticCurveTo(x + 12, 285, x, 245 - (idx % 2) * 20);
            ctx.stroke();

            ctx.fillStyle = "#86efac";
            ctx.beginPath();
            ctx.ellipse(x + 18, 295, 22, 10, -0.5, 0, Math.PI * 2);
            ctx.fill();
          });
        }
      },
      {
        caption: "Los tulipanes abren sus pétalos en tonos rosa, coral y oro...",
        text: "Poco a poco, cada brote se transformó en un tulipán radiante: unos de color rosa suave, otros amarillos como el sol y otros coral tibio. Cuando se inclinaban con la brisa, sus pétalos parecían susurrar con alegría el nombre de Salali.",
        draw(ctx) {
          const g = ctx.createLinearGradient(0, 0, 0, 460);
          g.addColorStop(0, "#ffe4e6");
          g.addColorStop(1, "#fef9c3");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, 800, 460);

          ctx.fillStyle = "#86efac";
          ctx.fillRect(0, 355, 800, 105);

          const items = [
            [180, 230, "#e11d48", "#fda4af", -0.15],
            [290, 200, "#f59e0b", "#fef08a", -0.06],
            [400, 185, "#ec4899", "#fbcfe8", 0],
            [510, 200, "#fb7185", "#ffe4e6", 0.06],
            [620, 230, "#eab308", "#fef9c3", 0.15]
          ];
          items.forEach(([x, y, c1, c2, a]) => drawTulipBloom(ctx, x, y, 1.15, c1, c2, a));
        }
      },
      {
        caption: "El jardín entero brilla para recordar lo especial que es Salali.",
        text: "Desde ese día, cada vez que Salali sonríe, los tulipanes del jardín encienden un brillo dorado en sus pétalos, recordándole que siempre merece calma, ternura y momentos tan bonitos como un ramo recién florecido.",
        draw(ctx) {
          const g = ctx.createRadialGradient(400, 220, 30, 400, 230, 430);
          g.addColorStop(0, "#fffbeb");
          g.addColorStop(0.55, "#ffe4e6");
          g.addColorStop(1, "#fbcfe8");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, 800, 460);

          drawTulipBloom(ctx, 315, 210, 1.25, "#ec4899", "#fbcfe8", -0.14);
          drawTulipBloom(ctx, 400, 190, 1.35, "#f59e0b", "#fef08a", 0);
          drawTulipBloom(ctx, 485, 210, 1.25, "#e11d48", "#fda4af", 0.14);

          ctx.fillStyle = "#be185d";
          ctx.font = "bold 26px -apple-system, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("✨ Siempre floreciendo para ti, Salali ✨", 400, 415);
        }
      }
    ]
  },
  {
    id: "story-2",
    theme: "🏎️ Cuento Estelar",
    title: "El Pequeño Porsche Blanco y la Ruta de las Luciérnagas",
    summary: "Un viaje nocturno tranquilo donde un Porsche de cristal recoge deseos bonitos para Salali.",
    scenes: [
      {
        caption: "Al caer la tarde, un Porsche blanco perla enciende sus faros...",
        text: "En una ciudad tranquila donde las nubes se pintan de color durazno al atardecer, un pequeño Porsche blanco perla encendió sus faros brillantes para emprender un paseo muy especial rumbo a las montañas.",
        draw(ctx) {
          ctx.save();
          ctx.scale(800 / 720, 460 / 720);
          drawPorscheCar(ctx, "#ffffff", "#e2e8f0", "#fed7aa", "#fbcfe8", "Ruta Estelar");
          ctx.restore();
        }
      },
      {
        caption: "El camino se ilumina con luciérnagas que guían cada curva...",
        text: "A medida que avanzaba por la carretera plateada, cientos de luciérnagas salieron a acompañarlo, dibujando un sendero de puntitos dorados para que el viaje fuera suave, sereno y lleno de magia.",
        draw(ctx) {
          const g = ctx.createLinearGradient(0, 0, 0, 460);
          g.addColorStop(0, "#1e1b4b");
          g.addColorStop(1, "#312e81");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, 800, 460);

          ctx.strokeStyle = "#cbd5e1";
          ctx.lineWidth = 26;
          ctx.beginPath();
          ctx.moveTo(80, 440);
          ctx.bezierCurveTo(280, 320, 520, 350, 740, 240);
          ctx.stroke();

          for (let i = 0; i < 24; i++) {
            const x = 90 + i * 28;
            const y = 130 + Math.sin(i) * 95;
            ctx.fillStyle = "#fef08a";
            ctx.beginPath();
            ctx.arc(x, y, 5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      },
      {
        caption: "En la cima, las estrellas guardan un mensaje lleno de cariño...",
        text: "Cuando llegó al mirador más alto, la luna llena iluminó el horizonte y las estrellas formaron un corazón brillante en el cielo, enviando los mejores deseos de paz y alegría para Salali.",
        draw(ctx) {
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(0, 0, 800, 460);

          ctx.fillStyle = "#fef9c3";
          ctx.beginPath();
          ctx.arc(620, 110, 55, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#f472b6";
          ctx.font = "bold 46px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("💖 ✨ 🌷 ✨ 💖", 400, 215);
          ctx.fillStyle = "#f8fafc";
          ctx.font = "600 22px sans-serif";
          ctx.fillText("Un cielo lleno de buenos deseos para Salali", 400, 285);
        }
      },
      {
        caption: "De regreso a casa con el corazón tibio y feliz.",
        text: "El pequeño Porsche regresó despacito llevando en su interior la luz de aquella noche estrellada, listo para acompañar a Salali en cada sueño bonito y en cada nueva aventura.",
        draw(ctx) {
          ctx.save();
          ctx.scale(800 / 720, 460 / 720);
          drawPorscheCar(ctx, "#f472b6", "#db2777", "#1e1b4b", "#4c1d95", "Dulces Sueños, Salali");
          ctx.restore();
        }
      }
    ]
  },
  {
    id: "story-3",
    theme: "🧱 Cuento de Bloques",
    title: "La Casita de Bloques Donde Vivían los Abrazos",
    summary: "Una historia tierna donde cada bloque LEGO se une con paciencia para cuidar a Salali.",
    scenes: [
      {
        caption: "Pieza por pieza comienza a construirse un lugar muy acogedor...",
        text: "En una mesa soleada llena de colores alegres, varios bloques de construcción decidieron unirse con mucha paciencia para edificar la casita más tierna del mundo.",
        draw(ctx) {
          ctx.fillStyle = "#eff6ff";
          ctx.fillRect(0, 0, 800, 460);
          drawLegoStuds(ctx, 180, 250, 140, 60, 3, 1, "#f472b6");
          drawLegoStuds(ctx, 340, 250, 140, 60, 3, 1, "#facc15");
          drawLegoStuds(ctx, 500, 250, 140, 60, 3, 1, "#38bdf8");
        }
      },
      {
        caption: "Cada ventana guarda calidez, música suave y risas...",
        text: "Pusieron paredes blancas como nubes, un techo color lavanda y ventanas luminosas por donde siempre entraba el aire fresco y el aroma a flores recién regadas.",
        draw(ctx) {
          ctx.save();
          ctx.scale(800 / 720, 460 / 720);
          PUZZLES_DATA[9].render(ctx);
          ctx.restore();
        }
      },
      {
        caption: "En la entrada plantaron tulipanes de bloques que nunca se apagan...",
        text: "Frente a la puerta colocaron un jardín de tulipanes construidos con piezas brillantes, para que sin importar el clima afuera, adentro siempre hubiera primavera.",
        draw(ctx) {
          ctx.save();
          ctx.scale(800 / 720, 460 / 720);
          PUZZLES_DATA[6].render(ctx);
          ctx.restore();
        }
      },
      {
        caption: "Un refugio hecho a la medida de Salali.",
        text: "Y así, cada bloque encajó con exactitud perfecta, recordando que las cosas más bonitas se construyen poquito a poco y con mucho cariño para Salali.",
        draw(ctx) {
          const g = ctx.createLinearGradient(0, 0, 800, 460);
          g.addColorStop(0, "#fdf2f8");
          g.addColorStop(1, "#fef3c7");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, 800, 460);
          drawLegoStuds(ctx, 250, 140, 300, 140, 6, 3, "#ec4899");
          ctx.fillStyle = "#be185d";
          ctx.font = "bold 24px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("🧱 Construido con cariño para Salali 🌷", 400, 355);
        }
      }
    ]
  },
  {
    id: "story-4",
    theme: "☁️ Cuento del Cielo",
    title: "La Nubecita que Quería Ser un Ramo de Tulipanes",
    summary: "Una nube blanca aprende a pintarse de rosa y oro para alegrar la ventana de Salali.",
    scenes: [
      {
        caption: "Una nube esponjosa flotaba mirando los jardines desde lo alto...",
        text: "Allá arriba en el cielo azul vivía una nubecita muy suave que adoraba mirar los jardines de la tierra, especialmente los campos llenos de tulipanes de colores.",
        draw(ctx) {
          const sky = ctx.createLinearGradient(0, 0, 0, 460);
          sky.addColorStop(0, "#7dd3fc");
          sky.addColorStop(1, "#e0f2fe");
          ctx.fillStyle = sky;
          ctx.fillRect(0, 0, 800, 460);

          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(340, 210, 62, 0, Math.PI * 2);
          ctx.arc(410, 195, 76, 0, Math.PI * 2);
          ctx.arc(480, 215, 58, 0, Math.PI * 2);
          ctx.fill();
        }
      },
      {
        caption: "El sol de la tarde le regaló pinceladas de color rosa y coral...",
        text: "Un día le pidió al sol de la tarde que le prestara un poquito de sus colores. El sol sonrió y la pintó con tonos rosa pastel, coral tibio y dorado brillante.",
        draw(ctx) {
          const sky = ctx.createLinearGradient(0, 0, 0, 460);
          sky.addColorStop(0, "#fbcfe8");
          sky.addColorStop(1, "#fde68a");
          ctx.fillStyle = sky;
          ctx.fillRect(0, 0, 800, 460);

          const cloudGrad = ctx.createLinearGradient(280, 140, 520, 270);
          cloudGrad.addColorStop(0, "#fff1f2");
          cloudGrad.addColorStop(1, "#f9a8d4");
          ctx.fillStyle = cloudGrad;
          ctx.beginPath();
          ctx.arc(340, 215, 65, 0, Math.PI * 2);
          ctx.arc(410, 195, 80, 0, Math.PI * 2);
          ctx.arc(480, 215, 62, 0, Math.PI * 2);
          ctx.fill();
        }
      },
      {
        caption: "Con ayuda del viento, tomó la forma de tres tulipanes flotantes...",
        text: "La brisa suave la abrazó con cuidado hasta darle la silueta de un hermoso ramo de tulipanes suspendido en medio del cielo de la tarde.",
        draw(ctx) {
          ctx.fillStyle = "#fff1f2";
          ctx.fillRect(0, 0, 800, 460);
          drawTulipBloom(ctx, 320, 220, 1.2, "#f472b6", "#fce7f3", -0.15);
          drawTulipBloom(ctx, 400, 195, 1.3, "#fb7185", "#ffe4e6", 0);
          drawTulipBloom(ctx, 480, 220, 1.2, "#f59e0b", "#fef3c7", 0.15);
        }
      },
      {
        caption: "Se detuvo frente a la ventana de Salali para regalarle una sonrisa.",
        text: "Flotó despacito hasta detenerse justo frente a la ventana de Salali, enviándole un rayito de luz tibia para recordarle lo valiosa y querida que es.",
        draw(ctx) {
          const g = ctx.createLinearGradient(0, 0, 0, 460);
          g.addColorStop(0, "#ffe4e6");
          g.addColorStop(1, "#fef9c3");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, 800, 460);
          ctx.fillStyle = "#be185d";
          ctx.font = "bold 26px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("☁️🌷 Un cielo bonito pintado para Salali 🌷☁️", 400, 235);
        }
      }
    ]
  },
  {
    id: "story-5",
    theme: "✨ Cuento de Calma",
    title: "El Frasco de Luz de los Momentos Felices",
    summary: "Cada risa y cada detalle bonito se guarda como una chispa dorada para iluminar el día de Salali.",
    scenes: [
      {
        caption: "En una repisa tranquila descansaba un frasco de cristal transparente...",
        text: "En un rincón lleno de paz había un frasco de cristal limpio que tenía un secreto encantador: guardaba cada momento bonito como si fuera una pequeña chispa de luz.",
        draw(ctx) {
          ctx.fillStyle = "#f8fafc";
          ctx.fillRect(0, 0, 800, 460);
          ctx.fillStyle = "rgba(186, 230, 253, 0.55)";
          roundRectPath(ctx, 315, 120, 170, 230, 36);
          ctx.fill();
          ctx.strokeStyle = "#7dd3fc";
          ctx.lineWidth = 4;
          ctx.stroke();
        }
      },
      {
        caption: "Cada sonrisa de Salali añadía una nueva estrellita tibia...",
        text: "Cada vez que Salali reía, escuchaba su canción favorita o armaba un rompecabezas con calma, una nueva estrellita dorada entraba flotando al frasco.",
        draw(ctx) {
          ctx.fillStyle = "#1e1b4b";
          ctx.fillRect(0, 0, 800, 460);
          ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
          roundRectPath(ctx, 315, 110, 170, 240, 36);
          ctx.fill();

          const pts = [[360, 290], [420, 275], [385, 235], [435, 210], [355, 185], [405, 160]];
          pts.forEach(([x, y]) => {
            ctx.fillStyle = "#fde047";
            ctx.beginPath();
            ctx.arc(x, y, 11, 0, Math.PI * 2);
            ctx.fill();
          });
        }
      },
      {
        caption: "Cuando llegaba la noche, el frasco iluminaba toda la habitación...",
        text: "Y si alguna vez el día se sentía largo o cansado, el frasco abría su tapa mágica y llenaba todo alrededor de un resplandor suave y reconfortante.",
        draw(ctx) {
          const g = ctx.createRadialGradient(400, 230, 20, 400, 230, 360);
          g.addColorStop(0, "#fef9c3");
          g.addColorStop(0.5, "#fbcfe8");
          g.addColorStop(1, "#312e81");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, 800, 460);

          drawTulipBloom(ctx, 400, 225, 1.25, "#ec4899", "#fbcfe8", 0);
        }
      },
      {
        caption: "Un recordatorio eterno de cariño para Salali.",
        text: "Porque cada detalle bonito pensado para Salali tiene luz propia, hoy, mañana y siempre. Fin del cuento.",
        draw(ctx) {
          const g = ctx.createLinearGradient(0, 0, 800, 460);
          g.addColorStop(0, "#fff1f2");
          g.addColorStop(1, "#fef3c7");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, 800, 460);
          ctx.fillStyle = "#be185d";
          ctx.font = "bold 28px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("✨ Con todo cariño para Salali 🌷✨", 400, 235);
        }
      }
    ]
  }
];

let activeStory = STORIES_DATA[0];
let activeSceneIndex = 0;
let isReadingStory = false;
let fallbackTimer = null;

const storyCardsGridEl = document.getElementById("storyCardsGrid");
const storyCanvasEl = document.getElementById("storyCanvas");
const storyCtx = storyCanvasEl.getContext("2d");

function renderStorySelector() {
  storyCardsGridEl.innerHTML = "";
  STORIES_DATA.forEach((story) => {
    const card = document.createElement("div");
    card.className = "story-select-card";
    if (story.id === activeStory.id) card.classList.add("active-story");

    card.innerHTML = `
      <div class="story-mini-cover"></div>
      <span class="mini-badge">${story.theme}</span>
      <h4>${story.title}</h4>
      <p>${story.summary}</p>
    `;

    const miniCover = card.querySelector(".story-mini-cover");
    const c = document.createElement("canvas");
    c.width = 400;
    c.height = 230;
    const cCtx = c.getContext("2d");
    cCtx.save();
    cCtx.scale(0.5, 0.5);
    story.scenes[0].draw(cCtx);
    cCtx.restore();
    miniCover.appendChild(c);

    card.addEventListener("click", () => {
      stopStoryNarration();
      activeStory = story;
      activeSceneIndex = 0;
      renderStorySelector();
      loadStoryIntoTheater();
    });

    storyCardsGridEl.appendChild(card);
  });
}

function loadStoryIntoTheater() {
  document.getElementById("storyThemeTag").textContent = activeStory.theme;
  document.getElementById("activeStoryTitle").textContent = activeStory.title;

  const listEl = document.getElementById("storyParagraphsList");
  listEl.innerHTML = "";

  activeStory.scenes.forEach((scene, idx) => {
    const p = document.createElement("div");
    p.className = "story-para";
    if (idx === activeSceneIndex) p.classList.add("active-para");
    p.dataset.sceneIdx = idx;
    p.innerHTML = `
      <span class="para-scene-label">Escena ${idx + 1}</span>
      <span>${scene.text}</span>
    `;
    p.addEventListener("click", () => {
      const wasPlaying = isReadingStory;
      stopStoryNarration();
      setActiveScene(idx);
      if (wasPlaying) {
        startStoryNarration();
      }
    });
    listEl.appendChild(p);
  });

  setActiveScene(activeSceneIndex);
}

function setActiveScene(idx) {
  activeSceneIndex = idx;
  const scene = activeStory.scenes[idx];

  // Animación suave de ilustración
  storyCanvasEl.classList.remove("scene-zoom");
  storyCtx.clearRect(0, 0, 800, 460);
  scene.draw(storyCtx);
  void storyCanvasEl.offsetWidth;
  storyCanvasEl.classList.add("scene-zoom");

  document.getElementById("sceneStepBadge").textContent =
    `Escena ${idx + 1} de ${activeStory.scenes.length}`;
  document.getElementById("sceneCaptionText").textContent = scene.caption;

  document.querySelectorAll(".story-para").forEach((el, i) => {
    el.classList.toggle("active-para", i === idx);
    if (i === idx) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });
}

function getSpanishVoice() {
  if (!("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang.toLowerCase().includes("es-mx") && v.name.toLowerCase().includes("natural")) ||
    voices.find((v) => v.lang.toLowerCase().includes("es-mx")) ||
    voices.find((v) => v.lang.toLowerCase().startsWith("es")) ||
    null
  );
}

function startStoryNarration() {
  isReadingStory = true;
  document.getElementById("playStoryBtn").classList.add("hidden");
  document.getElementById("pauseStoryBtn").classList.remove("hidden");
  document.getElementById("voiceStatusText").textContent = "Leyendo cuento en voz alta...";

  speakCurrentScene();
}

function speakCurrentScene() {
  if (!isReadingStory) return;
  setActiveScene(activeSceneIndex);
  const scene = activeStory.scenes[activeSceneIndex];
  const rate = parseFloat(document.getElementById("speechRateSelect").value || "0.98");

  if (fallbackTimer) {
    clearTimeout(fallbackTimer);
    fallbackTimer = null;
  }

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(scene.text);
    const voice = getSpanishVoice();
    if (voice) utter.voice = voice;
    utter.lang = "es-MX";
    utter.rate = rate;
    utter.pitch = 1.06;

    let advanced = false;
    const advanceNext = () => {
      if (advanced || !isReadingStory) return;
      advanced = true;
      if (fallbackTimer) clearTimeout(fallbackTimer);

      if (activeSceneIndex + 1 < activeStory.scenes.length) {
        activeSceneIndex++;
        setTimeout(() => speakCurrentScene(), 550);
      } else {
        finishStoryNarration();
      }
    };

    utter.onend = advanceNext;
    utter.onerror = advanceNext;

    // Respaldo temporizado por si el navegador bloquea o silencia speechSynthesis
    const estimatedMs = Math.max(5500, (scene.text.length * 68) / rate);
    fallbackTimer = setTimeout(advanceNext, estimatedMs + 1200);

    window.speechSynthesis.speak(utter);
  } else {
    // Modo lectura automática temporizada si el navegador no soporta voz
    const estimatedMs = Math.max(5500, (scene.text.length * 68) / rate);
    fallbackTimer = setTimeout(() => {
      if (!isReadingStory) return;
      if (activeSceneIndex + 1 < activeStory.scenes.length) {
        activeSceneIndex++;
        speakCurrentScene();
      } else {
        finishStoryNarration();
      }
    }, estimatedMs);
  }
}

function stopStoryNarration() {
  isReadingStory = false;
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  if (fallbackTimer) {
    clearTimeout(fallbackTimer);
    fallbackTimer = null;
  }
  document.getElementById("playStoryBtn").classList.remove("hidden");
  document.getElementById("pauseStoryBtn").classList.add("hidden");
  document.getElementById("voiceStatusText").textContent = "Lectura en pausa";
}

function finishStoryNarration() {
  isReadingStory = false;
  document.getElementById("playStoryBtn").classList.remove("hidden");
  document.getElementById("pauseStoryBtn").classList.add("hidden");
  document.getElementById("voiceStatusText").textContent = "✨ Cuento terminado";
  soundFX.playVictorySparkle();
}

document.getElementById("playStoryBtn").addEventListener("click", () => {
  if (activeSceneIndex >= activeStory.scenes.length - 1 &&
      document.getElementById("voiceStatusText").textContent.includes("terminado")) {
    activeSceneIndex = 0;
  }
  startStoryNarration();
});

document.getElementById("pauseStoryBtn").addEventListener("click", () => {
  stopStoryNarration();
});

document.getElementById("restartStoryBtn").addEventListener("click", () => {
  stopStoryNarration();
  activeSceneIndex = 0;
  startStoryNarration();
});

document.getElementById("lullabyToggleBtn").addEventListener("click", (e) => {
  if (soundFX.lullabyPlaying) {
    soundFX.stopLullaby();
    e.currentTarget.textContent = "🎵 Melodía: No";
  } else {
    soundFX.startLullaby();
    e.currentTarget.textContent = "🎵 Melodía: Sí";
  }
});

// --------------------------------------------------------------------------
// 5. NAVEGACIÓN ENTRE APARTADOS Y SONIDO GLOBAL
// --------------------------------------------------------------------------
document.querySelectorAll(".seg-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.dataset.section;
    document.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    document.querySelectorAll(".section-panel").forEach((sec) => {
      sec.classList.toggle("active", sec.id === targetId);
    });

    if (targetId !== "storiesSection") {
      stopStoryNarration();
    }
  });
});

document.getElementById("soundToggleBtn").addEventListener("click", (e) => {
  soundFX.enabled = !soundFX.enabled;
  e.currentTarget.textContent = soundFX.enabled ? "🔊 Sonido" : "🔇 Silencio";
  if (!soundFX.enabled) soundFX.stopLullaby();
});

if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => getSpanishVoice();
}

// Inicialización al cargar la página
updateCompletedCounter();
renderPuzzleGallery();
renderStorySelector();
loadStoryIntoTheater();
