/** Desktop presentation contract for the Codex-style DeepSeek Harness shell. */

import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import type { Browser, Page } from 'playwright'
import { chromium } from 'playwright'
import { afterAll, beforeAll, describe, expect, it, onTestFailed } from 'vitest'
import {
  assertFixtureInventory, compareOrRefreshGolden, launchWebScaffold, watchConsole,
  webSnapshotMode, type WebScaffold,
} from './scaffold.ts'
import { connectFreshWorkspace, newEnglishPage, saveFailureShot } from './support.ts'

const SNAPSHOT_DIR = fileURLToPath(new URL('./snapshots/codex-shell-geometry', import.meta.url))
const GEOMETRY_EXPECTED = join(SNAPSHOT_DIR, 'geometry.expected.md')
const MODE = webSnapshotMode()
const VIEWPORT = { width: 1440, height: 900 }

interface ShellGeometry {
  viewportWidth: number
  viewportHeight: number
  sidebarWidth: number
  composerWidth: number
  composerBottom: number
  detailsWidth: number
  newChatBorderWidth: string
  workspaceTriggerOverlayContent: string
  workspaceTriggerMaskImage: string
}

function measureShell(page: Page): Promise<ShellGeometry> {
  return page.evaluate(() => {
    const frame = document.querySelector<HTMLElement>('[data-details-collapsed]')
    if (frame === null) throw new Error('collapsed-details shell frame is not mounted')
    const sidebar = frame.children.item(0)
    const details = frame.children.item(2)
    const composer = document.querySelector<HTMLElement>('[data-composer-card]')
    const newChat = document.querySelector<HTMLElement>('[data-codex-new-chat]')
    if (!(sidebar instanceof HTMLElement)) throw new Error('sidebar column is not mounted')
    if (!(details instanceof HTMLElement)) throw new Error('details column is not mounted')
    if (composer === null) throw new Error('composer card is not mounted')
    if (newChat === null) throw new Error('Codex-style New chat row is not mounted')
    const sidebarBox = sidebar.getBoundingClientRect()
    const detailsBox = details.getBoundingClientRect()
    const composerBox = composer.getBoundingClientRect()
    return {
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      sidebarWidth: sidebarBox.width,
      composerWidth: composerBox.width,
      composerBottom: window.innerHeight - composerBox.bottom,
      detailsWidth: detailsBox.width,
      newChatBorderWidth: getComputedStyle(newChat).borderTopWidth,
      workspaceTriggerOverlayContent: getComputedStyle(composer, '::after').content,
      workspaceTriggerMaskImage: getComputedStyle(composer, '::after').maskImage,
    }
  })
}

function renderGeometry(geometry: ShellGeometry): string {
  return [
    '# Codex-style desktop shell geometry',
    '',
    `- Viewport: ${String(geometry.viewportWidth)}x${String(geometry.viewportHeight)}px`,
    `- Sidebar width: ${String(geometry.sidebarWidth)}px`,
    `- Composer width: ${String(geometry.composerWidth)}px`,
    `- Composer bottom inset: ${String(geometry.composerBottom)}px`,
    `- Closed details width: ${String(geometry.detailsWidth)}px`,
    `- New chat border width: ${geometry.newChatBorderWidth}`,
    `- Workspace trigger overlay: ${geometry.workspaceTriggerOverlayContent}`,
    `- Workspace trigger mask: ${geometry.workspaceTriggerMaskImage}`,
  ].join('\n')
}

