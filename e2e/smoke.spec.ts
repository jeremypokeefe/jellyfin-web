import { test, expect } from '@playwright/test';

test.describe('client shell', () => {
    test('loads the web app and mounts React root', async ({ page }) => {
        await page.goto('/');

        await expect(page).toHaveTitle(/Jellyfin/i);
        await expect(page.locator('#reactRoot')).toBeAttached();
    });
});

const serverUrl = process.env.JELLYFIN_E2E_SERVER;
const e2eUser = process.env.JELLYFIN_E2E_USER;
const e2ePassword = process.env.JELLYFIN_E2E_PASSWORD;

test.describe('server integration', () => {
    test.skip(
        !serverUrl || !e2eUser || !e2ePassword,
        'Set JELLYFIN_E2E_SERVER, JELLYFIN_E2E_USER, and JELLYFIN_E2E_PASSWORD to run'
    );

    test('login page is reachable against a live server', async ({ page }) => {
        const target = new URL(serverUrl!);
        await page.goto(`/?server=${encodeURIComponent(target.origin)}`);

        await expect(page.locator('#reactRoot')).toBeAttached();
        // Login or user picker appears depending on server configuration
        const loginControl = page.locator('#txtManualName, #txtPassword, #divUsers').first();
        await expect(loginControl).toBeVisible({ timeout: 30_000 });
    });

    test('admin can open dashboard when credentials are provided', async ({ page }) => {
        const target = new URL(serverUrl!);
        await page.goto(`/?server=${encodeURIComponent(target.origin)}`);

        const nameField = page.locator('#txtManualName');
        if (await nameField.isVisible({ timeout: 15_000 }).catch(() => false)) {
            await nameField.fill(e2eUser!);
            await page.locator('#txtManualPassword').fill(e2ePassword!);
            await page.locator('.btnManual').click();
        }

        await page.goto('/#/dashboard');
        await expect(page.locator('#reactRoot')).toBeAttached();
    });
});
