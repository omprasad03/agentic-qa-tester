# Healer change review

Compared against: HEAD

## tests/todomvc/add-todo.spec.ts

**SELECTOR REPAIR** (locators or waits changed, assertions identical)

```diff
-    await expect(page.getByTestId('todo-name')).toHaveText('Buy milk');
+    await expect(page.getByTestId('todo-title')).toHaveText('Buy milk');
```
