// agent-notes: { ctx: "Cinematic 3D WebGL2 Shader Stage (3-source lighting, wet-floor Fresnel reflections, volumetric light shaft, dust motes, ACES filmic grade) + 2D fallback", deps: [], state: "active", last: "antigravity@2026-12-18" }
'use client';

import { useEffect, useRef } from 'react';

export type TheaterMood = 'neutral' | 'roast' | 'praise';

const MOOD_RGB_NORM: Record<TheaterMood, [number, number, number]> = {
  neutral: [0.388, 0.4, 0.945],   // #6366F1 ethereal indigo
  roast: [1.0, 0.18, 0.231],      // #FF2E3B cinema crimson
  praise: [0.898, 0.722, 0.294],  // #E5B84B oscar gold
};

export function dispatchTheaterMood(mood: TheaterMood) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('codelol-mood-change', { detail: mood }));
  }
}

const VERT_SRC = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG_SRC = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform float uScroll;
uniform vec3 uMoodColor;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.05;
    a *= 0.5;
  }
  return v;
}

// ACES Filmic Tone Mapping (linear -> display)
vec3 acesFilm(vec3 x) {
  float a = 2.51;
  float b = 0.03;
  float c = 2.43;
  float d = 0.59;
  float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

void main() {
  vec2 uv = vUv;
  float aspect = uRes.x / max(1.0, uRes.y);

  // Subtle 3D camera parallax from pointer & scroll
  vec2 camOffset = (uPointer - 0.5) * vec2(0.28, 0.16);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

  // Ray direction in 3D studio space
  vec3 ro = vec3(camOffset.x * 0.9, 0.42 - camOffset.y * 0.35 - uScroll * 0.18, 2.4);
  vec3 rd = normalize(vec3(p.x - camOffset.x * 0.25, p.y - camOffset.y * 0.15, -1.6));

  // Linear-space base obsidian theater darkness (#08080A equivalent in linear)
  vec3 col = vec3(0.004, 0.004, 0.006);

  // 1. Cool window / skylight indirect fill (upper left)
  vec2 coolPos = vec2(-0.48 * aspect, 0.38) - camOffset * 0.22;
  float coolDist = length(p - coolPos);
  vec3 coolLight = vec3(0.11, 0.18, 0.42) * exp(-coolDist * 1.85) * 0.42;

  // 2. Warm / Mood practical spotlight (tracks pointer subtly)
  vec2 keyPos = vec2(0.32 * aspect, 0.18) + (uPointer - 0.5) * vec2(0.55, 0.35);
  float keyDist = length(p - keyPos);
  float mist = fbm(p * 1.6 + vec2(uTime * 0.04, -uTime * 0.025));
  vec3 keyLight = uMoodColor * exp(-keyDist * (1.75 - mist * 0.35)) * (0.55 + 0.22 * mist);

  // Concentrated peak bloom around practical source
  vec3 peakBloom = uMoodColor * exp(-keyDist * 4.8) * 0.22;

  // 3. Moving Volumetric Light Shaft (diagonal studio beam with depth extinction)
  float beamAngle = -0.52 + sin(uTime * 0.14) * 0.08;
  vec2 beamDir = vec2(cos(beamAngle), sin(beamAngle));
  vec2 beamOrigin = vec2(-0.25 * aspect + sin(uTime * 0.11) * 0.18, 0.65);
  vec2 rel = p - beamOrigin;
  float along = dot(rel, beamDir);
  float perp = abs(rel.x * (-beamDir.y) + rel.y * beamDir.x);
  float coneWidth = 0.12 + max(0.0, along) * 0.38;
  float shaft = smoothstep(coneWidth, 0.0, perp) * smoothstep(-0.1, 0.35, along) * exp(-max(0.0, along) * 0.85);
  float shaftNoise = 0.65 + 0.35 * fbm(p * 3.0 + vec2(uTime * 0.06, uTime * 0.03));
  vec3 beamCol = mix(vec3(0.45, 0.52, 0.78), uMoodColor, 0.45) * shaft * shaftNoise * 0.26;

  col += coolLight + keyLight + peakBloom + beamCol;

  // 4. Floating Dust Motes (lit only where the beam or key light crosses them)
  vec2 dustUv = p * 26.0 + vec2(uTime * 0.18, -uTime * 0.12);
  vec2 dustCell = floor(dustUv);
  vec2 dustLocal = fract(dustUv) - 0.5;
  float dustRand = hash21(dustCell);
  if (dustRand > 0.86) {
    vec2 jitter = vec2(hash21(dustCell + 1.7), hash21(dustCell + 3.1)) - 0.5;
    float d = length(dustLocal - jitter * 0.55);
    float speck = smoothstep(0.09, 0.01, d) * (0.4 + 0.6 * sin(uTime * 1.8 + dustRand * 20.0));
    float beamVis = clamp(shaft * 2.2 + exp(-keyDist * 2.4) * 0.7, 0.0, 1.0);
    col += mix(vec3(0.85, 0.88, 0.95), uMoodColor, 0.35) * speck * beamVis * 0.45;
  }

  // 5. Wet Obsidian Studio Floor with Fresnel Reflections (y < horizon)
  if (rd.y < -0.02) {
    float floorY = -0.35;
    float tFloor = (floorY - ro.y) / rd.y;
    if (tFloor > 0.0 && tFloor < 24.0) {
      vec3 hit = ro + rd * tFloor;
      // Micro-ripple normal perturbation
      float r1 = fbm(hit.xz * 2.4 + vec2(uTime * 0.12, -uTime * 0.09));
      float r2 = fbm(hit.xz * 5.2 - vec2(uTime * 0.16, uTime * 0.11));
      vec3 N = normalize(vec3((r1 - 0.5) * 0.14, 1.0, (r2 - 0.5) * 0.14));
      vec3 V = -rd;
      float ndotv = clamp(dot(N, V), 0.0, 1.0);
      float fresnel = 0.04 + 0.96 * pow(1.0 - ndotv, 5.0);

      // Distance attenuation so far horizon blends smoothly into darkness
      float distFade = exp(-tFloor * 0.16);
      float floorMask = smoothstep(-0.02, -0.14, rd.y) * distFade;

      // Reflected practical & cool lights across wet surface
      vec3 R = reflect(-V, N);
      float reflKey = exp(-length(R.xy - vec2(keyPos.x * 0.45, 0.18)) * 3.2);
      float reflCool = exp(-length(R.xy - vec2(coolPos.x * 0.45, 0.25)) * 3.0);
      vec3 reflCol = uMoodColor * reflKey * 0.65 + vec3(0.14, 0.22, 0.48) * reflCool * 0.35;

      // Subtle wet sheen from overhead beam
      float beamPool = exp(-abs(hit.x - beamOrigin.x * 1.4) * 1.2) * 0.12;
      col += (reflCol * fresnel + uMoodColor * beamPool * fresnel) * floorMask;
    }
  }

  // ACES Filmic Tone Mapping + gamma encode
  col = acesFilm(col);
  col = pow(col, vec3(1.0 / 2.2));
  fragColor = vec4(col, 1.0);
}
`;

export function AtmosphericCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let pointerX = 0.5;
    let pointerY = 0.35;
    let smoothX = pointerX;
    let smoothY = pointerY;
    let scrollProgress = 0;
    let smoothScroll = 0;

    let targetRgb = MOOD_RGB_NORM.neutral;
    const currentRgb: [number, number, number] = [...MOOD_RGB_NORM.neutral];

    const handleMove = (e: MouseEvent) => {
      pointerX = e.clientX / Math.max(1, window.innerWidth);
      pointerY = e.clientY / Math.max(1, window.innerHeight);
    };

    const handleScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const handleMood = (e: Event) => {
      const custom = e as CustomEvent<TheaterMood>;
      if (custom.detail && MOOD_RGB_NORM[custom.detail]) {
        targetRgb = MOOD_RGB_NORM[custom.detail];
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('codelol-mood-change', handleMood);

    // Attempt WebGL2 Cinematic 3D Shader Stage
    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      powerPreference: 'high-performance',
    });

    if (gl) {
      const compileShader = (type: number, src: string) => {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      };

      const vs = compileShader(gl.VERTEX_SHADER, VERT_SRC);
      const fs = compileShader(gl.FRAGMENT_SHADER, FRAG_SRC);
      const prog = vs && fs ? gl.createProgram() : null;

      if (prog && vs && fs) {
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);

        if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
          const vao = gl.createVertexArray();
          const buf = gl.createBuffer();
          gl.bindVertexArray(vao);
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
            gl.STATIC_DRAW
          );
          const posLoc = gl.getAttribLocation(prog, 'aPos');
          gl.enableVertexAttribArray(posLoc);
          gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

          const uRes = gl.getUniformLocation(prog, 'uRes');
          const uTime = gl.getUniformLocation(prog, 'uTime');
          const uPointer = gl.getUniformLocation(prog, 'uPointer');
          const uScroll = gl.getUniformLocation(prog, 'uScroll');
          const uMoodColor = gl.getUniformLocation(prog, 'uMoodColor');

          const resizeGl = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
            canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
            gl.viewport(0, 0, canvas.width, canvas.height);
          };
          resizeGl();
          window.addEventListener('resize', resizeGl, { passive: true });

          const renderGl = (t: number) => {
            for (let i = 0; i < 3; i++) {
              currentRgb[i] += (targetRgb[i] - currentRgb[i]) * 0.04;
            }
            smoothX += (pointerX - smoothX) * 0.045;
            smoothY += (pointerY - smoothY) * 0.045;
            smoothScroll += (scrollProgress - smoothScroll) * 0.06;

            gl.useProgram(prog);
            gl.bindVertexArray(vao);
            gl.uniform2f(uRes, canvas.width, canvas.height);
            gl.uniform1f(uTime, t * 0.001);
            gl.uniform2f(uPointer, smoothX, 1.0 - smoothY);
            gl.uniform1f(uScroll, smoothScroll);
            gl.uniform3f(uMoodColor, currentRgb[0], currentRgb[1], currentRgb[2]);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

            if (!prefersReducedMotion) {
              animId = requestAnimationFrame(renderGl);
            }
          };

          if (prefersReducedMotion) {
            renderGl(0);
          } else {
            animId = requestAnimationFrame(renderGl);
          }

          return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('resize', resizeGl);
            window.removeEventListener('mousemove', handleMove);
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('codelol-mood-change', handleMood);
            gl.deleteProgram(prog);
            gl.deleteShader(vs);
            gl.deleteShader(fs);
            gl.deleteBuffer(buf);
            gl.deleteVertexArray(vao);
          };
        }
      }
    }

    // 2D Canvas Fallback (when WebGL2 is unavailable, e.g. jsdom or older devices)
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return () => {
        window.removeEventListener('mousemove', handleMove);
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('codelol-mood-change', handleMood);
      };
    }

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize2d = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize2d, { passive: true });

    const draw2d = (t: number) => {
      for (let i = 0; i < 3; i++) {
        currentRgb[i] += (targetRgb[i] - currentRgb[i]) * 0.04;
      }
      smoothX += (pointerX - smoothX) * 0.04;
      smoothY += (pointerY - smoothY) * 0.04;

      const r = Math.round(currentRgb[0] * 255);
      const g = Math.round(currentRgb[1] * 255);
      const b = Math.round(currentRgb[2] * 255);

      ctx.clearRect(0, 0, width, height);
      const cx = width * (0.3 + smoothX * 0.4) + Math.sin(t * 0.0002) * width * 0.05;
      const cy = height * (0.2 + smoothY * 0.35);
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(width, height) * 0.55);
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.18)`);
      grad.addColorStop(1, 'rgba(8, 8, 10, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(draw2d);
      }
    };

    if (prefersReducedMotion) {
      draw2d(0);
    } else {
      animId = requestAnimationFrame(draw2d);
    }

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize2d);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('codelol-mood-change', handleMood);
    };
  }, []);

  return (
    <>
      {/* Live 60fps Cinematic 3D WebGL2 Stage */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 w-full h-full"
      />

      {/* Soft Radial Theater Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(4,4,6,0.78)_100%)]"
      />

      {/* Subtle 35mm Film Grain Overlay (SVG fractalNoise) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 w-full h-full opacity-[0.035] mix-blend-overlay"
      >
        <filter id="codelol-film-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#codelol-film-grain)" />
      </svg>
    </>
  );
}
