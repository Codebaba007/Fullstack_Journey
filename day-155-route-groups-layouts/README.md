# Day 155: Route Groups, Nested Layouts, and Loading UI

## Topics Covered
- Next.js Route Groups using parentheses
- Organizing routes without changing URL paths
- Nested layouts
- Root layout and route-specific layouts
- Layout persistence during navigation
- Loading UI using `loading.tsx`
- CSS Modules
- Responsive dashboard layout

## Features Implemented

- Created a Dashboard Route Group.
- Added a dedicated Dashboard Layout with a sidebar.
- Created a shared Tasks Layout.
- Added a loading spinner for task routes.
- Organized dashboard and task pages using nested layouts.

## Key Concepts

| Concept | Purpose |
|---|---|
| Route Groups | Organize routes without affecting URLs |
| Nested Layouts | Share UI across related pages |
| Root Layout | Provide the application's global structure |
| Layout Persistence | Preserve shared layout state during navigation |
| `loading.tsx` | Display loading UI during asynchronous rendering |

## Project Structure

```text
app/
├── (dashboard)/
│   ├── dashboard/
│   │   └── settings/
│   ├── layout.tsx
│   └── layout.module.css
├── components/
├── tasks/
│   ├── [id]/
│   ├── layout.tsx
│   ├── layout.module.css
│   ├── loading.tsx
│   └── loading.module.css
├── about/
├── layout.tsx
└── page.tsx
```

## Outcome

Built a more organized Next.js application using Route Groups, nested layouts, shared UI, and loading interfaces.