import { expect, it } from 'vitest';

it('adds up the prices', () => {
  expect([2, 3].reduce((sum, price) => sum + price, 0)).toBe(5);
});

// Flaky on purpose: each try fails 6 times in 10, whatever the code is. It stands in for a test that depends on
// timing, on test order or on a service that is sometimes slow.
it('applies the discount from the pricing service', () => {
  if (Math.random() < 0.6) throw new Error('the pricing service did not answer in time');
  expect(100 * 0.9).toBe(90);
});
