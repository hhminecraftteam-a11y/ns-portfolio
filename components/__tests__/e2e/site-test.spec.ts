import { test, expect } from '@playwright/test'

test('homepage loads and key elements are visible', async ({ page }) => {
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  // Hero section should be visible
  await expect(page.locator('#hero')).toBeVisible()
  // Projects section should have cards
  await expect(page.locator('#projects')).toBeVisible()
  // At least one project card
  await expect(page.locator('#projects .glass').first()).toBeVisible()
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