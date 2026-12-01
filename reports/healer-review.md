# Healer change review

Compared against: HEAD

## tests/todomvc/add-todo.spec.ts

**NEEDS HUMAN REVIEW**: expected values or matchers changed

```diff
-    await expect(page.getByTestId('todo-name')).toHaveText('Buy milk');
-    await expect(page.getByTestId('todo-count')).toHaveText('9 items left');
+    await expect(page.getByTestId('todo-title')).toHaveText('Buy milk');
+    await expect(page.getByTestId('todo-count')).toHaveText('1 item left');
```
