import { expect, test } from '@playwright/test'

test('Главная, направления и контакты', async ({ page }) => {
  await page.goto('/')
  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 })
    await expect(page.locator('h1')).toHaveText('DASHA MARTIN')
    await page.evaluate(() => document.fonts.ready)
    expect(await page.locator('main').evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0)
  }
  await page.getByText('Обсудить проект', { exact: false }).click()
  await expect(page.locator('footer')).toBeInViewport()
  await expect(page.getByText('Email', { exact: true })).toBeVisible()
  await page.getByText('Написать мне').click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  for (const name of ['CONCEPT DIRECTION', 'CREATIVE PRODUCING', 'SHOW PRODUCTION']) {
    await expect(page.getByText(name)).toBeVisible()
    await expect(page.getByText('Смотреть портфолио')).toHaveAttribute('href', '/?portfolio')
    await page.getByRole('button', { name: 'Следующее направление' }).click()
  }
  await page.getByText('Смотреть портфолио').click()
  await expect(page.getByRole('heading', { name: 'Red Thread' })).toBeVisible()
  await page.getByRole('link', { name: 'Контакты' }).click()
  await expect(page.locator('footer')).toBeInViewport()
})
