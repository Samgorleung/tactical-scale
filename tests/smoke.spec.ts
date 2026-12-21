import { test, expect } from '@playwright/test';

const AI_LAB_BUILD_TITLES = [
  'Commercial AI SaaS Engineering & Advisory',
  'ClearingPulse',
  'Tangem MCP Prototype',
  'Gatekeeper Enterprise',
  'Automated Matchday Concourse Safety & Dispatch Triage',
  'ForgeClarify',
  'SprintClarify',
  'GuardianAI',
  'EchoHire',
  'Dual-Market Corporate Compliance Analytics',
];

const INTERNAL_ROUTES = [
  {
    path: '/',
    prerenderPath: '/',
    expectedPrerenderText: 'I keep complex IT projects on track',
    expectedHeading: /I keep complex IT projects on track/i,
  },
  {
    path: '/privacy',
    prerenderPath: '/privacy/',
    expectedPrerenderText: 'Privacy Policy',
    expectedHeading: /^Privacy Policy$/,
  },
  {
    path: '/terms',
    prerenderPath: '/terms/',
    expectedPrerenderText: 'Terms of Use',
    expectedHeading: /^Terms of Use$/,
  },
];

const REQUIRED_STATIC_ASSETS = [
  '/favicon.svg',
  '/favicon-32x32.png',
  '/apple-touch-icon.png',
  '/og-image.png',
  '/robots.txt',
  '/sitemap.xml',
];

