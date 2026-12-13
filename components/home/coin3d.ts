/* A gold rupee coin drawn with plain WebGL: reeded edge, raised rim, stamped faces.
   No 3D library, so the home page stays light. */

const VERT = `
attribute vec3 aPos, aNormal;
attribute vec2 aUv;
attribute float aFace;
uniform mat3 uRot;
uniform float uBob;
varying vec3 vN, vP;
varying vec2 vUv;
varying float vFace;
void main() {
  vec3 p = uRot * aPos + vec3(0.0, uBob, -5.0);
  vN = uRot * aNormal;
  vP = p;
  vUv = aUv;
  vFace = aFace;
  // 28 degree lens, square canvas
  gl_Position = vec4(p.x * 4.0108, p.y * 4.0108, -1.105 * p.z - 2.105, -p.z);
}`;

const FRAG = `
precision highp float;
uniform sampler2D uColor, uHeight;
uniform mat3 uRot;
varying vec3 vN, vP;
varying vec2 vUv;
varying float vFace;

// A small photo studio to reflect: dark floor, bright ceiling, three soft lamps.
vec3 studio(vec3 r) {
  vec3 c = mix(vec3(0.22, 0.15, 0.06), vec3(0.95, 0.9, 0.8), smoothstep(-0.55, 0.65, r.y));
  c += vec3(1.0, 0.97, 0.9) * 1.3 * smoothstep(0.72, 0.99, dot(r, normalize(vec3(-0.6, 0.45, 0.65))));
  c += vec3(1.0, 0.92, 0.75) * 0.8 * smoothstep(0.8, 0.99, dot(r, normalize(vec3(0.75, 0.05, 0.6))));
  c += vec3(0.7) * smoothstep(0.93, 1.0, dot(r, normalize(vec3(0.15, -0.3, 0.95))));
  return c;
}

void main() {
  vec3 n = normalize(vN);
  vec3 base = vec3(0.86, 0.45, 0.03);
  if (abs(vFace) > 0.5) {
    base = pow(texture2D(uColor, vUv).rgb, vec3(2.2));
    float e = 1.0 / 420.0;
    float hx = texture2D(uHeight, vUv + vec2(e, 0.0)).r - texture2D(uHeight, vUv - vec2(e, 0.0)).r;
    float hy = texture2D(uHeight, vUv + vec2(0.0, e)).r - texture2D(uHeight, vUv - vec2(0.0, e)).r;
    n = normalize(n - 1.6 * (hx * (uRot * vec3(vFace, 0.0, 0.0)) + hy * (uRot * vec3(0.0, 1.0, 0.0))));
  }
  vec3 v = normalize(-vP);
  vec3 r = reflect(-v, n);
  vec3 col = base * (studio(r) * 0.95 + 0.16);
  col += vec3(1.0, 0.9, 0.65) * 0.45 * pow(max(dot(r, normalize(vec3(-0.45, 0.6, 0.65))), 0.0), 36.0);
  col += vec3(1.0, 0.82, 0.45) * 0.3 * pow(1.0 - max(dot(n, v), 0.0), 4.0);
  // warm it, then a filmic curve so the gold stays deep instead of washing out
  col *= vec3(1.02, 0.7, 0.55);
  col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
  gl_FragColor = vec4(pow(col, vec3(1.0 / 2.2)), 1.0);
}`;

const T = 0.16; // thickness

