# Day 156: Server Components vs. Client Components

## Overview

Learned how Server Components and Client Components work in the Next.js App Router, when to use each, and how to combine them effectively.

## Topics Covered

- Server Components and their benefits
- Client Components and browser interactivity
- The `"use client"` directive
- Client-side state management with `useState`
- Passing serializable props between Server and Client Components
- Component boundaries in Next.js
- Filtering data using JavaScript array methods

## Practical Implementation

Built an interactive task filtering interface.

### Features

- Displayed tasks using a Server Component.
- Created an interactive Client Component.
- Implemented four filters: All, Pending, In Progress, and Completed.
- Used React state to manage the selected filter.
- Displayed a dynamically updated task count.
- Added responsive styling using CSS Modules.

## Key Takeaways

- Server Components are the default in the Next.js App Router.
- Client Components are necessary for interactive functionality.
- The `"use client"` directive establishes a client boundary.
- Server Components can import and render Client Components.
- Keeping Client Components small helps reduce unnecessary client-side JavaScript.

## Technologies

- Next.js
- React
- TypeScript
- CSS Modules