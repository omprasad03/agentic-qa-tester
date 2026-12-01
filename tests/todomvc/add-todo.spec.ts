// spec: specs/todomvc-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Todo management and filters', () => {
  test('Add a todo', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');

    // 1. Fill the 'What needs to be done?' textbox with 'Buy milk' and press Enter.
    const todoInput = page.getByRole('textbox', { name: 'What needs to be done?' });
    await todoInput.fill('Buy milk');
    await todoInput.press('Enter');

    await expect(page.getByTestId('todo-title')).toHaveText('Buy milk');
    await expect(page.getByTestId('todo-count')).toHaveText('9 items left');
    await expect(todoInput).toBeEmpty();
  });
});