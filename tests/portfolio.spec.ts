import { expect, test } from '@playwright/test'
import { projects } from '../src/entities/project'

test('Колесо переключает целые кадры, инерция остаётся в пределах одной работы', async ({
  page,
}) => {
  const requests: string[] = []
  page.on('request', (request) => {
    if (request.resourceType() === 'media') requests.push(request.url())
  })
  await page.goto('/#red-thread')
  const title = page.locator('main h2')
  await expect(title).toHaveText(projects[0].title)
  await page.mouse.wheel(0, 120)
  await expect(title).toHaveText(projects[1]!.title)
  await page.mouse.wheel(0, -120)
  await expect(title).toHaveText(projects[0].title)
  await page.keyboard.press('ArrowUp')
  await expect(title).toHaveText(projects.at(-1)!.title)
  await page.evaluate(() => {
    for (const deltaY of [56, 40, 26, 12, 6])
      window.dispatchEvent(new WheelEvent('wheel', { deltaY }))
  })
  await expect(title).toHaveText(projects[0].title)
  await expect(page.locator('iframe, video')).toHaveCount(0)
  expect(requests).toEqual([])
})

test('Проекты открываются списком и сохраняют категорию при просмотре', async ({ page }) => {
  await page.goto('/?portfolio')
  await expect(page.getByRole('button', { name: 'Слайдер' })).toHaveCount(0)
  const shows = page.getByRole('button', { name: 'Шоу и события' })
  await shows.click()
  const list = page.getByRole('region', { name: 'Список проектов' })
  await expect(list.getByRole('link')).toHaveCount(3)
  await list.getByRole('link', { name: 'After Dark' }).click()
  await expect(page.getByRole('dialog', { name: 'After Dark' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(shows).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'Все проекты' }).click()
  await expect(list.getByRole('link')).toHaveCount(5)
  await list.getByRole('link', { name: 'Blue Frequency' }).click()
  await expect(page.getByRole('dialog', { name: 'Blue Frequency' })).toBeVisible()
  await page.keyboard.press('Escape')
  await page.getByRole('link', { name: 'Dasha Martin, в начало' }).click()
  await expect(page.locator('h1')).toHaveText('DASHA MARTIN')
})

test('Об авторе, контакты, бриф и прямой адрес проекта', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-write', 'clipboard-read'])
  await page.goto('/?project=forma')
  await expect(page.getByRole('dialog', { name: 'Forma Noir' })).toBeVisible()
  await page.keyboard.press('Escape')
  await page.getByRole('link', { name: 'Обо мне' }).click()
  await expect(page.getByText('ДАША МАРТИН', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Опыт' }).click()
  await expect(page.getByText(/O.N.I. directors/)).toBeVisible()
  await page.getByRole('button', { name: 'Награды' }).click()
  await page.getByRole('button', { name: '2017' }).click()
  await expect(page.getByText('WHITE WEDDING 2017')).toBeVisible()
  await page.getByRole('button', { name: 'Образование' }).click()
  await page.getByRole('button', { name: 'Дополнительное' }).click()
  await expect(page.getByText(/Bodnarchuk School/)).toBeVisible()
  await page.getByRole('link', { name: 'Обсудить проект' }).click()
  const dialog = page.getByRole('dialog')
  const telegram = dialog.getByRole('link', { name: 'Написать в Telegram' })
  await expect(telegram).toHaveAttribute('href', 'https://t.me/Dasha_Martiin')
  await dialog.getByLabel('Как к вам обращаться?').fill('Нина')
  await dialog.getByLabel('О проекте').fill('Фильм о танце')
  const draft = new URL((await telegram.getAttribute('href'))!)
  expect(draft.searchParams.get('text')).toContain('Меня зовут Нина.\n\nФильм о танце')
  await dialog.getByRole('button', { name: 'Скопировать бриф' }).click()
  await expect(dialog.getByRole('status')).toContainText('скопирован')
  await dialog.getByRole('button', { name: 'Закрыть' }).click()
  await expect(page.getByRole('link', { name: 'Forma Noir' })).toBeVisible()
})

test('На телефоне можно листать свайпом и открыть фильтры', async ({ browser }) => {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  })
  await page.goto('/#red-thread')
  await page.locator('main h2').waitFor()
  const touch = await page.context().newCDPSession(page)
  for (const [type, y] of [
    ['touchStart', 540],
    ['touchMove', 360],
    ['touchMove', 180],
    ['touchEnd', 0],
  ] as const) {
    await touch.send('Input.dispatchTouchEvent', { type, touchPoints: y ? [{ x: 168, y }] : [] })
  }
  await expect(page.locator('main h2')).toHaveText('Forma Noir')
  await expect(page.locator('dialog')).toHaveCount(0)
  await expect(page.locator('[data-lens]')).toBeHidden()
  await page.getByLabel('Категория проектов').selectOption('film')
  await expect(page.locator('main h2')).toHaveText('Forma Noir')
  await page.keyboard.press('ArrowDown')
  await expect(page.locator('main h2')).toHaveText('Golden Hour')
  await page.close()
})

