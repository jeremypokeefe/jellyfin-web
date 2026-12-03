Before responding, read and apply the guidelines from these files:

- @.claude/skills/react-testing-library/SKILL.md
- @.claude/skills/react-testing-library/references/queries.md
- @.claude/skills/react-testing-library/references/user-events.md
- @.claude/skills/react-testing-library/references/async.md
- @.claude/skills/react-testing-library/references/api.md
- @.claude/skills/react-testing-library/references/debugging.md

Then apply the UtilityBI-specific conventions below.

---

## Cardinal Rule

**Never modify a component just to make a test pass.**

If a query doesn't work (e.g. `getByLabelText` fails), the fix is in the component's accessibility — not adding `data-testid` or `aria-label` as a shortcut. If the submit button is disabled, the fix is understanding why and testing accordingly — not removing the `disabled` condition.

The test must reflect how the real user interacts with the real component. If the user can't click a disabled button, the test shouldn't either.

---

## UtilityBI Conventions

**Test location:** `tests/<feature-name>/` — e.g. `tests/auth/`, `tests/invoices/`

**Shared infrastructure:**

- `tests/__shared__/render.tsx` — `renderWithProviders` (wraps with MemoryRouter, QueryClientProvider, AuthProvider, Toaster)
- `tests/__shared__/server.ts` — MSW server instance
- `tests/__shared__/setup.ts` — lifecycle hooks + localStorage cleanup
- `tests/__shared__/factories.ts` — test data factories

**API base URL in tests:** `http://localhost:3000/api` (Vite fallback)

**PasswordFormField:** uses `data-testid={`${name}-input`}` because `FormControl` wraps the input in a `<div>`, breaking the label association. Use `screen.getByTestId('password-input')` instead of `getByLabelText`.

**Form submission:** RHF disables the submit button until `formState.isValid` is true. Use `fireEvent.submit(screen.getByRole('form', { name: /form-label/i }))` as the accepted exception. All forms must have `aria-label`.

**Error toast format:**

```
Title: "An error occurred while performing the operation:"
Description: <error message>
```

Assert with: `await screen.findByText('An error occurred while performing the operation:')`

**Success toast:** comes directly from the mutation's `onSuccess` — assert the exact string.

---

$ARGUMENTS
