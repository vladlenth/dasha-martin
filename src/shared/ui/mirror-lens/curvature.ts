// Both renderers use the same local coordinates. Opposing curves stretch one
// axis and compress the other, so straight edges bow across the pointer.
export const curvature = {
  stretch: 0.88,
  squeeze: -0.68,
  horizontalBend: -2.2,
  verticalBend: 1.9,
  horizontalShear: 0.45,
  verticalShear: 0.58,
}
