import { expect, test } from '@playwright/test'

test('Эффект отключён в режиме уменьшенного движения', async ({ page }) => {
  await page.goto('/#red-thread')
  await page.locator('[data-lens]').waitFor({ state: 'attached' })
  await page.mouse.move(400, 320)
  await expect(page.locator('[data-lens]')).toBeHidden()
})

for (const fallback of [false, true]) {
  test(
    'Линза следует за мышью без перехвата кликов и затухает · ' + (fallback ? 'Canvas' : 'WebGL'),
    async ({ page }) => {
      if (fallback) {
        await page.addInitScript(() => {
          const original = HTMLCanvasElement.prototype.getContext
          HTMLCanvasElement.prototype.getContext = function (
            this: HTMLCanvasElement,
            ...args: Parameters<typeof original>
          ) {
            return args[0] === 'webgl2' ? null : original.apply(this, args)
          } as typeof original
        })
      }
      await page.emulateMedia({ reducedMotion: 'no-preference' })
      await page.goto('/#red-thread')
      const lens = page.locator('[data-lens]')
      await lens.waitFor({ state: 'attached' })
      await page.evaluate(async () => {
        await document.querySelector<HTMLImageElement>('main img[data-current=true]')?.decode()
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
      })
      await page.mouse.move(360, 300, { steps: 5 })
      await expect(lens).toBeVisible()
      await expect(lens).toHaveCSS('pointer-events', 'none')
      await page.mouse.move(680, 420, { steps: 4 })
      await expect
        .poll(
          () =>
            lens.evaluate((el) => {
              const r = el.getBoundingClientRect()
              return [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2), r.width % 8]
            }),
          { intervals: [40, 60, 80] },
        )
        .toEqual([680, 420, 0])
      if (fallback) {
        const profile = await lens.evaluate((el: HTMLCanvasElement) => {
          const size = el.width
          const row = el.getContext('2d')!.getImageData(0, Math.floor(size / 2), size, 1)
          const alpha = (fraction: number) => row.data[Math.floor(size * fraction) * 4 + 3]!
          return [alpha(0), alpha(0.05), alpha(0.1), alpha(0.5)]
        })
        expect(profile[0]).toBe(0)
        expect(profile[1]).toBeGreaterThan(0)
        expect(profile[2]).toBeGreaterThan(profile[1]!)
        expect(profile[2]).toBeLessThan(255)
        expect(profile[3]).toBe(255)
      }
      await expect(lens).toBeHidden()
      await page.mouse.click(400, 300)
      await expect(page.getByRole('dialog', { name: 'Red Thread' })).toBeVisible()
    },
  )
}
