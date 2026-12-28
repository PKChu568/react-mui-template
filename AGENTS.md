# AGENTS.md

Rules for coding agents that build an app with this template. [README.md](README.md) covers setup, folders and settings.

## Commands

```sh
npm install
npm run dev                          # http://localhost:3010, with the example API
npx vitest run src/App.test.tsx      # one test file
```

Before you finish, run all three and fix what they report:

```sh
npm run lint
npm test
npm run build                        # also type-checks
```

Check UI changes in the browser, in light and dark mode, at desktop and mobile widths.

## Where files go

- Folders in `src/Features` follow the user's steps. A step inside another goes in its `Containers/`: `Library/Containers/Books/Containers/ViewBook/`.
- A step has `Xxx.tsx` and `index.ts`, plus only what it needs: `Components/`, `Hooks/`, `Validations/`, `Containers/`.
- Keep the page about what it shows. Put state, API calls and handlers in its hook, as `Books/Hooks/useBooks.ts` does.
- Code used by one step stays in that step. Code used by a step and its inner steps goes in the outer one.
- Code used by unrelated features goes in `src/Common` (components, interfaces, utils) or `src/Hooks` (hooks, such as `useProfilePicture`).

## Add a feature, in this order

1. Types and calls in `src/Services/Xxx/` (`XxxApi.ts`, `Interfaces/`, `index.ts`).
2. A tag in `src/Constants/ServiceTagTypes.ts`.
3. Sample data in `src/Mocks/data.ts`, including `resetDb`, and handlers in `src/Mocks/handlers.ts`.
4. The page folder in `src/Features`.
5. The address in `src/Constants/MainRoutes.ts` and `src/Routes/RouterConfig.tsx`.
6. The permissions in `src/Constants/Permissions.ts`.
7. Links: `src/Layouts/MainLayout/Containers/SideBar/Config/SidebarConfig.ts` (or `SettingsSidebarConfig.ts`), and the cards in `src/Features/Library/Library.tsx` for a library section.
8. For a detail page, its record name in `src/Hooks/useBreadcrumbNames.ts`.
9. A test beside the page.

Copy `src/Features/Library/Containers/Books` for a list with create, edit and delete.

## API calls

- Make every API call with RTK Query: `api.injectEndpoints` in `src/Services`. See `src/Services/Books/BooksApi.ts`.
- Do not call `fetch` from components or add another HTTP client. `src/Services/Functions/BaseApi.ts` adds the base URL and login token.
- Give queries `providesTags` and mutations `invalidatesTags`, using `SERVICE_TAG_TYPES`, so screens refresh themselves.
- In event handlers, call `.unwrap()` inside `try`, and show a toast for the result. Toast texts go in `src/Constants/ToastMessages.ts`.

## State

- `src/Store/slices` is for UI state shared across the app, such as `themeSlice.ts` and `layoutSlice.ts`. Register a new slice in `src/Store/store.ts`.
- API data stays in RTK Query. State used by one page stays in its hook or component.
- Use `useAppDispatch` and `useAppSelector` from `@/Store/hooks`.

## Forms

- Use Formik with a Yup schema in a `Validations/` folder beside the form. Error texts go in `src/Constants/ValidationMessages.ts`.
- Create and edit forms use the shared `Drawer` from `@/Common/Components/Drawer`. Pass `isDirty`, so unsaved changes are not lost silently. See `BookDrawer.tsx`.
- A form that is a whole page is in `src/Features/Settings/Containers/Account/Account.tsx`.

## Permissions

- Add names to `src/Constants/Permissions.ts`. They must match what the API returns.
- Guard a restricted page with `<Permify permissions={...} redirect={true}>`, and list the permission on its sidebar entry.
- Guard actions with `<Permify>`, the `permissions` prop of `Button` from `@/Common/Components/Button`, or `usePermissions()`.
- Hiding things in the browser protects nothing. The API must check every request.

## Components and colours

- Look in `src/Common/Components` before making a component. It has `Table`, `Button`, `Drawer`, `CommonDialog`, `DeleteConfirmationDialog`, `TextField`, `SearchBar`, `StatusBadge`, `InfoCard`, `DetailRow`, `EmptyDetail`, `FileUploadBox` and more.
- Otherwise use MUI as it is.
- Use palette colours only, such as `text.secondary`, `divider` or `theme.palette.success.main`. Change colour values only in `src/Theme/Palette/Colors/BaseColors.ts`.
- Default component styles go in `src/Theme/Components/Overrides`.

## Settings

- Read settings through `ENV` from `@/Constants/Env`, not `import.meta.env`. The one exception is the mock switch in `src/main.tsx`.
- A new setting goes in `src/Constants/Env.ts`, `src/vite-env.d.ts` and `.env.example`.
- Never put a secret in a `VITE_` setting. It is visible in the browser.

## Imports

- Prefer `@/...` for code outside the current feature step. Relative imports are fine for nearby files, but never `../../../`.

## Accessibility

- Give every icon-only button an `aria-label`.
- Use buttons and links for anything clickable, so it works with the keyboard.
- Test by role and name where you can. It shows that controls are labelled.

## Tests

- Name a test `Xxx.test.tsx` and keep it beside the code.
- `await renderApp('/library/books')` from `@/Test/renderApp` opens the whole app at that address. See `Books.test.tsx`.
- Requests are answered by `src/Mocks`. A request with no handler fails the test. Override one with `server.use(...)` from `@/Mocks/server`.
- Cover the main path a user takes, rather than each component.

## Don't

- Add a state, UI, form or HTTP library without asking.
- Hardcode colours.
- Use `any`, or disable lint rules to get past an error.
- Write page addresses by hand. Build them from `MAIN_ROUTES`.
- Commit `.env.local` or other secrets.
