import React, { useEffect, useRef } from 'react';

export interface SilkColors {
  warp: [number, number, number];
  weft: [number, number, number];
  border: [number, number, number];
  zari: [number, number, number];
}

interface SilkStageCanvasProps {
  current: SilkColors;
  previous?: SilkColors;
  wipeProgress?: number; // 0 = full previous, 1 = full current
  pointerX?: number; // 0..1
  pointerY?: number; // 0..1
  variant?: 'hero' | 'footer' | 'curtain';
  className?: string;
}

const VERT_SRC = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

// Shared two-thread shot-silk GLSL recipe (Pseudocode 4 & 8)
const FRAG_SRC = `
precision highp float;
varying vec2 vUv;

uniform float uTime;
uniform vec2 uRes;
uniform vec2 uPtr;
uniform float uWipe;
uniform float uMode; // 0=hero, 1=footer, 2=curtain

uniform vec3 uWarpA, uWeftA, uBorderA, uZariA;
uniform vec3 uWarpB, uWeftB, uBorderB, uZariB;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

// Procedural floral butti motif
float buttiMask(vec2 cell) {
  vec2 p = (cell - 0.5) * 2.1;
  float r = length(p);
  float a = atan(p.y, p.x);
  float petals = 0.24 + 0.14 * cos(a * 8.0);
  float center = smoothstep(0.18, 0.06, r);
  float body = smoothstep(petals + 0.06, petals - 0.04, r);
  // teardrop paisley stem
  float stem = smoothstep(0.08, 0.015, abs(p.x - 0.18 * sin(p.y * 5.0))) * step(0.12, p.y) * step(p.y, 0.52);
  return clamp(max(body * 0.9, max(center, stem * 0.7)), 0.0, 1.0);
}

// Ornamental Kanjivaram zari temple border at bottom
float zariBorder(vec2 uv) {
  float bandH = uMode > 1.5 ? 0.18 : 0.165;
  if (uv.y > bandH) return 0.0;
  float v = uv.y / bandH;
  float x = fract(uv.x * (uRes.x / 84.0));
  // Gopuram temple spires
  float spire = step(v, 0.28 + 0.42 * pow(max(0.0, 1.0 - abs(x - 0.5) * 2.2), 1.4));
  float inner = step(v, 0.18 + 0.28 * pow(max(0.0, 1.0 - abs(x - 0.5) * 2.4), 1.8));
  float filigree = sin((uv.x * 160.0 + v * 14.0)) * sin((uv.x * 160.0 - v * 14.0));
  float line1 = smoothstep(0.04, 0.0, abs(v - 0.94));
  float line2 = smoothstep(0.035, 0.0, abs(v - 0.84));
  float dots = smoothstep(0.12, 0.04, length(vec2((fract(uv.x * 36.0) - 0.5) * 1.4, (v - 0.89) * 10.0)));
  float weave = 0.55 + 0.45 * smoothstep(-0.2, 0.6, filigree);
  return clamp(max(max(line1, line2), max(dots, (spire - inner * 0.45) * weave)), 0.0, 1.0);
}

vec3 shadeSilk(vec2 uv, float foldSlope, float foldHeight, float grain, vec3 warpC, vec3 weftC, vec3 borderC, vec3 zariC) {
  float borderBand = smoothstep(0.19, 0.155, uv.y);

  // Two-thread mixing: fold slope decides whether warp or weft wins
  float threadAngle = clamp(0.5 + foldSlope * 1.45, 0.0, 1.0);
  float weftLine = step(0.5, fract(uv.y * uRes.y * 0.32));
  float warpLine = step(0.5, fract(uv.x * uRes.x * 0.32));
  float microWeave = 0.92 + 0.08 * (weftLine * 0.6 + warpLine * 0.4);
  vec3 clothBase = mix(warpC, weftC, smoothstep(0.15, 0.85, threadAngle));
  clothBase = mix(clothBase, borderC, borderBand * 0.78);
  clothBase *= microWeave;

  // Lighting: one shared warm studio lamp
  vec3 normal = normalize(vec3(-foldSlope * 2.2, 0.14 * sin(uv.y * 9.0), 1.0));
  vec3 lightDir = normalize(vec3(0.32, 0.48, 0.82));
  vec3 viewDir = vec3(0.0, 0.0, 1.0);
  vec3 halfVec = normalize(lightDir + viewDir);

  float diff = clamp(dot(normal, lightDir), 0.15, 1.0);
  // Anisotropic silk sheen stripe across threads
  float aniso = pow(max(0.0, 1.0 - abs(dot(normal, vec3(0.86, 0.22, -0.45)))), 4.0);
  float spec = pow(max(dot(normal, halfVec), 0.0), 18.0);
  float valleyAO = 0.56 + 0.44 * clamp(foldHeight * 0.5 + 0.5, 0.0, 1.0);

  vec3 col = clothBase * (0.48 + 0.74 * diff) * valleyAO;
  col += mix(warpC, vec3(1.0, 0.94, 0.88), 0.45) * aniso * 0.26 * valleyAO;
  col += vec3(1.0, 0.95, 0.86) * spec * 0.18;

  // Subtle woven motif grid on body
  vec2 aspectUv = vec2(uv.x * (uRes.x / max(1.0, uRes.y)), uv.y);
  vec2 gridUv = aspectUv * 4.4;
  vec2 rowOffset = vec2(step(0.5, fract(gridUv.y * 0.5)) * 0.5, 0.0);
  vec2 cell = fract(gridUv + rowOffset);
  float showButti = smoothstep(0.21, 0.26, uv.y) * smoothstep(0.96, 0.86, uv.y);
  float motif = buttiMask(cell) * showButti;

  // Border zari weave
  float borderZari = zariBorder(uv);
  // Keep body buttis delicate in the footer so printed links read with high contrast
  float motifOpacity = (uMode > 0.5 && uMode < 1.5) ? 0.24 : 0.86;
  float goldAmount = clamp(max(motif * motifOpacity, borderZari * 0.92), 0.0, 1.0);

  // Metallic zari flashes bright where folds face the lamp
  float metalThread = 0.55 + 0.45 * sin(uv.x * uRes.x * 1.1 + uv.y * 14.0);
  float zariGlint = 0.42 + 0.82 * pow(max(dot(normal, halfVec), 0.0), 6.0) + 0.35 * aniso;
  vec3 goldColor = zariC * zariGlint * (0.78 + 0.35 * metalThread);
  col = mix(col, goldColor, goldAmount * (uMode > 0.5 && uMode < 1.5 ? 0.72 : 0.88));

  // Fine film-weave texture
  col += (grain - 0.5) * 0.022;
  return col;
}

void main() {
  vec2 uv = vUv;
  float t = uTime * 0.55;

  // Pointer displacement makes cloth breathe & give way
  vec2 ptrDist = uv - uPtr;
  float ptrInfluence = exp(-dot(ptrDist, ptrDist) * 14.0);
  float warpX = uv.x + ptrDist.x * ptrInfluence * 0.055;

  // Natural hanging vertical silk pleats
  float f1 = sin(warpX * 14.5 + sin(uv.y * 2.2 + t * 0.5) * 0.45 + t * 0.32);
  float f2 = sin(warpX * 29.0 - uv.y * 1.6 + t * 0.25) * 0.42;
  float f3 = sin(warpX * 7.2 + uv.y * 0.8 - t * 0.18) * 0.65;
  float foldH = (f1 * 0.5 + f2 * 0.28 + f3 * 0.32);

  // Analytical slope for fold shading
  float d1 = cos(warpX * 14.5 + sin(uv.y * 2.2 + t * 0.5) * 0.45 + t * 0.32) * 0.5;
  float d2 = cos(warpX * 29.0 - uv.y * 1.6 + t * 0.25) * 0.28;
  float d3 = cos(warpX * 7.2 + uv.y * 0.8 - t * 0.18) * 0.32;
  float slope = (d1 + d2 * 1.15 + d3 * 0.5) * 1.35 + ptrDist.x * ptrInfluence * 1.9;

  // Gather UVs tighter on fold sides so motifs bend with cloth!
  vec2 gatheredUv = vec2(
    uv.x + slope * 0.018,
    uv.y + foldH * 0.014
  );

  // Thick rolling fold wipe between old silk (A) and new silk (B)
  float wipeX = uWipe * 1.24 - 0.12;
  float waveEdge = wipeX + sin(uv.y * 6.0 + t) * 0.02;
  float distToFold = uv.x - waveEdge;
  float crest = exp(-pow(distToFold / 0.07, 2.0));
  float inTransition = step(0.005, uWipe) * step(uWipe, 0.995);

  float localSlope = slope - distToFold * 18.0 * crest * inTransition;
  float localH = foldH + crest * 1.2 * inTransition;
  float grain = hash(gl_FragCoord.xy);

  vec3 colA = shadeSilk(gatheredUv, localSlope, localH, grain, uWarpA, uWeftA, uBorderA, uZariA);
  vec3 colB = shadeSilk(gatheredUv, localSlope, localH, grain, uWarpB, uWeftB, uBorderB, uZariB);

  float mixMask = smoothstep(waveEdge - 0.022, waveEdge + 0.022, uv.x);
  // 1 = full B (new), 0 = full A (old)
  vec3 finalCol = mix(colB, colA, mixMask);
  // Darken right behind the thick crest for physical fold depth
  finalCol *= (1.0 - crest * 0.34 * inTransition * smoothstep(0.0, 0.04, distToFold));
  finalCol += vec3(0.95, 0.84, 0.62) * crest * 0.12 * inTransition;

  // Soft studio vignette to ground foreground portraits
  float vig = 1.0 - 0.24 * pow(length(uv - vec2(0.5, 0.52)), 1.7);
  finalCol *= vig;

  gl_FragColor = vec4(finalCol, 1.0);
}
`;

