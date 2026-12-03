# Playwright Locators Practice Playground

One page to practice every recommended Playwright built-in locator:

- `page.getByRole()` — buttons, links, headings, textbox, checkbox, radio, combobox, slider, spinbutton, list, table, tab, dialog, alert, searchbox, article, progressbar
- `page.getByText()` — exact, partial and regex text, nested text
- `page.getByLabel()` — `<label for>`, wrapping labels, `aria-label`
- `page.getByPlaceholder()` — inputs + textarea by placeholder
- `page.getByAltText()` — images by alt text + image submit button
- `page.getByTitle()` — elements by title attribute / tooltip
- `page.getByTestId()` — `data-testid` elements, Todo list, Counter, plus a custom `data-pw` example

Plus a mini shop to combine locators, and 14 practice tasks on the page.

## Run tests
```bash
npm init playwright@latest   # or add @playwright/test to your project
BASE_URL=https://playwright-locators-practice.vercel.app npx playwright test examples/locators.spec.ts
# or locally: serve this folder, then BASE_URL=http://localhost:3000
```

## Codegen
```bash
npx playwright codegen https://playwright-locators-practice.vercel.app
```