function geometry() {
  const data: number[] = []; // x y z, nx ny nz, u v, face
  const push = (p: number[], n: number[], uv = [0, 0], face = 0) => data.push(...p, ...n, ...uv, face);
  const TAU = Math.PI * 2;

  // the two stamped faces
  for (const s of [1, -1]) {
    for (let i = 0; i < 128; i++) {
      for (const [r, a] of [[0, 0], [0.99, i], [0.99, i + 1]]) {
        const x = r * Math.cos((a / 128) * TAU), y = r * Math.sin((a / 128) * TAU);
        push([x, y, (s * T) / 2], [0, 0, s], [(s * x) / 2 + 0.5, y / 2 + 0.5], s);
      }
    }
  }
  // reeded edge
  for (let i = 0; i < 240; i++) {
    const a = (i / 240) * TAU, b = ((i + 1) / 240) * TAU;
    const ra = i % 2 ? 0.975 : 1, rb = i % 2 ? 1 : 0.975;
    const A = [ra * Math.cos(a), ra * Math.sin(a)], B = [rb * Math.cos(b), rb * Math.sin(b)];
    const len = Math.hypot(B[1] - A[1], B[0] - A[0]);
    const n = [(B[1] - A[1]) / len, -(B[0] - A[0]) / len, 0];
    for (const [p, z] of [[A, T / 2], [A, -T / 2], [B, -T / 2], [A, T / 2], [B, -T / 2], [B, T / 2]] as const) {
      push([p[0], p[1], z], n);
    }
  }
  // raised rim on both sides
  for (const s of [1, -1]) {
    const point = (i: number, j: number) => {
      const a = (i / 160) * TAU, b = (j / 14) * TAU;
      const R = 0.972 + 0.03 * Math.cos(b);
      return {
        p: [R * Math.cos(a), R * Math.sin(a), (s * T) / 2 + 0.03 * Math.sin(b)],
        n: [Math.cos(b) * Math.cos(a), Math.cos(b) * Math.sin(a), Math.sin(b)],
      };
    };
    for (let i = 0; i < 160; i++) {
      for (let j = 0; j < 14; j++) {
        for (const [di, dj] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) {
          const q = point(i + di, j + dj);
          push(q.p, q.n);
        }
      }
    }
  }
  return new Float32Array(data);
}

/** Draws one face, either as colour or as a height map for the stamped relief. */
function face(height: boolean, family: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  const g = c.getContext("2d")!;
  const m = 512;
  const hi = height ? "#fff" : "#ffdf85";
  g.fillStyle = height ? "#555" : "#f6b934";
  g.fillRect(0, 0, 1024, 1024);
  g.strokeStyle = hi;
  for (const [r, w] of [[452, 16], [350, 6]]) {
    g.lineWidth = w;
    g.beginPath();
    g.arc(m, m, r, 0, 7);
    g.stroke();
  }
  g.fillStyle = hi;
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    g.beginPath();
    g.arc(m + Math.cos(a) * 482, m + Math.sin(a) * 482, 9, 0, 7);
    g.fill();
  }
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = `700 54px ${family}`;
  const ring = "COINMIND • CALCULATORS • INDIA • ";
  for (let i = 0; i < ring.length; i++) {
    g.save();
    g.translate(m, m);
    g.rotate((i / ring.length) * Math.PI * 2);
    g.fillText(ring[i], 0, -400);
    g.restore();
  }
  g.font = `800 470px ${family}`;
  const rupee = (dx: number, dy: number, colour: string) => {
    g.fillStyle = colour;
    g.fillText("₹", m + dx, m + 24 + dy);
  };
  if (!height) {
    rupee(10, 12, "#8a5c00");
    rupee(-6, -6, "#ffe9a8");
  }
  rupee(0, 0, height ? "#fff" : "#ffd052");
  return c;
}

