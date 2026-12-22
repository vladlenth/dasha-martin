import { curvature } from './curvature'
import { resizeCanvas, sampleBounds, type LensFrame } from './frame'

// Match the shader's radial falloff and bilinear texture sampling without WebGL.
function refract(
  source: ImageData,
  output: ImageData,
  centerX: number,
  centerY: number,
  radius: number,
  strength: number,
) {
  const { stretch, squeeze, horizontalBend, verticalBend, horizontalShear, verticalShear } =
    curvature
  const size = output.width
  const stride = source.width * 4
  const input = source.data
  const result = output.data
  for (let row = 0; row < size; row++) {
    const y = (2 * row + 1) / size - 1
    const offsetX = y * (horizontalShear + horizontalBend * y)
    for (let column = 0; column < size; column++) {
      const x = (2 * column + 1) / size - 1
      const r2 = x * x + y * y
      // Pixels outside the feather are transparent for the lifetime of the buffer.
      if (r2 >= 0.96) continue
      const falloff = 1 - r2
      const weight = strength * falloff * falloff * falloff * falloff
      const u = centerX + radius * (x + weight * (stretch * x + offsetX))
      const v =
        centerY + radius * (y + weight * (squeeze * y + x * (verticalShear + verticalBend * x)))
      const left = Math.floor(u)
      const top = Math.floor(v)
      const dx = u - left
      const dy = v - top
      const sample = top * stride + left * 4
      const pixel = (row * size + column) * 4
      for (let channel = 0; channel < 3; channel++) {
        const a = sample + channel
        const b = a + stride
        const upper = input[a]! * (1 - dx) + input[a + 4]! * dx
        const lower = input[b]! * (1 - dx) + input[b + 4]! * dx
        result[pixel + channel] = upper * (1 - dy) + lower * dy
      }
      const fade = Math.max(0, (r2 - 0.4) / 0.56)
      result[pixel + 3] = 255 * (1 - fade * fade * (3 - 2 * fade))
    }
  }
}

export function createCanvasRenderer(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d')
  const crop = document.createElement('canvas')
  const reader = crop.getContext('2d', { willReadFrequently: true })
  if (!context || !reader) return null
  let output: ImageData | undefined

  return {
    render(frame: LensFrame) {
      const { source, strength, diameter } = frame
      const { centerX, centerY, radius } = sampleBounds(frame)
      const pixels = resizeCanvas(canvas, diameter)
      if (output?.width !== pixels) output = context.createImageData(pixels, pixels)

      // Sample the original without rescaling. One extra pixel on each side supports interpolation.
      const size = Math.ceil(2 * radius) + 4
      const left = Math.floor(centerX - radius) - 1
      const top = Math.floor(centerY - radius) - 1
      if (crop.width !== size) {
        crop.width = crop.height = size
      }
      reader.clearRect(0, 0, size, size)
      reader.drawImage(source, -left, -top)
      const input = reader.getImageData(0, 0, size, size)
      refract(input, output, centerX - left - 0.5, centerY - top - 0.5, radius, strength)
      context.putImageData(output, 0, 0)
    },
    dispose() {
      crop.width = crop.height = 0
      output = undefined
    },
  }
}
