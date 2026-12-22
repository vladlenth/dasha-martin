import { createCanvasRenderer } from './createCanvasRenderer'
import { resizeCanvas, sampleBounds, type LensFrame } from './frame'
import { curvature } from './curvature'
import fragment from './refraction.frag?raw'

const vertex = `#version 300 es
out vec2 point;

void main() {
  vec2 corner = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  point = vec2(corner.x, -corner.y);
  gl_Position = vec4(corner, 0.0, 1.0);
}`

export function createRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', {
    antialias: false,
    depth: false,
    premultipliedAlpha: true,
  })
  if (!gl) return createCanvasRenderer(canvas)

  const program = gl.createProgram()
  if (!program) return null

  for (const [type, code] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)
    if (!shader) {
      gl.deleteProgram(program)
      return null
    }
    gl.shaderSource(shader, code)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return null
  }
  gl.useProgram(program)
  gl.uniform2f(gl.getUniformLocation(program, 'scaleBias'), curvature.stretch, curvature.squeeze)
  gl.uniform2f(
    gl.getUniformLocation(program, 'curvature'),
    curvature.horizontalBend,
    curvature.verticalBend,
  )
  gl.uniform2f(
    gl.getUniformLocation(program, 'shear'),
    curvature.horizontalShear,
    curvature.verticalShear,
  )
  const center = gl.getUniformLocation(program, 'center')
  const extent = gl.getUniformLocation(program, 'extent')
  const strength = gl.getUniformLocation(program, 'strength')
  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  let lastImage: HTMLImageElement | null = null

  return {
    render(frame: LensFrame) {
      const { source, diameter } = frame
      const pixels = resizeCanvas(canvas, diameter)
      gl.viewport(0, 0, pixels, pixels)
      if (source !== lastImage) {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source)
        lastImage = source instanceof HTMLImageElement ? source : null
      }

      // Match the exact crop of object-fit: cover, including the horizontal focal point.
      const { centerX, centerY, radius, naturalWidth, naturalHeight } = sampleBounds(frame)
      gl.uniform2f(center, centerX / naturalWidth, centerY / naturalHeight)
      gl.uniform2f(extent, radius / naturalWidth, radius / naturalHeight)
      gl.uniform1f(strength, frame.strength)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    dispose() {
      gl.deleteTexture(texture)
      gl.deleteProgram(program)
    },
  }
}
