const { test, expect } = require('@playwright/test');

test('connexion réussie avec les identifiants de démonstration', async ({ page }) => {
  await page.goto('/login.html');
  await page.locator('#username').fill('demo');
  await page.locator('#password').fill('demo123');
  await page.getByRole('button', { name: 'Connexion' }).click();

  await expect(page.locator('#message')).toHaveText('Connexion réussie');
});

test('connexion refusée avec un mot de passe incorrect', async ({ page }) => {
  await page.goto('/login.html');
  await page.locator('#username').fill('demo');
  await page.locator('#password').fill('123456');
  await page.getByRole('button', { name: 'Connexion' }).click();

  await expect(page.locator('#message')).toHaveText('Identifiant ou mot de passe incorrect');
});
