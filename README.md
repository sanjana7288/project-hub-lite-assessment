# Project Atlas

A modern internal project management dashboard built with React, TypeScript, and Vite.

This project was created for the Project Hub Lite frontend assessment.

---

## Features

- Project list with responsive card layout
- Debounced search
- Status and tag filters
- URL-synced filter state
- Deep-linked selected project
- Loading, error, and empty states
- Keyboard shortcuts
- Copy-link sharing
- Accessible detail panel focus management
- Responsive split-panel layout
- React Testing Library coverage

---

## Tech Stack

- React 18
- TypeScript
- Vite
- React Router DOM
- Tailwind CSS
- Vitest
- React Testing Library

---

## Run Locally

```bash
npm install
npm run dev
```

Open:

```bash
http://localhost:5173
```

---

## Run Tests

```bash
npm test
```

---

## Assumptions

The project data is mocked locally and simulates async API behavior using delayed promises. URL state is treated as the source of truth for filters and selected project state.

---

## Debounce

Search input uses a 300ms debounce delay.

---

## Focus Management

When a project is selected, keyboard focus automatically moves to the project detail panel using `tabIndex={-1}` and `focus()`.

---

## Keyboard Shortcuts

- `/` → Focus search input
- `Escape` → Close selected project detail panel

---

## AI and Verification

### Tools

- ChatGPT
- VS Code IntelliSense

### Prompt Links

ChatGPT conversations were used for:
- architecture planning
- async handling strategy
- URL synchronization approach
- accessibility improvements
- testing strategy

(No public share links available.)

### Verify

The following items were manually verified:

1. URL query parameters persist correctly after refresh.
2. Keyboard shortcuts and focus management work without a mouse.
3. Debounced filtering and async loading states behave correctly.

### Course-correct

Initially, debounce tests were implemented entirely using fake timers, which caused unstable async behavior with `userEvent`. The approach was corrected by mocking the async service layer and simplifying RTL interaction timing.

---

## Optional Stretch

None.

---

## Bonus (Tailwind)

Tailwind CSS was used for custom layout, responsive styling, and UI polish while still integrating the provided design-system stub components where appropriate.

---