#version 300 es
precision highp float;

uniform sampler2D frame;
uniform vec2 center;
uniform vec2 extent;
uniform float strength;
uniform vec2 scaleBias;
uniform vec2 curvature;
uniform vec2 shear;

in vec2 point;
out vec4 color;

void main() {
  float r2 = dot(point, point);
  if (r2 >= 0.96) {
    color = vec4(0.0);
    return;
  }

  // The displacement and its derivatives vanish at the outside of the lens.
  float falloff = 1.0 - r2;
  float weight = strength * falloff * falloff * falloff * falloff;
  vec2 bend = scaleBias * point + point.yx * (shear + curvature * point.yx);

  vec2 uv = center + (point + weight * bend) * extent;
  vec3 original = texture(frame, uv).rgb;
  float fade = 1.0 - smoothstep(0.40, 0.96, r2);
  color = vec4(original * fade, fade);
}
