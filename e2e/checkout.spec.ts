import { expect, test } from '@playwright/test';

// A page with a "payment service" in it: after a click on Pay, the page says "Paid" a moment later.
// `slow` is how often the service is slow: 0 is never, 1 is always.
const checkout = (slow: number) => `
  <p>Total: <span id="total">90</span></p>
  <button id="pay">Pay</button>
  <p id="status"></p>
  <script>
    document.querySelector('#pay').addEventListener('click', () => {
      const wait = Math.random() < ${slow} ? 3000 : 50;
      setTimeout(() => { document.querySelector('#status').textContent = 'Paid'; }, wait);
    });
  </script>`;

test('shows the total', async ({ page }) => {
  await page.setContent(checkout(0));
  await expect(page.locator('#total')).toHaveText('90');
});

// Flaky on purpose: the service is slow 6 times in 10, and the test waits one second for an answer that then takes
// three. With the two retries in playwright.config.ts, a run ends one of three ways: the test passes first time (4
// runs in 10), fails and then passes on a retry (about 4 in 10), or fails all three tries (about 2 in 10).
test('confirms the payment', async ({ page }) => {
  await page.setContent(checkout(0.6));
  await page.getByRole('button', { name: 'Pay' }).click();
  await expect(page.locator('#status')).toHaveText('Paid', { timeout: 1000 });
});
