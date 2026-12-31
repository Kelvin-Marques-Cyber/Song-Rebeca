// Entre Mares — the ocean that rises from the record.
// Drawn on the front faces of a bounding cylinder. Each fragment casts the camera ray into a
// vertical water column standing on the vinyl (radius uR, height uLevel above the record),
// finds the wavy surface or the side wall, refracts, absorbs, scatters and reflects. Below the
// record the column opens into a virtual deep ocean (uPortal) with parallax silhouette layers.

uniform sampler2D uSceneColor;
uniform sampler2D uSceneDepth;
uniform sampler2D uSkyTex;    // per-track sky (equirect, upper hemisphere)
uniform sampler2D uDeepTex;   // 2x2 atlas of deep layers (rgb + alpha)
uniform vec2 uRes;
uniform mat4 uInvProj;
uniform mat4 uViewProj;
uniform vec3 uCamPos;
uniform vec3 uCenter;
uniform float uR, uLevel, uRise, uPortal, uTime, uIslandR;
uniform float uWaveAmp, uWaveFreq, uChop, uWaveSpeed, uSwirl, uMirror;
uniform float uRain, uBio, uFoamAmt, uCaustics, uShafts, uSkyMix, uFlash, uScarlet;
uniform vec4 uSwimA;          // head.xz, feet.xz (column-local)
uniform vec4 uSwimB;          // theta, path radius, kick, speed
uniform vec4 uRipples[16];    // x, z, start time, amplitude
uniform vec3 uLampPos, uLampCol, uTvPos, uTvCol;
uniform vec3 uDeep, uShallow, uFoam, uAbyss, uScatter, uBioCol;
uniform vec3 uAbsorb;
uniform vec4 uLayers[4];      // depth below record, scale, opacity, spin speed
uniform vec3 uLayerTint[4];
uniform float uBass, uHigh, uEnergy;

varying vec3 vWorld;

#ifndef WATER_STEPS
#define WATER_STEPS 12
#endif
#ifndef SHAFT_STEPS
#define SHAFT_STEPS 5
#endif

const float IOR = 1.333;

float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 hash22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }

// pow(x, 2.0) with x < 0 is NaN on Apple GPUs (Metal), while desktop drivers fold it to x*x: square by hand
float sqf(float x) { return x * x; }

// ---------------------------------------------------------------- surface height
float seaOctave(vec2 uv, float choppy) {
  uv += vnoise(uv);
  vec2 wv = 1.0 - abs(sin(uv));
  vec2 swv = abs(cos(uv));
  wv = mix(wv, swv, wv);
  return pow(max(1.0 - pow(clamp(wv.x * wv.y, 0.0, 1.0), 0.65), 0.0), choppy);
}
const mat2 OCT = mat2(1.6, 1.2, -1.2, 1.6);
float waves(vec2 p, int oct) {
  // the surface turns slowly with the record
  float a = uTime * uSwirl;
  p = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
  vec2 uv = p * uWaveFreq; uv.x *= 0.75;
  float amp = 1.0, ch = uChop, h = 0.0, w = 0.0;
  float t = uTime * uWaveSpeed;
  for (int i = 0; i < 4; i++) {
    if (i >= oct) break;
    float d = seaOctave(uv + t, ch) + seaOctave(uv - t, ch);
    h += d * amp; w += amp * 2.0;
    uv *= OCT; amp *= 0.24; ch = mix(ch, 1.0, 0.2);
  }
  return h / w * 2.0 - 1.0;
}
float distSeg(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h); }

// swimmer wake along her circular path: V ridges (Kelvin angle) + turbulence
float wake(vec2 p, out float foam) {
  float r = length(p), th = atan(p.y, p.x);
  float behind = mod(th - uSwimB.x, 6.2831853);           // she swims with decreasing theta
  float s = behind * uSwimB.y;                              // arc length behind her
  float y = r - uSwimB.y;
  float spread = 0.0045 + s * 0.354;
  float ridge = exp(-sqf((abs(y) - s * 0.354) / (0.0025 + s * 0.02))) * exp(-s * 6.0);
  float core = exp(-sqf(y / (0.004 + s * 0.12))) * exp(-s * 9.0);
  foam = core * (0.6 + 0.4 * vnoise(p * 900.0 + uTime * 3.0)) * smoothstep(0.0, 0.01, s) + ridge * 0.35;
  foam *= uSwimB.w;
  return (ridge * 0.6 + core * 0.4 * sin(s * 420.0 - uTime * 9.0)) * 0.0011 * uSwimB.w * step(spread, 0.3);
}