export const SilkStageCanvas: React.FC<SilkStageCanvasProps> = ({
  current,
  previous,
  wipeProgress = 1,
  pointerX = 0.5,
  pointerY = 0.5,
  variant = 'hero',
  className,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const propsRef = useRef({ current, previous: previous ?? current, wipeProgress, pointerX, pointerY, variant });
  propsRef.current = { current, previous: previous ?? current, wipeProgress, pointerX, pointerY, variant };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isVisible = true;
    let rafId = 0;
    let dprScale = Math.min(window.devicePixelRatio || 1, 1.5);
    let slowFrames = 0;
    let lastTime = performance.now();

    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' });
    let use2DFallback = !gl;

    let program: WebGLProgram | null = null;
    let uniforms: Record<string, WebGLUniformLocation | null> = {};

    const compileShader = (type: number, source: string) => {
      if (!gl) return null;
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    if (gl) {
      const vert = compileShader(gl.VERTEX_SHADER, VERT_SRC);
      const frag = compileShader(gl.FRAGMENT_SHADER, FRAG_SRC);
      if (vert && frag) {
        program = gl.createProgram();
        if (program) {
          gl.attachShader(program, vert);
          gl.attachShader(program, frag);
          gl.linkProgram(program);
          if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
            gl.useProgram(program);
            const buf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
            const aPos = gl.getAttribLocation(program, 'aPos');
            gl.enableVertexAttribArray(aPos);
            gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

            ['uTime', 'uRes', 'uPtr', 'uWipe', 'uMode', 'uWarpA', 'uWeftA', 'uBorderA', 'uZariA', 'uWarpB', 'uWeftB', 'uBorderB', 'uZariB'].forEach(
              (name) => {
                uniforms[name] = gl.getUniformLocation(program!, name);
              },
            );
          } else {
            use2DFallback = true;
          }
        }
      } else {
        use2DFallback = true;
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width * dprScale));
      const h = Math.max(1, Math.round(rect.height * dprScale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    const draw2D = (ctx: CanvasRenderingContext2D, time: number) => {
      const { current: cur } = propsRef.current;
      const w = canvas.width;
      const h = canvas.height;
      const toCss = (c: [number, number, number]) =>
        `rgb(${Math.round(c[0] * 255)}, ${Math.round(c[1] * 255)}, ${Math.round(c[2] * 255)})`;
      const grad = ctx.createLinearGradient(0, 0, w, h * 0.25);
      grad.addColorStop(0, toCss(cur.warp));
      grad.addColorStop(0.25, toCss(cur.weft));
      grad.addColorStop(0.5, toCss(cur.warp));
      grad.addColorStop(0.75, toCss(cur.weft));
      grad.addColorStop(1, toCss(cur.border));
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Pleat shadow bands
      for (let i = 0; i < 8; i++) {
        const px = ((i + 0.5) / 8) * w + Math.sin(time * 0.5 + i) * 14;
        const pGrad = ctx.createLinearGradient(px - w * 0.08, 0, px + w * 0.08, 0);
        pGrad.addColorStop(0, 'rgba(0,0,0,0.22)');
        pGrad.addColorStop(0.5, 'rgba(255,245,220,0.12)');
        pGrad.addColorStop(1, 'rgba(0,0,0,0.24)');
        ctx.fillStyle = pGrad;
        ctx.fillRect(px - w * 0.08, 0, w * 0.16, h);
      }

      // Gold zari border
      const bH = h * 0.16;
      ctx.fillStyle = toCss(cur.border);
      ctx.fillRect(0, h - bH, w, bH);
      ctx.fillStyle = toCss(cur.zari);
      ctx.fillRect(0, h - bH, w, 4);
      ctx.fillRect(0, h - bH + 10, w, 2);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 },
    );
    observer.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) isVisible = false;
      else isVisible = true;
    };
    document.addEventListener('visibilitychange', onVisibility);

    const smoothPtr = { x: 0.5, y: 0.5 };
    const start = performance.now();

    const frame = (now: number) => {
      rafId = requestAnimationFrame(frame);
      if (!isVisible) return;

      // Adaptive DPR stepping (Pseudocode 3)
      const dt = now - lastTime;
      lastTime = now;
      if (dt > 24 && dprScale > 0.75) {
        slowFrames += 1;
        if (slowFrames > 14) {
          dprScale = Math.max(0.75, dprScale - 0.18);
          slowFrames = 0;
        }
      } else if (dt < 18 && slowFrames > 0) {
        slowFrames -= 1;
      }

      resize();
      const { current: cur, previous: prev, wipeProgress: wipe, pointerX: px, pointerY: py, variant: v } = propsRef.current;
      smoothPtr.x += (px - smoothPtr.x) * 0.08;
      smoothPtr.y += (py - smoothPtr.y) * 0.08;
      const elapsed = prefersReduced ? 0 : (now - start) * 0.001;

      if (!use2DFallback && gl && program) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.useProgram(program);
        gl.uniform1f(uniforms.uTime, elapsed);
        gl.uniform2f(uniforms.uRes, canvas.width, canvas.height);
        gl.uniform2f(uniforms.uPtr, smoothPtr.x, 1.0 - smoothPtr.y);
        gl.uniform1f(uniforms.uWipe, wipe);
        gl.uniform1f(uniforms.uMode, v === 'hero' ? 0 : v === 'footer' ? 1 : 2);
        gl.uniform3fv(uniforms.uWarpA, prev.warp);
        gl.uniform3fv(uniforms.uWeftA, prev.weft);
        gl.uniform3fv(uniforms.uBorderA, prev.border);
        gl.uniform3fv(uniforms.uZariA, prev.zari);
        gl.uniform3fv(uniforms.uWarpB, cur.warp);
        gl.uniform3fv(uniforms.uWeftB, cur.weft);
        gl.uniform3fv(uniforms.uBorderB, cur.border);
        gl.uniform3fv(uniforms.uZariB, cur.zari);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } else {
        const ctx = canvas.getContext('2d');
        if (ctx) draw2D(ctx, elapsed);
      }
    };

    resize();
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        display: 'block',
        pointerEvents: 'none',
      }}
    />
  );
};
