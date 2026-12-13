/* Thousands of gold dots in plain WebGL. They gather into a shape, turn slowly in 3D,
   scatter around the pointer and burst on a click. No 3D library. */

export const SHAPES = [
  { name: "₹ Rupee", line: "Every rupee counts" },
  { name: "SIP", line: "SIP: small amounts that grow" },
  { name: "Home", line: "Home loan: know the EMI first" },
  { name: "Goal", line: "Crorepati: aim for your first ₹1 Cr" },
  { name: "Retire", line: "Retirement: the day work is a choice" },
];

const VERT = `
attribute vec3 p;
attribute float seed;
uniform float size;
varying float vGlow;
void main() {
  gl_Position = vec4(p.xy, 0.0, 1.0);
  gl_PointSize = size * (0.55 + 0.9 * fract(seed * 7.31)) * max(0.2, 1.0 + p.z * 0.75);
  vGlow = clamp(0.62 + p.z * 0.6, 0.15, 1.0) * (0.55 + 0.45 * fract(seed * 3.77));
}`;

const FRAG = `
precision mediump float;
varying float vGlow;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.15, d) * vGlow;
  vec3 c = mix(vec3(0.96, 0.64, 0.08), vec3(1.0, 0.92, 0.62), smoothstep(0.55, 1.0, vGlow));
  gl_FragColor = vec4(c * a, a);
}`;

/** Draws a shape on a small hidden canvas, then picks the dots' homes from its ink. */
function points(index: number, count: number, family: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 400;
  const g = c.getContext("2d")!;
  g.strokeStyle = g.fillStyle = "#000";
  g.lineWidth = 20;
  g.lineCap = g.lineJoin = "round";
  const path = (d: string) => g.stroke(new Path2D(d));
  const ring = (x: number, y: number, r: number) => {
    g.beginPath();
    g.arc(x, y, r, 0, 7);
    g.stroke();
  };
  if (index === 0) {
    g.lineWidth = 14;
    ring(200, 200, 176);
    ring(200, 200, 150);
    g.font = `800 230px ${family}`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("₹", 200, 212);
  } else if (index === 1) {
    path("M36 352H372");
    g.lineWidth = 14;
    for (let i = 0; i < 5; i++) path(`M${70 + i * 66} 352V${318 - i * i * 13}`);
    g.lineWidth = 18;
    path("M44 270C170 250 260 190 352 56");
    path("M296 62l58-8 6 58");
  } else if (index === 2) {
    path("M40 188L200 52l160 136");
    path("M76 170v178h248V170");
    path("M164 348v-92h72v92");
    path("M270 112V68h36v74");
  } else if (index === 3) {
    ring(186, 214, 152);
    ring(186, 214, 96);
    ring(186, 214, 40);
    path("M186 214L352 48M300 46h54v54");
  } else {
    path("M40 270h320");
    g.beginPath();
    g.arc(200, 270, 104, Math.PI, 0);
    g.stroke();
    path("M200 118V58M88 158L50 120M312 158l38-38M58 222H20M342 222h38");
    path("M92 316h216M140 360h120");
  }
  const data = g.getImageData(0, 0, 400, 400).data;
  const ink: number[][] = [];
  for (let y = 0; y < 400; y += 2) {
    for (let x = 0; x < 400; x += 2) if (data[(y * 400 + x) * 4 + 3] > 128) ink.push([x, y]);
  }
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const [x, y] = ink[(Math.random() * ink.length) | 0];
    out[i * 3] = (x + Math.random() * 2 - 200) / 190;
    out[i * 3 + 1] = (200 - y + Math.random() * 2) / 190;
    out[i * 3 + 2] = (Math.random() - 0.5) * 0.22; // thickness, so it reads as solid when turned
  }
  return out;
}

type Options = {
  panel: HTMLElement; // pointer area the canvas covers
  stage: HTMLElement; // where the shape sits inside the panel
  still: boolean; // reduced motion
  onReady: () => void;
  onShape: (index: number) => void;
};