test.describe('Tactical Scale functional smoke tests', () => {
  test('1. Homepage (/), /privacy, and /terms load with HTTP 200 and non-empty prerendered content', async ({
    page,
    request,
  }) => {
    for (const route of INTERNAL_ROUTES) {
      const cleanRouteResponse = await request.get(route.path);
      expect(cleanRouteResponse.status(), `HTTP status for ${route.path}`).toBe(200);

      const prerenderResponse = await request.get(route.prerenderPath);
      expect(prerenderResponse.status(), `Prerendered HTTP status for ${route.prerenderPath}`).toBe(
        200
      );

      const html = await prerenderResponse.text();
      expect(html).not.toContain('<div id="root"></div>');
      expect(html).toContain(`data-prerender-route="${route.path}"`);
      expect(html).toContain(route.expectedPrerenderText);

      const navResponse = await page.goto(route.path, { waitUntil: 'domcontentloaded' });
      expect(navResponse, `Browser navigation response for ${route.path}`).not.toBeNull();
      expect(navResponse!.status(), `Browser HTTP status for ${route.path}`).toBe(200);

      await expect(page.getByRole('heading', { level: 1, name: route.expectedHeading })).toBeVisible();
      const mainText = (await page.locator('main').innerText()).trim();
      expect(mainText.length, `Rendered <main> length for ${route.path}`).toBeGreaterThan(200);
    }
  });

  test('2. Hash-routed tabs (#overview, #ai-lab, #enterprise) switch cleanly, #ai-lab renders 10 builds, and ForgeClarify View Blueprint modal opens', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/#overview', { waitUntil: 'domcontentloaded' });
    const nav = page.getByRole('navigation', { name: 'Primary sections' });
    await expect(nav.getByRole('link', { name: 'Overview' })).toHaveAttribute('aria-current', 'page');
    await expect(
      page.getByRole('heading', { level: 1, name: /I keep complex IT projects on track/i })
    ).toBeVisible();

    await nav.getByRole('link', { name: 'AI Lab' }).click();
    await expect(page).toHaveURL(/#ai-lab$/);
    await expect(nav.getByRole('link', { name: 'AI Lab' })).toHaveAttribute('aria-current', 'page');
    await expect(
      page.getByRole('heading', { level: 1, name: /AI Lab & Live Workflow Architecture/i })
    ).toBeVisible();
    await expect(page.getByText('Showing 10 of 10 AI builds')).toBeVisible();
    await expect(page.locator('main').getByRole('button', { name: 'View Blueprint' })).toHaveCount(10);

    for (const title of AI_LAB_BUILD_TITLES) {
      await expect(page.locator('main').getByRole('heading', { name: title, exact: true })).toBeVisible();
    }

    const forgeClarifyCard = page
      .locator('main div.rounded-lg')
      .filter({ has: page.getByRole('heading', { level: 4, name: 'ForgeClarify', exact: true }) });
    await expect(forgeClarifyCard).toHaveCount(1);

    await forgeClarifyCard.getByRole('button', { name: 'View Blueprint' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('heading', { name: 'ForgeClarify', exact: true })).toBeVisible();
    await expect(dialog).toContainText('Atlassian Forge Custom UI');
    await expect(dialog).toContainText('audit-requirement-spec');
    await expect(dialog).toContainText('create-jira-backlog-issue');
    await expect(dialog).toContainText(
      'gemini-helium -> gemini-4-hydrogen -> gemini-3.8-flash -> gemini-3.6-flash'
    );

    await dialog.getByRole('button', { name: 'Close architecture blueprint' }).click();
    await expect(dialog).toHaveCount(0);

    await nav.getByRole('link', { name: 'Enterprise' }).click();
    await expect(page).toHaveURL(/#enterprise$/);
    await expect(nav.getByRole('link', { name: 'Enterprise' })).toHaveAttribute('aria-current', 'page');
    await expect(
      page.getByRole('heading', { level: 1, name: /Enterprise Track Record & Governance/i })
    ).toBeVisible();

    await page.evaluate(() => {
      window.location.hash = '#overview';
    });
    await expect(nav.getByRole('link', { name: 'Overview' })).toHaveAttribute('aria-current', 'page');
    await expect(
      page.getByRole('heading', { level: 1, name: /I keep complex IT projects on track/i })
    ).toBeVisible();

    expect(pageErrors, 'Uncaught page errors during tab/modal interactions').toEqual([]);
  });

  test('3. Zero 404 responses on internal routes, scripts, stylesheets, favicons, og-image.png, robots.txt, and sitemap.xml', async ({
    page,
    request,
    baseURL,
  }) => {
    const localOrigin = new URL(baseURL!).origin;

    for (const assetPath of [...INTERNAL_ROUTES.map((r) => r.path), ...REQUIRED_STATIC_ASSETS]) {
      const response = await request.get(assetPath);
      expect(response.status(), `Direct static/route check for ${assetPath}`).toBe(200);
    }

    const robotsText = await (await request.get('/robots.txt')).text();
    expect(robotsText).toContain('sitemap.xml');

    const sitemapText = await (await request.get('/sitemap.xml')).text();
    expect(sitemapText).toContain('/privacy');
    expect(sitemapText).toContain('/terms');

    const failedInternalResponses: string[] = [];
    const seenScripts = new Set<string>();
    const seenStylesheets = new Set<string>();

    page.on('response', (response) => {
      const url = new URL(response.url());
      if (url.origin !== localOrigin) {
        return;
      }

      const status = response.status();
      if (status === 404 || status >= 400) {
        failedInternalResponses.push(`${status} ${url.pathname}`);
      }

      const resourceType = response.request().resourceType();
      if (status < 400 && resourceType === 'script') {
        seenScripts.add(url.pathname);
      }
      if (status < 400 && resourceType === 'stylesheet') {
        seenStylesheets.add(url.pathname);
      }
    });

    for (const routePath of ['/', '/#ai-lab', '/#enterprise', '/privacy', '/terms']) {
      await page.goto(routePath, { waitUntil: 'networkidle' });
    }

    expect(seenScripts.size, 'Loaded local JS scripts').toBeGreaterThan(0);
    expect(seenStylesheets.size, 'Loaded local CSS stylesheets').toBeGreaterThan(0);
    expect(failedInternalResponses, 'Failed internal HTTP responses').toEqual([]);
  });

  test('4. Zero uncaught page errors or browser console errors across navigation', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    const consoleErrors: string[] = [];

    page.on('pageerror', (err) => {
      pageErrors.push(err.message);
    });
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    await page.goto('/', { waitUntil: 'networkidle' });

    const nav = page.getByRole('navigation', { name: 'Primary sections' });
    await nav.getByRole('link', { name: 'AI Lab' }).click();
    await expect(page.getByText('Showing 10 of 10 AI builds')).toBeVisible();

    const forgeClarifyCard = page
      .locator('main div.rounded-lg')
      .filter({ has: page.getByRole('heading', { level: 4, name: 'ForgeClarify', exact: true }) });
    await forgeClarifyCard.getByRole('button', { name: 'View Blueprint' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.getByRole('button', { name: 'Close architecture blueprint' }).click();

    await nav.getByRole('link', { name: 'Enterprise' }).click();
    await expect(
      page.getByRole('heading', { level: 1, name: /Enterprise Track Record & Governance/i })
    ).toBeVisible();

    await page.goto('/#overview', { waitUntil: 'networkidle' });
    await page.goto('/privacy', { waitUntil: 'networkidle' });
    await page.goto('/terms', { waitUntil: 'networkidle' });

    expect(pageErrors, 'Uncaught page errors across navigation').toEqual([]);
    expect(consoleErrors, 'Browser console errors across navigation').toEqual([]);
  });
});
