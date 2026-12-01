// spec: specs/todomvc-plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Todo management and filters', () => {
  test('Filter active and completed todos', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    const todoInput = page.getByRole('textbox', { name: 'What needs to be done?' });
    const todoTitles = page.getByTestId('todo-title');
    const todoCount = page.getByTestId('todo-count');
    const buyMilkCheckbox = page.getByRole('listitem').filter({ hasText: 'Buy milk' }).getByLabel('Toggle Todo');
    const readBookCheckbox = page.getByRole('listitem').filter({ hasText: 'Read a book' }).getByLabel('Toggle Todo');

    // 1. Add 'Buy milk' and 'Read a book' as separate todos.
    await todoInput.fill('Buy milk');
    await todoInput.press('Enter');
    await todoInput.fill('Read a book');
    await todoInput.press('Enter');
    await expect(todoTitles).toHaveText(['Buy milk', 'Read a book']);
    await expect(todoCount).toHaveText('2 items left');

    // 2. Mark 'Buy milk' as completed.
    await buyMilkCheckbox.check();
    await expect(buyMilkCheckbox).toBeChecked();
    await expect(readBookCheckbox).not.toBeChecked();
    await expect(todoCount).toHaveText('1 item left');

    // 3. Select the Active filter.
    await page.getByRole('link', { name: 'Active' }).click();
    await expect(todoTitles).toHaveText(['Read a book']);
    await expect(readBookCheckbox).not.toBeChecked();

    // 4. Select the Completed filter.
    await page.getByRole('link', { name: 'Completed' }).click();
    await expect(todoTitles).toHaveText(['Buy milk']);
    await expect(buyMilkCheckbox).toBeChecked();

    // 5. Select the All filter.
    await page.getByRole('link', { name: 'All' }).click();
    await expect(todoTitles).toHaveText(['Buy milk', 'Read a book']);
    await expect(buyMilkCheckbox).toBeChecked();
    await expect(readBookCheckbox).not.toBeChecked();
  });
});