float ripples(vec2 p, out float foam) {
  float h = 0.0; foam = 0.0;
  for (int i = 0; i < 16; i++) {
    vec4 rp = uRipples[i];
    float age = uTime - rp.z;
    if (age < 0.0 || age > 3.2 || rp.w <= 0.0) continue;
    float d = length(p - rp.xy);
    float rf = age * 0.075 + 0.002;
    float x = (d - rf) / 0.009;
    float env = exp(-x * x) * exp(-age * 1.5) / sqrt(rf * 60.0 + 1.0);
    h += rp.w * env * cos((d - rf) * 520.0);
    foam += rp.w * exp(-d * d / 0.00004) * exp(-age * 3.0) * 900.0;
  }
  return h;
}

float rainDrops(vec2 p) {
  float h = 0.0;
  for (int k = 0; k < 2; k++) {
    vec2 q = p * (55.0 + float(k) * 23.0) + float(k) * 7.3;
    vec2 cell = floor(q);
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
      vec2 c = cell + vec2(i, j);
      vec2 o = hash22(c);
      float t0 = fract(uTime * (0.55 + o.x * 0.5) + o.y);
      float d = length(q - c - o);
      float rf = t0 * 1.6;
      h += exp(-sqf((d - rf) * 7.0)) * (1.0 - t0) * sin((d - rf) * 30.0);
    }
  }
  return h * 0.00022 * uRain;
}

float H(vec2 p, int oct) {
  float r = length(p);
  // waves never deeper than the water itself (the thin film right after the record liquefies)
  float amp = uWaveAmp * (1.0 - uMirror * 0.92) * clamp(uLevel / (uWaveAmp * 1.6 + 0.0001), 0.0, 1.0);
  float h = uLevel + amp * waves(p, oct);
  // meniscus where the column meets the air
  h += 0.0012 * smoothstep(uR - 0.01, uR, r) * uRise;
  // the rising column churns
  h += (1.0 - smoothstep(0.6, 1.0, uRise)) * clamp(uLevel / 0.008, 0.0, 1.0) * 0.003 * sin(r * 180.0 - uTime * 6.0);
  return h;
}
float Hfull(vec2 p, out float foamOut) {
  float fw, fr;
  float h = H(p, 4) + wake(p, fw) + ripples(p, fr) + rainDrops(p);
  // bow wave around her body
  float db = distSeg(p, uSwimA.xy, uSwimA.zw);
  h += 0.0007 * exp(-sqf((db - 0.0095) / 0.0025)) * uSwimB.w;
  foamOut = fw + fr + exp(-sqf((db - 0.0095) / 0.0018)) * 0.3 * uSwimB.w + 0.6 * uSwimB.z * exp(-dot(p - uSwimA.zw, p - uSwimA.zw) / 0.00003);
  return h;
}

// ---------------------------------------------------------------- lighting helpers
float caustic(vec2 p, float t) {
  // the classic tileable caustic expects coordinates around -250 (its 1/length terms blow up near 0)
  vec2 q = mod(p * 60.0, 6.2831853) - 250.0;
  vec2 i = q;
  float c = 1.0, inten = 0.005;
  for (int n = 0; n < 4; n++) {
    float tt = t * (1.0 - (3.5 / float(n + 1)));
    i = q + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1.0 / length(vec2(q.x / (sin(i.x + tt) / inten), q.y / (cos(i.y + tt) / inten)));
  }
  c /= 4.0;
  c = 1.17 - pow(max(c, 0.0), 1.4);
  return clamp(pow(abs(c), 8.0), 0.0, 2.0);
}

vec3 sky(vec3 d) {
  float u = atan(d.z, d.x) / 6.2831853 + 0.5 + uTime * 0.002;
  float v = clamp(asin(clamp(d.y, 0.0, 1.0)) / 1.5707963, 0.0, 1.0);
  vec4 s = texture2D(uSkyTex, vec2(u, v));
  vec3 c = s.rgb;
  // twinkle: the brightest pixels of the sky texture are its stars
  float star = smoothstep(0.62, 0.95, max(c.r, max(c.g, c.b)));
  float tw = 0.55 + 0.45 * sin(uTime * 3.0 + hash12(floor(vec2(u, v) * 400.0)) * 40.0);
  c += c * star * (tw - 0.6) * (1.0 + uHigh * 1.5);
  c += vec3(0.7, 0.75, 1.0) * uFlash * 2.5 * (0.5 + 0.5 * v);
  return c;
}
vec3 room(vec3 d) {
  // what a dark study reflects: warm floor bounce, black ceiling
  return mix(vec3(0.018, 0.011, 0.007), vec3(0.004, 0.003, 0.003), smoothstep(-0.2, 0.6, d.y));
}
vec3 glint(vec3 p, vec3 n, vec3 rd, vec3 lpos, vec3 lcol, float sharp, float k) {
  vec3 L = normalize(lpos - p);
  vec3 h = normalize(L - rd);
  float nh = max(dot(n, h), 0.0);
  float d2 = distance(lpos, p);
  return lcol * (pow(nh, sharp) * k + pow(nh, sharp * 0.08) * k * 0.02) / (1.0 + d2 * d2 * 4.0);
}

