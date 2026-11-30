// spec: specs/todomvc-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Todo management and filters', () => {
  test('Complete a todo', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');

    const todoInput = page.getByRole('textbox', { name: 'What needs to be done?' });
    const todoCheckbox = page.getByRole('checkbox', { name: 'Toggle Todo' });

    // 1. Add 'Buy milk' and press Enter.
    await todoInput.fill('Buy milk');
    await todoInput.press('Enter');
    await expect(page.getByTestId('todo-title')).toHaveText('Buy milk');
    await expect(todoCheckbox).not.toBeChecked();
    await expect(page.getByTestId('todo-count')).toHaveText('1 item left');

    // 2. Check the checkbox in the 'Buy milk' row.
    await todoCheckbox.check();
    await expect(todoCheckbox).toBeChecked();
    await expect(page.getByTestId('todo-count')).toHaveText('0 items left');
  });
});