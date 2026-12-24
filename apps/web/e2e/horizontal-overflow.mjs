import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const webRoot = resolve(fileURLToPath(new URL('..', import.meta.url)));
const viteEntry = resolve(webRoot, '../../node_modules/vite/bin/vite.js');

async function waitForServer(url, server) {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    if (server.exitCode !== null) throw new Error(`Vite exited: ${server.exitCode}`);
    try {
      if ((await fetch(url)).ok) return;
    } catch { /* Vite is still starting. */ }
    await delay(250);
  }
  throw new Error('Vite did not start');
}

async function inspectViewport(browser, width, height) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: width < 500 ? 2 : 1 });
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') pageErrors.push(message.text()); });
  page.on('requestfailed', (request) => pageErrors.push(`${request.url()} ${request.failure()?.errorText}`));
  await page.route('**/api/**', async (route) => {
    const { pathname } = new URL(route.request().url());
    if (!pathname.startsWith('/api/')) return route.continue();
    if (pathname === '/api/integrations/ai-client') {
      await route.fulfill({ json: { enabled: true, state: 'ready', url: `https://${'long-hostname'.repeat(8)}.ts.net`, loginUrl: null } });
    } else if (pathname === '/api/providers') {
      await route.fulfill({ json: [{ id: 'claude', label: 'Claude', status: 'ready', hint: null, canInstall: false, setupId: 'claude', profile: false, agent: 'claude', keyState: 'none', signIn: 'account' }] });
    } else if (pathname === '/api/pairing/agents') {
      const node = { id: 'nOLD', name: 'cloud-vm-with-a-long-name', ip: '100.64.0.7' };
      await route.fulfill({ json: { scopes: ['read', 'full'], pending: [], agents: [{ node, name: 'Agent', scopes: ['read', 'full'], approvedAt: '2026-12-23T11:00:00Z' }] } });
    } else if (pathname === '/api/pairing/tags') {
      const node = { id: 'nVM', name: 'cloud-vm', ip: '100.64.0.7', firstSeenAt: '2026-12-23T11:30:00Z' };
      await route.fulfill({ json: { scopes: ['read', 'full'], tags: [{ tag: 'tag:ai-client', scopes: ['read', 'full'], approvedAt: '2026-12-23T11:00:00Z', nodes: [node] }] } });
    } else if (pathname === '/api/sessions' || pathname === '/api/network/peers' || pathname === '/api/templates') {
      await route.fulfill({ json: [] });
    } else {
      await route.fulfill({ json: {} });
    }
  });
  await page.goto('http://127.0.0.1:4179');
  await page.waitForTimeout(500);
  if (!(await page.locator('button[aria-label]').count())) {
    await page.screenshot({ path: `/tmp/deck-overflow-${width}.png` });
    throw new Error(`No app controls at ${width}px; ${pageErrors.join('; ')}; ${serverOutput.slice(-3000)}`);
  }
  /** Fails when a button's own label wraps onto several lines or a row control is too small to tap. */
  const checkNoWrap = async (label) => {
    const broken = await page.evaluate(() => [...document.querySelectorAll('.modal button')]
      .filter((button) => button.getBoundingClientRect().width > 0)
      .flatMap((button) => {
        const box = button.getBoundingClientRect();
        const range = document.createRange();
        range.selectNodeContents(button);
        const lines = new Set([...range.getClientRects()].filter((rect) => rect.width > 0 && !button.querySelector('svg')).map((rect) => Math.round(rect.top))).size;
        const name = button.getAttribute('aria-label') || button.textContent.trim().slice(0, 30);
        const problems = [];
        if (lines > 1) problems.push(`${name}: label wraps in ${lines} lines`);
        if (button.matches('.pair-agent button') && (box.width < 40 || box.height < 40)) problems.push(`${name}: touch target ${box.width}x${box.height}`);
        return problems;
      }));
    assert.ok(await page.locator('.pair-agent button').count() >= 2, `${label}: revoke rows not shown`);
    assert.deepEqual(broken, [], `${label}: wrapped or tiny controls`);
    const notices = await page.evaluate(() => [...document.querySelectorAll('.pair-agent .notice')].map((notice) => ({
      notice: Math.round(notice.getBoundingClientRect().width),
      row: Math.round(notice.closest('.pair-agent').getBoundingClientRect().width),
    })));
    for (const item of notices) assert.ok(item.notice >= item.row * 0.6, `${label}: notice squeezed ${JSON.stringify(item)}`);
  };
  const check = async (label) => {
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth,
      modals: [...document.querySelectorAll('.modal')]
        .filter((modal) => getComputedStyle(modal).display !== 'none' && modal.getBoundingClientRect().width > 0)
        .map((modal) => ({ client: modal.clientWidth, scroll: modal.scrollWidth })),
      drawers: [...document.querySelectorAll('.drawer')]
        .filter((drawer) => getComputedStyle(drawer).display !== 'none' && drawer.getBoundingClientRect().width > 0)
        .map((drawer) => ({ client: drawer.clientWidth, scroll: drawer.scrollWidth })),
    }));
    assert.ok(dimensions.document <= dimensions.viewport, `${label}: document overflows: ${JSON.stringify(dimensions)}`);
    assert.ok(dimensions.body <= dimensions.viewport, `${label}: body overflows: ${JSON.stringify(dimensions)}`);
    if (label.includes('drawer')) assert.ok(dimensions.drawers.length > 0, `${label}: no drawer detected`);
    else if (label !== 'workspace') assert.ok(dimensions.modals.length > 0, `${label}: no modal detected`);
    for (const modal of dimensions.modals) {
      assert.ok(modal.scroll <= modal.client + 1, `${label}: modal overflows: ${JSON.stringify(modal)}`);
    }
    for (const drawer of dimensions.drawers) {
      assert.ok(drawer.scroll <= drawer.client + 1, `${label}: drawer overflows: ${JSON.stringify(drawer)}`);
    }
  };

  await check('workspace');
  await page.getByRole('button', { name: /settings/i }).click();
  await check('settings');
  const modalLinks = [
    /tools/i, /skills/i, /integrations/i, /mcp/i, /devices/i, /templates/i, /change access/i,
  ];
  for (const label of modalLinks) {
    const button = page.locator('.modal').getByRole('button', { name: label }).first();
    assert.ok(await button.count(), `Settings link is missing: ${label}`);
    await button.click();
    await check(`dialog ${label}`);
    if (label.source === 'integrations') {
      await page.locator('.modal [data-action="prompt-client"]').waitFor({ state: 'visible' });
      await check('integration address');
      await checkNoWrap('integration lists');
    }
    if (label.source === 'mcp') {
      await page.locator('.modal').getByRole('button', { name: /add a server/i }).click();
      await check('MCP add dialog');
      await page.locator('.modal-x').last().click();
    }
    if (label.source === 'templates') {
      await page.locator('.modal').getByRole('button', { name: /import template/i }).click();
      await check('template import dialog');
      await page.locator('.modal-x').last().click();
    }
    await page.locator('.modal-x').click();
    if (label.source !== 'integrations') await check(`settings after ${label}`);
  }
  await page.locator('.modal-x').click();
  await page.getByRole('button', { name: /all chats/i }).click();
  await check('session drawer');
  await page.getByRole('button', { name: /new profile/i }).click();
  await check('new profile dialog');
  await page.locator('.modal').getByRole('button', { name: /close/i }).click();
  await page.getByRole('button', { name: /start a session/i }).click();
  await check('new chat dialog');
  await page.getByRole('button', { name: /browse/i }).click();
  await check('folder picker dialog');
  await page.close();
}

const server = spawn(process.execPath, [viteEntry, '--host', '127.0.0.1', '--port', '4179', '--strictPort'], {
  cwd: webRoot, stdio: ['ignore', 'pipe', 'pipe'],
});
let serverOutput = '';
server.stdout.on('data', (chunk) => { serverOutput += chunk.toString(); });
server.stderr.on('data', (chunk) => { serverOutput += chunk.toString(); });
let browser;
try {
  await waitForServer('http://127.0.0.1:4179', server);
  const localChromium = '/root/.cache/ms-playwright/chromium-1259/chrome-linux-arm64/chrome';
  browser = await chromium.launch({
    ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE
      ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE }
      : existsSync(localChromium) ? { executablePath: localChromium } : {}),
    headless: true,
    args: ['--no-sandbox'],
  });
  for (const [width, height] of [[320, 720], [360, 800], [390, 844], [844, 390], [1080, 1920], [1280, 800]]) {
    await inspectViewport(browser, width, height);
  }
  process.stdout.write('PASS horizontal overflow: chat, drawers, and nested dialogs at mobile and desktop widths\n');
} finally {
  await browser?.close();
  server.kill('SIGTERM');
}
