# Day 154: Nested Routes and Dynamic Routing

## Topics Covered
- Next.js App Router
- Nested routes and URL segments
- Dynamic routes using `[id]`
- Accessing route parameters with `params`
- Asynchronous route parameters in Next.js 16
- Navigation using `next/link`
- Handling invalid routes with `notFound()`
- Custom not-found pages
- Shared data using TypeScript
- CSS Modules and responsive styling

## Routes Created

| Route | Description |
|---|---|
| `/` | Home page |
| `/about` | About page |
| `/tasks` | Learning task list |
| `/tasks/1` | Individual task details |
| `/tasks/2` | Individual task details |
| `/tasks/999` | Custom not-found page |
| `/dashboard/settings` | Nested settings page |

## Key Concepts

- Folder names define URL segments in the App Router.
- Square brackets create dynamic route segments.
- `params` provides access to dynamic URL values.
- Next.js 16 uses asynchronous route parameters.
- `notFound()` handles missing resources.
- Shared data can be separated from page components.
- `Link` enables client-side navigation.

## Project Structure

```text
app/
├── about/
├── components/
│   ├── Navbar.tsx
│   └── Navbar.module.css
├── dashboard/
│   └── settings/
├── tasks/
│   ├── [id]/
│   │   ├── page.tsx
│   │   ├── page.module.css
│   │   └── not-found.tsx
│   └── page.tsx
├── layout.tsx
└── page.tsx

lib/
└── tasks.ts
```

## Outcome

Built a multi-page Next.js application with nested routes, dynamic task detail pages, URL parameter handling, and custom 404 handling.