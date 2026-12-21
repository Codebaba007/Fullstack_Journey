# Day 157: Server-Side Data Fetching

## Overview

Learned how to fetch external API data directly inside Next.js Server Components using the native Fetch API.

## Topics Covered

- Asynchronous Server Components
- Server-side data fetching with `fetch()`
- Handling HTTP response status with `response.ok`
- Parsing JSON responses
- TypeScript interfaces for API responses
- Next.js fetch caching with `cache: "no-store"`
- Route-level loading UI using `loading.tsx`
- Separating API logic into a reusable data layer

## Practical Implementation

Built a Community Posts page using the JSONPlaceholder API.

### API Used

https://jsonplaceholder.typicode.com/posts

### Features

- Retrieved posts from an external API.
- Created a typed Post interface.
- Separated API logic into `lib/posts.ts`.
- Rendered the first 12 posts in a responsive card layout.
- Displayed post IDs, titles, descriptions, and user IDs.
- Added a loading skeleton using `loading.tsx`.
- Implemented vibrant styling with CSS Modules.

## Key Takeaways

- Server Components can fetch data directly.
- Async components can use `await`.
- The Fetch API retrieves external data.
- `response.json()` parses JSON responses.
- `cache: "no-store"` requests fresh data.
- `loading.tsx` provides a loading interface while a route is loading.

## Technologies

- Next.js
- React
- TypeScript
- CSS Modules
- JSONPlaceholder API