export function startGold(canvas: HTMLCanvasElement, { panel, stage, still, onReady, onShape }: Options) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true });
  if (!gl) return null;

  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);

  const count = panel.clientWidth <= 900 ? 3200 : 7500;
  const attr = (name: string, size: number, array: Float32Array, usage: number) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, array, usage);
    const at = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, size, gl.FLOAT, false, 0, 0);
    return buffer;
  };
  const seed = Float32Array.from({ length: count }, Math.random);
  attr("seed", 1, seed, gl.STATIC_DRAW);
  const screen = new Float32Array(count * 3);
  const screenBuffer = attr("p", 3, screen, gl.DYNAMIC_DRAW);
  const sizeAt = gl.getUniformLocation(program, "size");

  const vel = new Float32Array(count * 3);
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < pos.length; i++) pos[i] = (Math.random() - 0.5) * 6; // a cloud that gathers

  let shapes: Float32Array[] = [];
  let current = 0, clock = 0, since = 0, last = 0, frameId = 0;
  let width = 0, height = 0, cx = 0, cy = 0, scale = 0, dpr = 1;
  let mx = 9e4, my = 9e4, tiltX = 0, tiltY = 0;
  let paused = false, visible = true, stopped = false;

  function frame(now: number) {
    frameId = 0;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
    last = now;
    const moving = !still && !paused;
    if (moving) {
      clock += dt;
      since += dt;
      if (since > 6) show((current + 1) % SHAPES.length, true);
    }
    const steps = Math.max(1, Math.min(4, Math.round(dt * 60))); // same speed on slow and fast screens

    tiltY += ((mx < 9e3 ? mx / width - 0.5 : 0) * 0.9 - tiltY) * 0.05;
    tiltX += ((my < 9e3 ? my / height - 0.5 : 0) * 0.5 - tiltX) * 0.05;
    const ry = (still ? -0.3 : Math.sin(clock * 0.55) * 0.34) + tiltY;
    const rx = tiltX - 0.08;
    const cosY = Math.cos(ry), sinY = Math.sin(ry), cosX = Math.cos(rx), sinX = Math.sin(rx);
    const target = shapes[current];
    let fastest = 0;

    for (let i = 0; i < count; i++) {
      const k = i * 3, s = seed[i];
      let gx = target[k], gy = target[k + 1], gz = target[k + 2];
      if (i % 12 === 0) {
        // one grain in twelve circles the shape like dust in orbit
        // large multipliers scramble the seed, so the dust does not line up in streaks
        const a = s * 6.283 + clock * (0.12 + s * 0.2), r = 1.12 + ((s * 9301.7) % 1) * 0.22;
        gx = Math.cos(a) * r;
        gz = Math.sin(a) * r;
        gy = Math.sin(a * 2 + s * 20) * 0.12 - 0.05 + (((s * 4929.3) % 1) - 0.5) * 0.18;
      }
      if (still) {
        pos[k] = gx;
        pos[k + 1] = gy;
        pos[k + 2] = gz;
      } else {
        const pull = 0.012 + s * 0.016;
        for (let n = 0; n < steps; n++) {
          for (let d = 0; d < 3; d++) {
            const goal = d === 0 ? gx : d === 1 ? gy : gz;
            vel[k + d] = (vel[k + d] + (goal - pos[k + d]) * pull) * 0.86;
            pos[k + d] += vel[k + d];
          }
        }
        const speed = Math.abs(vel[k]) + Math.abs(vel[k + 1]);
        if (speed > fastest) fastest = speed;
      }
      const breathe = still ? 0 : Math.sin(clock * 2 + s * 40) * 0.006;
      const x = pos[k] + breathe, y = pos[k + 1] + breathe, z = pos[k + 2];
      const x1 = x * cosY + z * sinY, z1 = -x * sinY + z * cosY;
      const y1 = y * cosX - z1 * sinX, z2 = y * sinX + z1 * cosX;
      const lens = 3.4 / Math.max(1, 3.4 - z2);
      const px = cx + x1 * scale * lens, py = cy - y1 * scale * lens;
      const dx = px - mx, dy = py - my, near = dx * dx + dy * dy;
      if (near < 8100 && !still) {
        // the pointer pushes grains aside
        const push = (1 - Math.sqrt(near) / 90) * 0.02;
        vel[k] += (dx / 90) * push * 2;
        vel[k + 1] -= (dy / 90) * push * 2;
        vel[k + 2] += push * 0.6;
      }
      screen[k] = (px / width) * 2 - 1;
      screen[k + 1] = 1 - (py / height) * 2;
      screen[k + 2] = z2;
    }
    gl!.bindBuffer(gl!.ARRAY_BUFFER, screenBuffer);
    gl!.bufferSubData(gl!.ARRAY_BUFFER, 0, screen);
    gl!.uniform1f(sizeAt, Math.max(3, Math.min(4.4, scale / 50)) * dpr);
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    gl!.drawArrays(gl!.POINTS, 0, count);

    // when paused, keep drawing only until the grains come to rest
    if (moving || fastest > 0.002) wake();
    else last = 0;
  }

  function wake() {
    if (!frameId && shapes.length && !stopped && visible) frameId = requestAnimationFrame(frame);
  }

  function show(index: number, burst: boolean) {
    current = index;
    since = 0;
    onShape(index);
    if (burst && !still) for (let k = 0; k < vel.length; k++) vel[k] += (Math.random() - 0.5) * 0.11;
    wake();
  }

  const layout = () => {
    const box = panel.getBoundingClientRect(), at = stage.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    width = panel.clientWidth;
    height = panel.clientHeight;
    cx = at.left - box.left + at.width / 2;
    cy = at.top - box.top + at.height / 2;
    scale = Math.min(at.width * 0.36, at.height * 0.44);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    gl.viewport(0, 0, canvas.width, canvas.height);
    wake();
  };

  const at = (e: PointerEvent) => {
    const box = panel.getBoundingClientRect();
    mx = e.clientX - box.left;
    my = e.clientY - box.top;
    if (!still) wake();
  };
  const leave = () => {
    mx = my = 9e4;
    wake();
  };
  const lift = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") leave(); // a finger does not hover
  };
  const down = (e: PointerEvent) => {
    if (still || (e.target as Element).closest("a, button, input, form")) return;
    at(e);
    for (let k = 0; k < vel.length; k++) vel[k] += (Math.random() - 0.5) * 0.3;
  };

  const sizer = new ResizeObserver(layout);
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    last = 0;
    wake();
  });
  panel.addEventListener("pointermove", at);
  panel.addEventListener("pointerleave", leave);
  panel.addEventListener("pointerup", lift);
  panel.addEventListener("pointercancel", leave);
  panel.addEventListener("pointerdown", down);

  const family = getComputedStyle(canvas).fontFamily || "sans-serif";
  document.fonts.load(`800 100px ${family}`, "₹").finally(() => {
    if (stopped) return;
    shapes = SHAPES.map((_, i) => points(i, count, family));
    sizer.observe(panel);
    sizer.observe(stage);
    seen.observe(panel);
    layout();
    onReady();
  });

  return {
    show: (index: number) => show(index, true),
    setPaused(on: boolean) {
      paused = on;
      last = 0;
      wake();
    },
    stop() {
      stopped = true;
      cancelAnimationFrame(frameId);
      sizer.disconnect();
      seen.disconnect();
      panel.removeEventListener("pointermove", at);
      panel.removeEventListener("pointerleave", leave);
      panel.removeEventListener("pointerup", lift);
      panel.removeEventListener("pointercancel", leave);
      panel.removeEventListener("pointerdown", down);
    },
  };
}
