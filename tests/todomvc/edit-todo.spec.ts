// spec: specs/todomvc-plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Todo management and filters', () => {
  test('Edit a todo', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    const todoInput = page.getByRole('textbox', { name: 'What needs to be done?' });
    const todoTitle = page.getByTestId('todo-title');
    const todoCount = page.getByTestId('todo-count');

    // 1. Add 'Buy milk' and press Enter.
    await todoInput.fill('Buy milk');
    await todoInput.press('Enter');
    await expect(todoTitle).toHaveText('Buy milk');

    // 2. Double-click the 'Buy milk' title, replace its text with 'Buy oat milk', and press Enter.
    await todoTitle.dblclick();
    const editor = page.getByRole('textbox', { name: 'Edit' });
    await editor.fill('Buy oat milk');
    await editor.press('Enter');
    await expect(editor).toBeHidden();
    await expect(todoTitle).toHaveText('Buy oat milk');
    await expect(todoTitle).not.toHaveText('Buy milk');
    await expect(page.getByRole('checkbox', { name: 'Toggle Todo' })).not.toBeChecked();
    await expect(todoCount).toHaveText('1 item left');
  });
});