describe('web e2e: Codex-style desktop shell geometry', () => {
  let scaffold: WebScaffold
  let browser: Browser
  let page: Page
  let tripwire: ReturnType<typeof watchConsole>

  beforeAll(async () => {
    scaffold = await launchWebScaffold({})
    browser = await chromium.launch()
    page = await newEnglishPage(browser, VIEWPORT.height)
    await page.setViewportSize(VIEWPORT)
    tripwire = watchConsole(page)
    await page.goto(scaffold.baseUrl, { waitUntil: 'load' })
    await page.waitForSelector('[class*="frame"]', { timeout: 30_000 })
    // The Host cwd is the implicit default Workspace. A fresh install must be
    // immediately writable before the user manually selects another folder.
    await page.locator('textarea:enabled[placeholder="Describe what you want to build"]')
      .waitFor({ timeout: 15_000 })
    await connectFreshWorkspace(page, scaffold.workspaceCwd)
    await page.locator('[data-composer-card]').waitFor({ timeout: 15_000 })
  }, 120_000)

  afterAll(async () => {
    await browser?.close()
    await scaffold?.close()
  })

  it('uses the approved DeepSeek identity and desktop shell anchors', async () => {
    onTestFailed(() => saveFailureShot(page, 'web-e2e-codex-shell-geometry'))
    await page.getByText('What should we do in DeepSeek Harness?', { exact: true })
      .waitFor({ timeout: 15_000 })
    expect(await page.getByText(/Codex|OpenAI/).count()).toBe(0)
    await page.getByText('New chat', { exact: true }).waitFor({ timeout: 15_000 })
    await page.getByText('Projects', { exact: true }).waitFor({ timeout: 15_000 })
    await page.getByRole('button', { name: /Select model, current DeepSeek-V4-Flash/ })
      .waitFor({ timeout: 15_000 })
    const geometry = await measureShell(page)
    expect(geometry).toEqual({
      viewportWidth: 1440,
      viewportHeight: 900,
      sidebarWidth: 256,
      composerWidth: 820,
      composerBottom: 24,
      detailsWidth: 0,
      newChatBorderWidth: '0px',
      workspaceTriggerOverlayContent: 'none',
      workspaceTriggerMaskImage: 'none',
    })
    await compareOrRefreshGolden(GEOMETRY_EXPECTED, renderGeometry(geometry), MODE)
    expect(tripwire.pageErrors).toEqual([])
  })

  it('centers the rail controls and peeks the full sidebar on hover', async () => {
    await page.setViewportSize({ width: 844, height: 753 })
    const frame = page.locator('[data-sidebar-collapsed]')
    await frame.waitFor({ timeout: 15_000 })
    const sidebar = page.locator('[data-sidebar-column]')
    await page.waitForFunction(() => {
      const column = document.querySelector<HTMLElement>('[data-sidebar-column]')
      return column !== null && Math.abs(column.getBoundingClientRect().width - 56) <= 0.5
    })
    const alignment = await page.evaluate(() => {
      const column = document.querySelector<HTMLElement>('[data-sidebar-column]')
      const icon = document.querySelector<SVGElement>('[data-codex-new-chat] svg')
      if (column === null || icon === null) throw new Error('collapsed sidebar geometry is unavailable')
      const columnBox = column.getBoundingClientRect()
      const iconBox = icon.getBoundingClientRect()
      return Math.abs((columnBox.left + columnBox.width / 2) - (iconBox.left + iconBox.width / 2))
    })
    expect(alignment).toBeLessThanOrEqual(0.5)

    await sidebar.hover()
    await page.waitForFunction(() => {
      const column = document.querySelector<HTMLElement>('[data-sidebar-column]')
      return !document.querySelector('[data-sidebar-collapsed]')
        && column !== null && Math.abs(column.getBoundingClientRect().width - 256) <= 0.5
    })
    expect(Math.abs(((await sidebar.boundingBox())?.width ?? 0) - 256)).toBeLessThanOrEqual(0.5)
    await page.mouse.move(600, 100)
    await page.waitForFunction(() => {
      const column = document.querySelector<HTMLElement>('[data-sidebar-column]')
      return document.querySelector('[data-sidebar-collapsed]') !== null
        && column !== null && Math.abs(column.getBoundingClientRect().width - 56) <= 0.5
    })
    expect(Math.abs(((await sidebar.boundingBox())?.width ?? 0) - 56)).toBeLessThanOrEqual(0.5)
    expect(tripwire.pageErrors).toEqual([])
  })

  it('keeps the geometry fixture inventory explicit', async () => {
    await assertFixtureInventory(SNAPSHOT_DIR, ['geometry.expected.md'])
  })
})