float sceneDist(vec2 uv) {
  float z = texture2D(uSceneDepth, uv).x;
  if (z >= 0.99999) return 1e6;
  vec4 v = uInvProj * vec4(uv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0);
  return length(v.xyz / v.w);
}
vec2 project(vec3 w) { vec4 c = uViewProj * vec4(w, 1.0); return clamp(c.xy / c.w * 0.5 + 0.5, vec2(0.001), vec2(0.999)); }

// ---------------------------------------------------------------- the deep below the record
vec3 abyss(vec3 b, vec3 rd) {
  // b: point on the record plane (local), rd: refracted direction going down
  float down = max(-rd.y, 0.05);
  vec3 col = mix(uDeep, uAbyss, smoothstep(0.1, 0.9, 1.0 - down));
  col = mix(col, uAbyss * 0.5, 0.4);
  // cylinder wall of the well: where the ray leaves the disc footprint below the record
  float a = dot(rd.xz, rd.xz), bb = 2.0 * dot(b.xz, rd.xz), c = dot(b.xz, b.xz) - uR * uR;
  float tw = (-bb + sqrt(max(bb * bb - 4.0 * a * c, 0.0))) / (2.0 * max(a, 1e-5));
  float wallDepth = tw * down;
  // silhouettes and lights on parallax layers, far to near
  for (int k = 3; k >= 0; k--) {
    vec4 L = uLayers[k];
    if (L.z <= 0.001) continue;
    float t = L.x / down;
    vec3 q = b + rd * t;
    if (t > tw) continue;
    float sp = uTime * L.w;
    vec2 xy = mat2(cos(sp), -sin(sp), sin(sp), cos(sp)) * q.xz / (uR * L.y);
    vec2 uv = xy * 0.5 + 0.5;
    if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) continue;
    vec2 tile = vec2(mod(float(k), 2.0), floor(float(k) / 2.0)) * 0.5;
    vec4 s = texture2D(uDeepTex, tile + uv * 0.5);
    float fog = exp(-L.x * 7.0);
    col = mix(col, s.rgb * uLayerTint[k] * fog + uAbyss * (1.0 - fog), s.a * L.z);
  }
  // light shafts falling into the well
  float sh = fbm(b.xz * 40.0 + rd.xz * 3.0 + vec2(uTime * 0.05, 0.0));
  col += uScatter * pow(max(sh, 0.0), 3.0) * 0.6 * uShafts * (0.6 + 0.4 * down);
  // bioluminescent motes drifting in the deep
  if (uBio > 0.0) {
    for (int k = 0; k < 3; k++) {
      float dk = 0.02 + float(k) * 0.05;
      vec3 q = b + rd * (dk / down);
      vec2 g = q.xz * (120.0 - float(k) * 30.0) + vec2(0.0, uTime * 0.2);
      vec2 id = floor(g), f = fract(g) - 0.5;
      vec2 o = hash22(id) - 0.5;
      float m = smoothstep(0.08, 0.0, length(f - o * 0.6)) * step(0.82, hash12(id + 3.1));
      col += uBioCol * m * uBio * (0.6 + 0.4 * sin(uTime * 2.0 + hash12(id) * 20.0)) * exp(-dk * 6.0);
    }
  }
  // the well wall fades into black
  col *= smoothstep(0.35, 0.02, wallDepth) * 0.85 + 0.15;
  return col;
}