test('Названия и навигация помещаются на узких и широких экранах', async ({ page }) => {
  await page.goto('/#red-thread')
  await page.locator('main h2').waitFor()
  await page.evaluate(() => document.fonts.ready)
  for (const [width, height] of [
    [320, 568],
    [375, 667],
    [390, 844],
    [480, 320],
    [667, 375],
    [768, 1024],
    [844, 390],
    [900, 650],
    [1280, 720],
    [1440, 900],
    [1920, 1080],
    [2560, 1080],
    [3840, 2160],
  ] as const) {
    await page.setViewportSize({ width, height })
    for (const project of projects) {
      await expect(page.locator('main h2')).toHaveText(project.title)
      const problems = await page.evaluate(() => {
        const title = document.querySelector('main h2')!
        const text = document.createRange()
        text.selectNodeContents(title)
        const box = text.getBoundingClientRect()
        const controls = [
          ...document.querySelectorAll(
            'footer button,footer select, header a, header button, main > nav button',
          ),
        ]
          .map((el) => el.getBoundingClientRect())
          .filter((r) => r.width > 0)
        const overlapping = controls.some((b, i) =>
          controls
            .slice(i + 1)
            .some((a) => a.x < b.right && a.right > b.x && a.y < b.bottom && a.bottom > b.y),
        )
        return {
          overflow:
            box.x < 0 ||
            box.right > innerWidth ||
            controls.some(
              (r) => r.x < 0 || r.right > innerWidth || r.y < 0 || r.bottom > innerHeight,
            ),
          overlapping,
        }
      })
      expect(problems, project.title + ' ' + width).toEqual({ overflow: false, overlapping: false })
      await page.keyboard.press('ArrowRight')
    }
  }
})

test('Кадры совмещены, титры и подписи одновременно расходятся по сторонам', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/#golden-hour')
  await expect(page.locator('main h2')).toHaveText('Golden Hour')
  const samples = await page.locator('[data-stage]').evaluate(async (stage) => {
    await document.fonts.ready
    window.dispatchEvent(new WheelEvent('wheel', { deltaY: 120 }))
    await new Promise<void>((done) =>
      requestAnimationFrame(() => requestAnimationFrame(() => done())),
    )
    const animations = stage.getAnimations({ subtree: true })
    animations.forEach((animation) => animation.pause())

    function sample(selector: string) {
      const scene = stage.querySelector(selector)!
      const image = scene.querySelector('img')!.getBoundingClientRect()
      const offsets = Array.from(
        scene.querySelectorAll('[data-side]'),
        (el) => el.getBoundingClientRect().x,
      )
      return {
        aligned:
          image.x === 0 &&
          image.y === 0 &&
          image.width === innerWidth &&
          image.height === innerHeight,
        opacity: Number(getComputedStyle(scene.querySelector('[data-media]')!).opacity),
        offsets,
      }
    }

    return [0, 240, 560, 1080].map((time) => {
      animations.forEach((animation) => {
        animation.currentTime = time
      })
      return { outgoing: sample('[data-outgoing=true]'), incoming: sample('[data-entering=true]') }
    })
  })

  for (const { outgoing, incoming } of samples) {
    expect(outgoing.aligned && incoming.aligned).toBe(true)
    expect(outgoing.opacity).toBe(1)
  }
  expect(samples[0]!.incoming.opacity).toBe(0)
  expect(samples[1]!.incoming.opacity).toBeGreaterThan(0)
  expect(samples[2]!.incoming.opacity).toBeLessThan(1)
  expect(samples[3]!.incoming.opacity).toBe(1)
  for (const [index, direction] of [-1, 1, -1, 1].entries()) {
    const exiting = samples[1]!.outgoing.offsets[index]! - samples[0]!.outgoing.offsets[index]!
    const entering = samples[2]!.incoming.offsets[index]! - samples[3]!.incoming.offsets[index]!
    expect(exiting * direction).toBeGreaterThan(10)
    expect(entering * direction).toBeGreaterThan(10)
  }
})

test('Категория из двух фильмов листается по кругу', async ({ page }) => {
  await page.goto('/#red-thread')
  await page.getByRole('button', { name: 'Фильмы' }).click()
  await expect(page.locator('main h2')).toHaveText('Forma Noir')
  for (const title of ['Golden Hour', 'Forma Noir']) {
    await page.keyboard.press('ArrowDown')
    await expect(page.locator('main h2')).toHaveText(title)
    await expect(page.locator('main h2')).toBeInViewport()
  }
  await page.getByRole('button', { name: 'Все проекты' }).click()
  await expect(page.locator('main h2')).toBeInViewport()
})

test('При быстрых переключениях последняя выбранная работа остаётся на экране', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/#red-thread')
  await expect(page.locator('main h2')).toHaveText('Red Thread')
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('ArrowDown')
  await expect(page.locator('main h2')).toHaveText('Blue Frequency')
  await expect(page.locator('[data-outgoing=true]')).toHaveCount(0)
  await expect(page.locator('main h2')).toBeInViewport()
  const contact = page.getByRole('link', { name: 'Контакты' })
  await contact.hover()
  await expect
    .poll(() =>
      contact
        .locator('[data-letter]')
        .evaluateAll((letters) =>
          letters
            .slice(0, 2)
            .map((letter) => Math.sign(new DOMMatrix(getComputedStyle(letter).transform).m42)),
        ),
    )
    .toEqual([-1, 1])
  await page.getByRole('link', { name: 'Контакты' }).click()
  await expect(page.getByRole('heading', { name: 'Контакты' })).toBeVisible()
  await page.getByRole('link', { name: 'Написать мне' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('Новый год наступает по Москве, год запуска сохраняется', async ({ page }) => {
  await page.clock.install({ time: new Date('2027-12-31T20:59:30Z') })
  await page.goto('/#red-thread')
  await expect(page.locator('footer time')).toHaveCount(0)
  await expect(page.locator('footer')).toContainText('© 2027')
  await page.clock.fastForward(31000)
  await expect(page.locator('footer time')).toHaveCount(0)
  await expect(page.locator('footer')).toContainText('© 2027–2028')
})
