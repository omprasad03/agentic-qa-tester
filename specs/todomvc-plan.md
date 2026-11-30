# TodoMVC Test Plan

## Application Overview

React TodoMVC demo at https://demo.playwright.dev/todomvc. The seed opens the empty All view. Todos are added through the 'What needs to be done?' textbox with Enter, completed with a checkbox, edited by double-clicking the title and committing with Enter, deleted with the row's × control, and filtered through All, Active, and Completed links.

## Test Scenarios

### 1. Todo management and filters

**Seed:** `tests/seed.spec.ts`

#### 1.1. Add a todo

**File:** `tests/todomvc/add-todo.spec.ts`

**Steps:**
  1. Fill the 'What needs to be done?' textbox with 'Buy milk' and press Enter.
    - expect: A todo row labeled 'Buy milk' appears in the list.
    - expect: The active item count displays 1 item left.
    - expect: The entry textbox is cleared.

#### 1.2. Complete a todo

**File:** `tests/todomvc/complete-todo.spec.ts`

**Steps:**
  1. Add 'Buy milk' and press Enter.
    - expect: The 'Buy milk' row appears as an active todo.
  2. Check the checkbox in the 'Buy milk' row.
    - expect: The row is marked completed.
    - expect: The active item count displays 0 items left.

#### 1.3. Edit a todo

**File:** `tests/todomvc/edit-todo.spec.ts`

**Steps:**
  1. Add 'Buy milk' and press Enter.
    - expect: The 'Buy milk' row appears in the list.
  2. Double-click the 'Buy milk' title, replace its text with 'Buy oat milk', and press Enter.
    - expect: The inline editor closes.
    - expect: A todo row labeled 'Buy oat milk' appears.
    - expect: The original 'Buy milk' label is no longer present.
    - expect: The item remains active and the count displays 1 item left.

#### 1.4. Delete a todo

**File:** `tests/todomvc/delete-todo.spec.ts`

**Steps:**
  1. Add 'Buy milk' and press Enter.
    - expect: The 'Buy milk' row appears in the list.
  2. Hover the 'Buy milk' row and activate its × delete control.
    - expect: The 'Buy milk' row is removed.
    - expect: The todo list is no longer visible when no items remain.
    - expect: No active items are counted.

#### 1.5. Filter active and completed todos

**File:** `tests/todomvc/filter-todos.spec.ts`

**Steps:**
  1. Add 'Buy milk' and 'Read a book' as separate todos.
    - expect: Both todo rows appear in the All view.
    - expect: The active item count displays 2 items left.
  2. Mark 'Buy milk' as completed.
    - expect: 'Buy milk' is completed and 'Read a book' remains active.
    - expect: The active item count displays 1 item left.
  3. Select the Active filter.
    - expect: Only 'Read a book' is visible.
    - expect: 'Buy milk' is not visible.
  4. Select the Completed filter.
    - expect: Only 'Buy milk' is visible.
    - expect: 'Read a book' is not visible.
  5. Select the All filter.
    - expect: Both 'Buy milk' and 'Read a book' are visible with their completed and active states preserved.