void main() {
  vec2 suv = gl_FragCoord.xy / uRes;
  vec3 rd = normalize(vWorld - uCamPos);
  vec3 o = uCamPos - uCenter;

  // ray vs vertical cylinder
  float a = dot(rd.xz, rd.xz), b = 2.0 * dot(o.xz, rd.xz), c = dot(o.xz, o.xz) - uR * uR;
  float disc = b * b - 4.0 * a * c;
  if (disc < 0.0 || uRise <= 0.0005) discard;
  float sq = sqrt(disc);
  float t0 = (-b - sq) / (2.0 * a), t1 = (-b + sq) / (2.0 * a);
  float amp = uWaveAmp * 1.4 + 0.004;
  float topY = uLevel + amp;
  float tTop = rd.y < 0.0 ? (topY - o.y) / rd.y : 1e6;
  float tBot = rd.y < 0.0 ? (0.0 - o.y) / rd.y : 1e6;
  float tStart = max(t0, o.y > topY ? tTop : 0.0);
  float tEnd = min(t1, tBot);
  if (tStart > tEnd) discard;

  float tScene = sceneDist(suv);

  // find the entry: side wall or wave surface
  float tHit = -1.0; bool wall = false;
  vec3 p0 = o + rd * t0;
  if (t0 >= tStart - 1e-5 && p0.y > 0.0 && p0.y < H(p0.xz, 2)) { tHit = t0; wall = true; }
  else {
    float dt = (tEnd - tStart) / float(WATER_STEPS);
    float tp = tStart, dp = 1.0;
    for (int i = 0; i <= WATER_STEPS; i++) {
      float tt = tStart + dt * float(i);
      vec3 p = o + rd * tt;
      float d = p.y - H(p.xz, 2);
      if (d < 0.0) {
        // bisection refine between tp and tt
        float lo = tp, hi = tt;
        for (int k = 0; k < 4; k++) { float m = 0.5 * (lo + hi); vec3 pm = o + rd * m; if (pm.y - H(pm.xz, 2) < 0.0) hi = m; else lo = m; }
        tHit = hi; break;
      }
      tp = tt; dp = d;
    }
  }
  if (tHit < 0.0) discard;
  if (tScene < tHit - 0.0002) discard;           // something stands in front of the water

  vec3 P = o + rd * tHit;
  if (length(P.xz) < uIslandR) discard;          // the label island stays dry
  vec3 Pw = P + uCenter;
  float foam = 0.0;
  vec3 n;
  if (wall) {
    n = normalize(vec3(P.x, 0.0, P.z));
    vec3 tng = normalize(vec3(-P.z, 0.0, P.x));
    float wv = sin(P.y * 300.0 - uTime * 2.0 + atan(P.z, P.x) * 8.0) * 0.06 + (vnoise(vec2(atan(P.z, P.x) * 30.0, P.y * 200.0 - uTime)) - 0.5) * 0.12;
    n = normalize(n + tng * wv + vec3(0.0, wv * 0.5, 0.0));
    float hw = H(P.xz, 2);
    foam += smoothstep(0.004, 0.0, hw - P.y) * 0.8;               // bright meniscus line on top
  } else {
    float e = 0.0012, f0, f1, f2;
    float h0 = Hfull(P.xz, f0);
    float hx = Hfull(P.xz + vec2(e, 0.0), f1);
    float hz = Hfull(P.xz + vec2(0.0, e), f2);
    n = normalize(vec3(-(hx - h0) / e, 1.0, -(hz - h0) / e));
    n = normalize(mix(n, vec3(0.0, 1.0, 0.0), uMirror * 0.85));
    float crest = clamp((h0 - uLevel) / max(uWaveAmp, 1e-4), 0.0, 1.0);
    foam += f0 + smoothstep(0.55, 1.0, crest) * uFoamAmt * (0.5 + 0.5 * fbm(P.xz * 300.0 + uTime));
    foam += smoothstep(uR - 0.005, uR, length(P.xz)) * 0.9;     // rim foam
  }
  foam = clamp(foam * (0.55 + 0.45 * fbm(P.xz * 520.0 + vec2(uTime * 0.6, -uTime * 0.4))), 0.0, 1.0);

  // ---------------- transmission
  vec3 rr = refract(rd, n, 1.0 / IOR);
  if (dot(rr, rr) < 0.01) rr = reflect(rd, n);
  float exitOrig = tEnd;                                       // unrefracted exit (wall or record)
  float tOpaque = min(tScene, exitOrig + 1e3);
  bool seesRecord = abs(tScene - tBot) < 0.003 && tBot <= t1 + 1e-4;
  bool seesThrough = tScene > exitOrig + 0.002;               // ray leaves the column through the far wall
  float thick = clamp(min(tScene, exitOrig) - tHit, 0.0, 0.6);
  // refracted path: where does it reach the record / wall?
  float tb = rr.y < 0.0 ? -P.y / rr.y : 1e6;
  float a2 = dot(rr.xz, rr.xz), b2 = 2.0 * dot(P.xz, rr.xz), c2 = dot(P.xz, P.xz) - uR * uR;
  float tw = (-b2 + sqrt(max(b2 * b2 - 4.0 * a2 * c2, 0.0))) / (2.0 * max(a2, 1e-6));
  float tx = min(tb, tw);
  vec3 endP = P + rr * min(tx, max(thick, 0.002));
  vec2 ruv = project(endP + uCenter);
  if (sceneDist(ruv) < tHit - 0.002) ruv = suv;               // do not refract what is in front
  vec3 bg = texture2D(uSceneColor, ruv).rgb;
  vec3 T = exp(-uAbsorb * thick);
  vec3 trans;
  if (seesRecord && tb <= tw) {
    vec3 B = P + rr * tb;
    if (length(B.xz) < uIslandR * 1.05) B.xz = normalize(B.xz + 1e-5) * uIslandR * 1.05;
    float cst = caustic(B.xz + vec2(uTime * 0.004), uTime * 0.6) * uCaustics;
    vec3 vinylSeen = bg * (1.0 + cst * 2.2 * uLampCol) * T;
    vec3 deep = abyss(B, rr) * (0.55 + 0.45 * T);
    trans = mix(vinylSeen, deep, uPortal);
  } else {
    // an object inside the water (her body, the tonearm) or the room behind the column
    float cst = caustic(endP.xz + vec2(0.0, uTime * 0.003), uTime * 0.6) * uCaustics * (seesThrough ? 0.2 : 1.0);
    trans = bg * T * (1.0 + cst * 1.6 * uLampCol);
  }
  // in-scattering + light shafts inside the column
  vec3 inscatter = uShallow * (1.0 - exp(-thick * 9.0)) * 0.3;
  {
    float acc = 0.0;
    for (int i = 0; i < SHAFT_STEPS; i++) {
      float tt = tHit + thick * (float(i) + 0.5) / float(SHAFT_STEPS);
      vec3 q = o + rd * tt;
      vec2 lp = q.xz - normalize(uLampPos.xz - uCenter.xz) * (uLevel - q.y) * 0.8;
      float sh = fbm(lp * 70.0 + vec2(uTime * 0.07, uTime * 0.03));
      acc += pow(max(sh, 0.0), 4.0) * exp(-(tt - tHit) * 6.0);
    }
    inscatter += uLampCol * uScatter * acc / float(SHAFT_STEPS) * 3.0 * uShafts;
  }
  trans += inscatter * (1.0 + uBass * 0.25);
  // scarlet to white (Isaías 1:18): tint of the body of water
  trans = mix(trans, trans * vec3(1.6, 0.25, 0.2) + vec3(0.12, 0.0, 0.0), uScarlet);

  // ---------------- reflection
  vec3 refl = reflect(rd, n);
  float F = 0.02 + 0.98 * pow(1.0 - clamp(dot(-rd, n), 0.0, 1.0), 5.0);
  F = mix(F, 0.6, uMirror * 0.6);
  vec3 rc = mix(room(refl), sky(refl), uSkyMix);
  // the mirror reflects the room for real: sample the scene along the reflected ray
  vec3 rp = Pw + refl * 0.25;
  rc = mix(rc, texture2D(uSceneColor, project(rp)).rgb, 0.35 * (1.0 - uSkyMix) + uMirror * 0.3);
  vec3 spec = glint(Pw, n, rd, uLampPos, uLampCol, 1400.0, 3.5) + glint(Pw, n, rd, uTvPos, uTvCol, 600.0, 0.5);
  // sparkle: tiny sharp glints that dance with the highs
  spec *= 1.0 + uHigh * 1.2;
  vec3 col = mix(trans, rc, F) + spec;
  // subsurface light through thin crests
  if (!wall) col += uShallow * uLampCol * pow(clamp((P.y - uLevel) / max(uWaveAmp, 1e-4), 0.0, 1.0), 2.0) * 0.12;
  // bioluminescent foam
  vec3 foamCol = uFoam * (0.35 + 0.65 * max(dot(n, normalize(uLampPos - Pw)), 0.0)) * (0.6 + uLampCol * 0.5);
  foamCol += uBioCol * uBio * 1.5;
  col = mix(col, foamCol, foam * 0.85);
  // the side wall: fresnel edge glow + caustic ribbons of the light crossing the column
  if (wall) {
    float rib = caustic(vec2(atan(P.z, P.x) * uR, P.y * 0.6) + 0.3, uTime * 0.5) * uCaustics;
    col += uLampCol * uShallow * rib * 0.6;
    col += uShallow * 0.06 * sqf(1.0 - abs(dot(rd, n)));
  }
  // fade the column in while it rises out of the record
  float alpha = smoothstep(0.0, 0.04, uRise);
  vec3 base = texture2D(uSceneColor, suv).rgb;
  col = clamp(col, 0.0, 24.0);
  if (any(isnan(col))) col = base;               // never let a bad sample poison the bloom
  gl_FragColor = vec4(mix(base, col, alpha), 1.0);
}
