// spec: specs/todomvc-plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Todo management and filters', () => {
  test('Delete a todo', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    const todoInput = page.getByRole('textbox', { name: 'What needs to be done?' });
    const todoTitle = page.getByTestId('todo-title');

    // 1. Add 'Buy milk' and press Enter.
    await todoInput.fill('Buy milk');
    await todoInput.press('Enter');
    await expect(todoTitle).toHaveText('Buy milk');

    // 2. Hover the 'Buy milk' row and activate its × delete control.
    await page.getByTestId('todo-item').hover();
    await page.getByRole('button', { name: 'Delete' }).click(); 
    await expect(todoTitle).toHaveCount(0);
    await expect(page.getByRole('list')).toHaveCount(0);
    await expect(page.getByTestId('todo-count')).toHaveCount(0);
  });
});
