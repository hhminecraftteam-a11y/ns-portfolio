import { test, expect } from '@playwright/test'

const MOBILE = { viewport: { width: 375, height: 812 } }
const SMALL = { viewport: { width: 320, height: 568 } }

test('homepage loads and key elements are visible', async ({ page }) => {
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  // Hero section should be visible
  await expect(page.locator('#hero')).toBeVisible()
  // Projects section should have cards
  await expect(page.locator('#projects')).toBeVisible()
  // At least one project card link
  await expect(page.locator('#projects a[href*="/projects/"]').first()).toBeVisible()
})

test('project page navigates correctly', async ({ page }) => {
  await page.goto('/projects/strategic-review')
  await page.waitForLoadState('networkidle')
  // Check the page has content
  await expect(page.locator('h1')).toBeVisible()
  // Page title should contain project name
  await expect(page.locator('h1')).toContainText('Strategic Review')
})

test('footer contains navigation links', async ({ page }) => {
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  // Footer should be visible
  await expect(page.locator('footer')).toBeVisible()
  // Navigation links exist in footer
  await expect(page.locator('nav')).toBeVisible()
  // Footer has at least one link - check locator count
  const linkCount = await page.locator('footer a').count()
  expect(linkCount).toBeGreaterThan(0)
})

  test('process nav link scrolls to the process section', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')

    // The section must carry the id that the nav links point to
    const section = page.locator('#process')
    await expect(section).toHaveCount(1)
    await expect(section.getByRole('heading', { name: 'process.title' }).or(section.locator('h2'))).toBeVisible()

    // Clicking the nav link jumps to the section
    await page.locator('a[href="#process"]').first().click()
    await page.waitForTimeout(500)
    const pos = await section.evaluate((el) => Math.abs(el.getBoundingClientRect().top))
    expect(pos).toBeLessThanOrEqual(100)
  })

  for (const device of [MOBILE, SMALL]) {
  test(`no horizontal overflow on ${device.viewport.width}px viewport`, async ({ browser }) => {
    const context = await browser.newContext({ viewport: device.viewport })
    const page = await context.newPage()
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBeLessThanOrEqual(1)
    await context.close()
  })

  test(`hero CTA visible on ${device.viewport.width}px viewport`, async ({ browser }) => {
    const context = await browser.newContext({ viewport: device.viewport })
    const page = await context.newPage()
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    await expect(page.locator('#hero')).toBeVisible()
    const cta = page.locator('#hero a[href="https://t.me/nazarka_ceo"]').first()
    await expect(cta).toBeVisible()
    await context.close()
  })

  test(`mobile menu is a full-screen overlay on ${device.viewport.width}px viewport`, async ({ browser }) => {
    const context = await browser.newContext({ viewport: device.viewport })
    const page = await context.newPage()
    await page.goto('/')
    await page.waitForLoadState('networkidle')

    const openButton = page.locator('button[aria-label*="menu"], button[aria-label*="Menu"]').last()
    await openButton.click()
    await expect(page.getByRole('dialog')).toBeVisible()

    const dialog = page.getByRole('dialog')
    await expect(dialog).toHaveCSS('position', 'fixed')
    await expect(dialog).toHaveCSS('z-index', '9999')

    // Overlay covers the full viewport
    const box = await dialog.boundingBox()
    expect(box).not.toBeNull()
    expect(box!.width).toBeGreaterThanOrEqual(device.viewport.width - 1)
    expect(box!.height).toBeGreaterThanOrEqual(device.viewport.height - 1)

    // Body scroll is locked
    const bodyOverflow = await page.evaluate(() => document.body.style.overflow)
    expect(bodyOverflow).toBe('hidden')

    await context.close()
  })
}
