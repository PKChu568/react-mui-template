# React MUI Template

A starting point for React apps that need more than an empty project. You get a sidebar layout with light and dark themes, an example library with list, detail and form pages, permissions, optional login, and an example API that runs in the browser.

It uses React 19, TypeScript, MUI 7, Redux Toolkit with RTK Query, React Router 7, Formik and Yup, and Vite 7.

![The Overview page of the template](docs/screenshot.png)

To build your own app, see [Use this for a new project](#use-this-for-a-new-project). Coding agents should read [AGENTS.md](AGENTS.md). To help with the template itself, see [CONTRIBUTING.md](CONTRIBUTING.md).

## Start

You need Node 22.12 or later.

```sh
npm install
npm run dev
```

Open http://localhost:3010. You don't need an env file or a backend: an example API runs in the browser. Its data resets when you reload.

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server, with the example API unless you turn it off |
| `npm run build` | Type-check and build into `dist` |
| `npm run lint` | Check the code with ESLint |
| `npm test` | Run the tests once |

## Folder structure

```
react-mui-template/
├── eslint-rules/          Our own ESLint rule (no duplicate interfaces)
├── public/                Logos and other files served as they are
├── src/
│   ├── Authentication/    Optional login
│   ├── Common/            Components, interfaces and helpers used by several features
│   ├── Constants/         Routes, permissions, messages and settings
│   ├── Features/          Pages, arranged by user story
│   ├── Hooks/             Hooks used across the app
│   ├── Layouts/           Header, sidebar and page frame
│   ├── Mocks/             Example API for development and tests
│   ├── Routes/            Which page opens at which address
│   ├── Services/          API calls, one folder per resource
│   ├── Store/             State shared across the app
│   ├── Test/              Test setup and helpers
│   └── Theme/             Colours and MUI component styles
├── .env.example           Every setting, to copy to .env.local
├── vite.config.ts         Dev server, API proxy, aliases and tests
└── package.json
```

## How Features works

**The folders follow the user's story.** Each step the user takes into the app is one level deeper in `Features`. The example story is:

> I open **Library**, choose **Books**, open a **book**, then open one of its **chapters** and mark it as read.

| Step | Folder in `src/Features` | Address |
|---|---|---|
| 1. Open Library | `Library/` | `/library` |
| 2. See the books | `Library/Containers/Books/` | `/library/books` |
| 3. Open a book | `.../Books/Containers/ViewBook/` | `/library/books/1` |
| 4. Open a chapter | `.../ViewBook/Containers/ViewChapter/` | `/library/books/1/chapters/1` |

So if you know where something is in the app, you know where its code is.

Each step can have the same parts. Add only the ones it needs:

```
Books/
├── Books.tsx        The page. Shows things, and leaves the logic to its hook
├── index.ts           What other folders may import
├── Components/        Parts used only by this step, such as BookDrawer
├── Hooks/             State, API calls and event handlers, such as useBooks
└── Containers/        The next steps in the story, such as ViewBook
```

Form rules go in a `Validations/` folder beside the form that uses them.

**Where should a file go?**

- Used by one step: in that step's folder.
- Used by a step and the ones inside it: in the outer step. `ViewBook` reuses `BookDrawer` from `Books` this way.
- Used by unrelated features: in `Common`.

## How to use the other folders

### `Authentication/`

You rarely need to change this. To get the signed-in user's profile or sign out, call `useSession()`. It works whether login is on or off.

### `Common/`

- `Components/`: shared components such as `Table`, `Button`, `CommonDrawer`, `CommonDialog`, `TextField`, `SearchBar`, `StatusBadge` and `InfoCard`. Check here before building a new one.
- `Interfaces/`: shared types, such as `IPaginatedResponse`.
- `Utils/`: helpers, such as `getApiErrorMessage`.

Show a message from anywhere:

```ts
toast.success(BookCreateSuccess);
```

Show something only to users with a permission:

```tsx
<Permify permissions={PERMISSIONS.BOOKS_MANAGE}>...</Permify>
<Button permissions={PERMISSIONS.BOOKS_MANAGE}>Edit</Button>
```

### `Constants/`

| File | Holds |
|---|---|
| `MainRoutes.ts` | Parts of page addresses |
| `Permissions.ts` | Permission names. They must match the ones your API returns |
| `ServiceTagTypes.ts` | Cache tag names for `src/Services` |
| `ToastMessages.ts` | Toast texts |
| `ValidationMessages.ts` | Form error texts |
| `AppName.ts` | The default app name |
| `Env.ts` | Settings from environment variables. Use `ENV` instead of `import.meta.env` |

### `Hooks/`

Hooks that belong to no single feature. `useBreadcrumbNames` finds the record names shown in the breadcrumbs, so add a query there for each new detail page.

### `Layouts/`

- `BaseLayout/`: the frame around every page.
- `MainLayout/Containers/SideBar/Config/`: the sidebar links. `SidebarConfig.ts` is the main menu, and `SettingsSidebarConfig.ts` is the menu inside Settings.
- `MainLayout/Containers/SideBar/Components/UserBox/`: the user button at the bottom of the sidebar. Its menu opens the Account page (`Features/Settings/Containers/Account/`) and signs out when login is on.
- `MainLayout/Containers/Header/`: the sidebar toggle, breadcrumbs, command palette (Cmd+K or Ctrl+K) and notifications.

### `Mocks/`

Add a handler to `handlers.ts` and sample data to `data.ts` to build a page before its API is ready. The tests use them too. `npm run dev` uses them unless `VITE_USE_MOCKS=false`. Production builds don't use them.

### `Routes/`

`RouterConfig.tsx` lists every page. Pages inside the `/` route get the layout, and need login when it is on.

### `Services/`

One folder per API resource, with the calls in `XxxApi.ts` and the types in `Interfaces/`. Components use the hooks it creates:

```tsx
const { data, isLoading } = useGetBooksQuery({ page: 1 });
```

Requests use the browser's `fetch` through RTK Query, which also handles caching. The login token is added for you.

### `Store/`

For state that several pages share, such as the theme. Add a file to `slices/` and register it in `store.ts`. API data belongs in `Services`, and state used by one page belongs in its hook.

### `Test/`

Put each test beside the code it checks, named `Something.test.tsx`. `await renderApp('/library/books')` opens the whole app at that address.

### `Theme/`

- `Palette/Colors/BaseColors.ts`: all the colours, named by role, for light and dark mode. Start here.
- `Palette/createPaletteOptions.ts`: maps those colours to the MUI palette of each mode.
- `Components/Overrides/`: the default look of MUI components, one file each.

In components, use theme colours such as `text.secondary` instead of fixed ones, so dark mode works.

## Add a feature

For a new story such as "open Library, choose Authors, open an author":

1. **API:** add `Services/Authors/`, and its tag to `ServiceTagTypes.ts`.
2. **Pages:** add `Features/Library/Containers/Authors/`, with `Containers/ViewAuthor/` inside it. Copy `Books` as a starting point.
3. **Addresses:** add them to `MainRoutes.ts` and `RouterConfig.tsx`.
4. **Permissions:** add them to `Permissions.ts`.
5. **Links:** add it to `SidebarConfig.ts` and to the cards in `Library.tsx`.
6. **Breadcrumbs:** add the author's name to `useBreadcrumbNames.ts`.
7. **Example data and tests:** add handlers to `Mocks/`, and a test beside the page.

## Settings

The app runs without any settings. To change them, copy `.env.example`, which describes each one, to `.env.local`:

```sh
cp .env.example .env.local
```

Git ignores `.env.local`. Restart `npm run dev` after changing it. Everything starting with `VITE_` is visible in the browser, so never put secrets there.

`npm run build` loads `.env.local` too, so check it before building for deployment. On a build server, set the values as environment variables.

### Use a real API

Set these in `.env.local`, then run `npm run dev`:

```sh
VITE_USE_MOCKS=false
DEV_API_PROXY_TARGET=https://localhost:5001
```

The dev server forwards `/api` requests there and keeps `/api` in the address. For built apps, serve the API under `/api` on the same site, or set `VITE_BASE_URL` to its address.

### Turn on login

Login uses OpenID Connect and is **off by default**. Set these in `.env.local`, and in the build settings of each environment that needs login:

```sh
VITE_AUTH_ENABLED=true
VITE_AUTH_URL=https://identity.example.com
VITE_CLIENT_ID=my-app
```

Register these addresses with the identity server, and the same ones for every site you deploy to:

- After sign-in: `http://localhost:3010/signin`
- After sign-out: `http://localhost:3010`

With login on, permissions come from `GET /user-management/users/me`. With login off, every permission is granted. In both cases the API must check access itself, because code in the browser can't protect data.

## Use this for a new project

1. Copy the folder without `node_modules` and `dist`.
2. Change `name` in `package.json`, and the app name in `src/Constants/AppName.ts`.
3. Replace `logo.svg` and `logo-small.svg` in `public/`, and the colours in `BaseColors.ts`.
4. Build your first feature beside `Books`, then delete the example.

## License

[MIT](LICENSE)
