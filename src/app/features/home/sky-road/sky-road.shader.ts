export const VERTEX_SHADER = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

/**
 * Paisagem procedural: céu, sol, cinco camadas de montanhas e uma estrada em perspectiva.
 * uNight mistura amanhecer (0) e noite (1); uScroll aproxima a câmera da luz.
 */
export const FRAGMENT_SHADER = `
precision highp float;
uniform vec2 uRes;
uniform float uTime, uScroll, uNight, uFocus;
uniform vec2 uMouse;

float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }
float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(float x) {
  float i = floor(x), f = fract(x);
  return mix(hash(i), hash(i + 1.0), f * f * (3.0 - 2.0 * f));
}
float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x),
             mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x), f.y);
}
float ridge(float x) {
  return noise(x) * 0.55 + noise(x * 2.1 + 4.0) * 0.27 + noise(x * 4.7 + 9.0) * 0.12 + noise(x * 11.0) * 0.06;
}
float clouds(vec2 p) {
  return noise2(p) * 0.5 + noise2(p * 2.1 + 3.0) * 0.3 + noise2(p * 4.3 + 7.0) * 0.2;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  float horizon = 0.3 - uScroll * 0.05;
  vec2 light = vec2(uFocus * aspect + uMouse.x * 0.012, horizon + 0.1 + uScroll * 0.16);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y);

  // Céu
  float height = clamp((uv.y - horizon) / (1.0 - horizon), 0.0, 1.0);
  vec3 dawn = mix(vec3(0.93, 0.70, 0.44), vec3(0.42, 0.56, 0.73), smoothstep(0.0, 0.38, height));
  dawn = mix(dawn, vec3(0.09, 0.19, 0.34), smoothstep(0.2, 0.95, height));
  vec3 night = mix(vec3(0.24, 0.31, 0.44), vec3(0.07, 0.13, 0.25), smoothstep(0.0, 0.4, height));
  night = mix(night, vec3(0.02, 0.045, 0.1), smoothstep(0.3, 1.0, height));
  vec3 color = mix(dawn, night, uNight);

  // Estrelas
  vec2 cell = floor(p * 90.0);
  float star = step(0.985, hash2(cell)) * smoothstep(0.35, 0.0, length(fract(p * 90.0) - 0.5));
  color += star * (0.5 + 0.5 * sin(uTime * 1.5 + hash2(cell) * 40.0)) * mix(0.25 * smoothstep(0.6, 1.0, height), 0.9, uNight) * smoothstep(0.1, 0.4, height);

  // Nuvens finas
  float mist = clouds(vec2(p.x * 1.6 + uTime * 0.012, p.y * 7.0));
  color = mix(color, mix(vec3(0.98, 0.84, 0.68), vec3(0.3, 0.38, 0.52), uNight), smoothstep(0.52, 0.85, mist) * 0.38 * (1.0 - height * 0.7));

  // Luz: disco, halo e dois raios que lembram uma cruz
  vec2 d = p - light;
  float dist = length(d);
  vec3 gold = mix(vec3(1.0, 0.86, 0.58), vec3(1.0, 0.82, 0.5), uNight);
  float halo = 0.045 / (dist + 0.035) * (1.0 + uScroll * 0.6);
  float rays = exp(-abs(d.x) * 95.0) * exp(-abs(d.y) * 4.2) + exp(-abs(d.y - 0.1) * 110.0) * exp(-abs(d.x) * 9.0) * 0.8;
  color += gold * halo * 0.55 + gold * rays * 0.55;
  color = min(color, vec3(1.0));
  color = mix(color, vec3(1.0, 0.985, 0.93), smoothstep(0.034, 0.029, dist));

  // Montanhas, da mais distante à mais próxima
  for (int i = 0; i < 5; i++) {
    float layer = float(i);
    float depth = layer / 4.0;
    float x = p.x * (1.2 + layer * 0.35) + layer * 17.3 + uMouse.x * 0.03 * (layer + 1.0);
    float valley = mix(0.62, 1.0, smoothstep(0.0, 0.55, abs(p.x - light.x)));
    float top = horizon - 0.02 + ridge(x) * (0.27 - layer * 0.042) * valley - uScroll * depth * 0.05;
    float edge = smoothstep(top + 0.0025, top - 0.0025, p.y);
    vec3 far = mix(vec3(0.52, 0.62, 0.74), vec3(0.15, 0.23, 0.37), uNight);
    vec3 near = mix(vec3(0.10, 0.20, 0.31), vec3(0.03, 0.065, 0.13), uNight);
    vec3 tone = mix(far, near, depth);
    tone += (noise2(vec2(p.x * 14.0 + layer * 9.0, p.y * 34.0)) - 0.5) * 0.05;
    tone += gold * 0.16 / (1.0 + dist * dist * 60.0) * (1.0 - depth * 0.5);
    tone = mix(tone, mix(vec3(0.80, 0.70, 0.60), vec3(0.2, 0.27, 0.4), uNight), smoothstep(top, horizon - 0.02, p.y) * 0.28);
    color = mix(color, tone, edge);
  }

  // Chão em perspectiva
  float below = horizon - uv.y;
  if (below > 0.0) {
    float z = 0.12 / (below + 0.004);
    float along = z + uTime * 0.32 + uScroll * 5.0;
    float wheat = noise2(vec2((p.x - light.x) * z * 26.0, along * 11.0)) * 0.6 + noise2(vec2((p.x - light.x) * z * 90.0, along * 40.0)) * 0.4;
    vec3 field = mix(vec3(0.40, 0.31, 0.16), vec3(0.72, 0.55, 0.28), wheat);
    field = mix(field, vec3(0.16, 0.22, 0.2), 0.45 * noise2(vec2((p.x - light.x) * z * 3.0, along * 0.9)));
    field = mix(field, field * vec3(0.16, 0.22, 0.38), uNight);
    field = mix(field, gold * 0.75, 0.35 * smoothstep(0.09, 0.0, below));

    float bend = sin(z * 0.75) * 0.05 * smoothstep(0.0, 0.12, below) * smoothstep(0.34, 0.05, below);
    float center = light.x + bend;
    float halfWidth = below * 1.05 + 0.0025;
    float across = (p.x - center) / halfWidth;
    float soft = 0.004 / halfWidth;
    float road = smoothstep(1.0 + soft, 1.0 - soft, abs(across));
    vec3 asphalt = mix(vec3(0.17, 0.2, 0.26), vec3(0.05, 0.075, 0.125), uNight);
    asphalt += (hash2(floor(vec2(across * 160.0, along * 160.0))) - 0.5) * 0.025;
    asphalt += gold * 0.5 * exp(-abs(across) * 2.2) * smoothstep(0.26, 0.0, below);
    float dash = smoothstep(0.045 + soft, 0.045 - soft, abs(across)) * step(0.45, fract(along * 1.6));
    float side = smoothstep(0.03 + soft, 0.03 - soft, abs(abs(across) - 0.9));
    asphalt = mix(asphalt, vec3(1.0, 0.93, 0.78), max(dash, side * 0.75) * 0.92);
    color = mix(field, asphalt, road);
  }

  // Granulação leve, evita faixas nos degradês
  color += (hash2(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.018;
  gl_FragColor = vec4(color, 1.0);
}
`;
