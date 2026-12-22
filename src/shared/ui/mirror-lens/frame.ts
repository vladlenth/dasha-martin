export interface LensFrame {
  source: HTMLImageElement | HTMLVideoElement
  x: number
  y: number
  width: number
  height: number
  diameter: number
  focus: number
  strength: number
}

export function sampleBounds(frame: LensFrame) {
  const { source, x, y, diameter, focus, width, height } = frame
  const isVideo = source instanceof HTMLVideoElement
  const naturalWidth = isVideo ? source.videoWidth : source.naturalWidth
  const naturalHeight = isVideo ? source.videoHeight : source.naturalHeight
  const scale = Math.max(width / naturalWidth, height / naturalHeight)
  return {
    naturalWidth,
    naturalHeight,
    centerX: (x + ((naturalWidth * scale - width) * focus) / 100) / scale,
    centerY: (y + (naturalHeight * scale - height) / 2) / scale,
    radius: diameter / (2 * scale),
  }
}

export function resizeCanvas(canvas: HTMLCanvasElement, diameter: number) {
  const pixels = Math.round(diameter * window.devicePixelRatio)
  if (canvas.width !== pixels || canvas.height !== pixels) {
    canvas.width = canvas.height = pixels
    canvas.style.width = diameter + 'px'
  }
  return pixels
}
