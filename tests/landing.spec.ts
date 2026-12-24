import { expect, test } from '@playwright/test'

test('Главная, направления и контакты', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 })
    await expect(page.locator('h1')).toHaveText('DASHA MARTIN')
    await page.evaluate(() => document.fonts.ready)
    expect(await page.locator('main').evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0)
  }
  await page.getByRole('link', { name: 'Обсудить проект' }).click()
  await expect(page.locator('main section').last()).toBeInViewport({ ratio: 0.999 })
  const email = 'mailto:79209277427@yandex.ru'
  await expect(page.getByRole('link', { name: 'Email' })).toHaveAttribute('href', email)
  await page.getByRole('link', { name: 'Написать мне' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  const dialog = page.getByRole('dialog')
  await dialog.getByLabel('О проекте').fill('Сцена & свет')
  const draft = new URL((await dialog.getByRole('link', { name: 'Email' }).getAttribute('href'))!)
  expect(draft.protocol + draft.pathname).toBe(email)
  expect(draft.searchParams.get('subject')).toBe('Проект')
  expect(draft.searchParams.get('body')).toContain('Сцена & свет')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await page.getByRole('link', { name: 'Главная' }).click()
  await expect(page.locator('main section').first()).toBeInViewport({ ratio: 0.999 })
  await page.mouse.move(600, 400)
  for (const name of ['CONCEPT DIRECTION', 'CREATIVE PRODUCING', 'SHOW PRODUCTION']) {
    await page.mouse.wheel(0, 120)
    const section = page.locator('section').filter({ hasText: name })
    await expect(section).toBeInViewport({ ratio: 0.999 })
    await section.getByRole('button').click()
    await dialog.locator('button[aria-pressed=false]').first().click()
    await expect(dialog.locator('button[aria-pressed=true]')).toHaveCount(1)
    const draftLink = new URL((await dialog.getByRole('link').getAttribute('href'))!)
    expect(draftLink.pathname).toBe('/Dasha_Martiin')
    expect(draftLink.searchParams.get('text')).toContain('Формат')
    await page.keyboard.press('Escape')
    await expect(dialog).toHaveCount(0)
  }
  await page.locator('header').getByRole('link', { name: 'Проекты' }).click()
  await expect(page.getByRole('link', { name: 'Red Thread' })).toBeVisible()
  await page.getByRole('link', { name: 'Контакты' }).click()
  await expect(page.getByRole('link', { name: /Email/ })).toHaveAttribute('href', email)
  await expect(page.getByRole('heading', { name: 'Контакты' })).toBeVisible()
})

test('Единая шапка и высота экрана', async ({ page }) => {
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [844, 390],
    [768, 1024],
    [1366, 768],
    [1920, 1295],
    [2560, 1080],
  ] as const) {
    await page.setViewportSize({ width, height })
    const measure = async (view: string) => {
      const header = page.locator('header[data-page="' + view + '"]')
      await expect(header).toBeVisible()
      const directors = header.getByAltText('O.N.I. directors')
      await expect(directors).toBeInViewport({ ratio: 1 })
      await directors.evaluate((img: HTMLImageElement) => img.decode())
      await page.evaluate(() => document.fonts.ready)
      return header.evaluate((el) => {
        const signature = el.querySelector('img[alt="Dasha Martin"]')!.getBoundingClientRect()
        const mark = el.querySelector('img[alt="O.N.I. directors"]')!.getBoundingClientRect()
        const fonts = Array.from(el.querySelectorAll('nav [data-letter]'), (letter) => {
          const s = getComputedStyle(letter)
          return [s.fontFamily, s.fontSize, s.fontWeight, s.lineHeight, s.letterSpacing].join('/')
        })
        return { signature: signature.toJSON(), mark: mark.toJSON(), fonts: [...new Set(fonts)] }
      })
    }
    await page.goto('/')
    const home = await measure('home')
    expect(home.mark.left).toBeGreaterThan(home.signature.right)
    expect(home.fonts).toHaveLength(1)
    expect(
      await page.locator('main section').evaluateAll((nodes) => nodes.map((el) => el.clientHeight)),
    ).toEqual(Array(5).fill(height))
    await page.locator('header').getByRole('link', { name: 'Проекты' }).click()
    expect(await measure('portfolio')).toEqual(home)
    const list = page.getByRole('region', { name: 'Список проектов' })
    expect(await list.evaluate((el) => el.scrollHeight - el.clientHeight)).toBeLessThanOrEqual(1)
    await page.locator('header').getByRole('link', { name: 'Обо мне' }).click()
    expect(await measure('about')).toEqual(home)
    const about = page.getByRole('dialog')
    await expect(about.getByRole('link', { name: 'Обсудить проект' })).toBeInViewport({ ratio: 1 })
    expect(await about.locator('article').evaluate((el) => el.scrollHeight - el.clientHeight)).toBe(
      0,
    )
    await about.getByRole('link', { name: 'Главная' }).click()
    await expect(page.locator('main section').first()).toBeInViewport({ ratio: 0.999 })
    await page.locator('header').getByRole('link', { name: 'Контакты' }).click()
    expect(await measure('contacts')).toEqual(home)
  }
})
