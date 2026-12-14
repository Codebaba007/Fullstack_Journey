# Day 153: Next.js App Router and Navigation

## Topics Covered
- Next.js App Router fundamentals
- File-system-based routing
- Creating pages with `page.tsx`
- Navigation using `next/link`
- Nested routes
- Shared layouts using `layout.tsx`
- Reusable Navbar component
- CSS Modules
- Responsive styling

## Routes Created

| Route | Description |
|---|---|
| `/` | Home page |
| `/about` | About page |
| `/tasks` | Learning tasks |

## Key Concepts

- Next.js automatically maps folders and page files to URL routes.
- `Link` enables client-side navigation.
- `layout.tsx` provides shared UI across routes.
- CSS Modules provide locally scoped component styling.
- Reusable components reduce duplication.

## Project Structure

```text
app/
├── about/
├── tasks/
├── layout.tsx
├── page.tsx
└── globals.css

components/
├── Navbar.tsx
└── Navbar.module.css
```

## Outcome

Built a multi-page Next.js application with reusable navigation, shared layouts, and responsive styling.