export function startCoin(canvas: HTMLCanvasElement, opts: { still: boolean; onReady: () => void }) {
  const gl = canvas.getContext("webgl", { antialias: true, alpha: true });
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

  const mesh = geometry();
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.STATIC_DRAW);
  let offset = 0;
  for (const [name, size] of [["aPos", 3], ["aNormal", 3], ["aUv", 2], ["aFace", 1]] as const) {
    const at = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, size, gl.FLOAT, false, 36, offset);
    offset += size * 4;
  }
  gl.enable(gl.DEPTH_TEST);
  const uRot = gl.getUniformLocation(program, "uRot");
  const uBob = gl.getUniformLocation(program, "uBob");

  const texture = (unit: number, name: string, image: HTMLCanvasElement) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.uniform1i(gl.getUniformLocation(program, name), unit);
  };

  let ready = false, stopped = false, visible = true, moving = !opts.still;
  let frameId = 0, clock = 0, last = 0;
  let spin = 0, speed = 0, drag: number | null = null;
  let aimX = 0, aimY = 0, lookX = 0, lookY = 0;

  function draw(now: number) {
    frameId = 0;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0);
    last = now;
    if (moving) clock += dt;

    if (drag === null) {
      spin += speed;
      speed *= 0.94;
      // settle with a face forward
      if (Math.abs(speed) < 0.02) spin += (Math.round(spin / Math.PI) * Math.PI - spin) * 0.06;
    }
    lookX += (aimX - lookX) * 0.08;
    lookY += (aimY - lookY) * 0.08;

    // spins in, then sways, with one full turn every eight seconds
    const enter = opts.still ? 1 : Math.min(1, clock / 1.6);
    const beat = Math.max(0, Math.min(1, ((clock % 8) - 6.4) / 1.6));
    const turn = beat * beat * (3 - 2 * beat) * Math.PI * 2;
    const ry = spin + lookX * 0.7 + Math.sin(clock * 0.9) * 0.42 + turn - Math.pow(1 - enter, 3) * Math.PI * 2
      + (moving ? window.scrollY * 0.004 : 0);
    const rx = lookY * 0.5 + Math.sin(clock * 0.65) * 0.09 + 0.04;
    const rz = -0.08;

    const [a, b, c, d, e, f] = [Math.cos(rx), Math.sin(rx), Math.cos(ry), Math.sin(ry), Math.cos(rz), Math.sin(rz)];
    // Rx * Ry * Rz, column by column
    gl!.uniformMatrix3fv(uRot, false, [
      c * e, a * f + b * d * e, b * f - a * d * e,
      -c * f, a * e - b * d * f, b * e + a * d * f,
      d, -b * c, a * c,
    ]);
    gl!.uniform1f(uBob, Math.sin(clock * 1.3) * 0.035);
    gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT);
    gl!.drawArrays(gl!.TRIANGLES, 0, mesh.length / 9);

    const settling = drag !== null || Math.abs(speed) > 0.001
      || Math.abs(aimX - lookX) + Math.abs(aimY - lookY) > 0.002
      || Math.abs(spin - Math.round(spin / Math.PI) * Math.PI) > 0.002;
    if (moving || settling) wake();
    else last = 0;
  }

  function wake() {
    if (!frameId && ready && !stopped && visible) frameId = requestAnimationFrame(draw);
  }

  const resize = () => {
    const size = Math.round(canvas.clientWidth * Math.min(2, window.devicePixelRatio || 1));
    if (size && canvas.width !== size) {
      canvas.width = canvas.height = size;
      gl.viewport(0, 0, size, size);
    }
    wake();
  };
  const down = (e: PointerEvent) => {
    drag = e.clientX;
    speed = 0;
    canvas.setPointerCapture(e.pointerId);
    wake();
  };
  const move = (e: PointerEvent) => {
    if (!opts.still) {
      aimX = e.clientX / window.innerWidth - 0.5;
      aimY = e.clientY / window.innerHeight - 0.5;
    }
    if (drag !== null) {
      speed = (e.clientX - drag) * 0.012;
      spin += speed;
      drag = e.clientX;
    }
    wake();
  };
  const up = () => {
    drag = null;
    wake();
  };

  const sizer = new ResizeObserver(resize);
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    last = 0;
    wake();
  });
  sizer.observe(canvas);
  seen.observe(canvas);
  canvas.addEventListener("pointerdown", down);
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerup", up);
  window.addEventListener("pointercancel", up);
  window.addEventListener("scroll", wake, { passive: true });

  const family = getComputedStyle(canvas).fontFamily || "sans-serif";
  document.fonts.load(`800 100px ${family}`, "₹C").finally(() => {
    if (stopped) return;
    texture(0, "uColor", face(false, family));
    texture(1, "uHeight", face(true, family));
    ready = true;
    resize();
    opts.onReady();
  });

  return {
    setMoving(on: boolean) {
      moving = on;
      last = 0;
      wake();
    },
    stop() {
      stopped = true;
      cancelAnimationFrame(frameId);
      sizer.disconnect();
      seen.disconnect();
      canvas.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("scroll", wake);
    },
  };
}
