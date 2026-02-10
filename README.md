# CommunityTours

CommunityTours is a monorepo containing an Angular frontend, a Node.js backend, and shared libraries.

## Folder Structure

```
apps/
├─ frontend/          ← Angular web application
│  ├─ src/           ← Angular source code
│  └─ public/        ← Public assets for frontend
└─ backend/           ← Node.js backend application
   └─ src/           ← Backend TypeScript source code
libs/                 ← Shared libraries for frontend & backend
├─ types/            ← Shared TypeScript types/interfaces
├─ utils/            ← Utility functions (helpers, formatters)
└─ constants/        ← Shared constants/enums
```

## Getting Started

### Install Dependencies

From the root folder:

```bash
npm install
```

### Development Servers

**Frontend (Angular):**

```bash
npm run frontend
```

- Runs on `http://localhost:4200`
- Hot reloads on file changes

**Backend (Node.js/Express):**

```bash
npm run backend
```

- Runs on `http://localhost:3000`
- Uses nodemon for automatic restart on changes

**Run both concurrently:**

```bash
npm start
```

## Building

**Frontend:**

```bash
npm run build
```

Outputs to `apps/frontend/dist/`

**Backend:**

```bash
cd apps/backend
npm run build
```

Outputs to `apps/backend/dist/`

## Testing

**Frontend unit tests** ([Vitest](https://vitest.dev/)):

```bash
npm test
```

**Backend tests** (if implemented):

```bash
cd apps/backend
npm test
```

**End-to-end tests:**

```bash
ng e2e
```

Note: Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Code Scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`):

```bash
ng generate --help
```

## Shared Libraries

The `libs/` folder contains shared code that can be imported into both frontend and backend:

- **types** – Shared TypeScript interfaces and types
- **utils** – Utility functions (formatting, validation, etc.)
- **constants** – Shared constants and enums

## Additional Resources

- [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli)
- [Node.js](https://nodejs.org/)
- [Express.js](https://expressjs.com/)
