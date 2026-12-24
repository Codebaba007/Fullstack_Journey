# Day 159: Dynamic API Routes

## Overview

Learned how to combine dynamic routing with server-side API data fetching in the Next.js App Router.

## Topics Covered

- Dynamic route segments using `[id]`
- Asynchronous route parameters in Next.js 16
- Fetching individual records from an external API
- Reusable API functions
- Dynamic navigation using Next.js Link
- Handling missing records with `notFound()`
- Custom not-found pages
- Route-specific loading interfaces
- Server Component data fetching

## Practical Implementation

Extended the Community Posts application with individual post detail pages using JSONPlaceholder.

### API Used

https://jsonplaceholder.typicode.com/posts

### Features

- Created a reusable `getPost()` function.
- Retrieved individual posts using their IDs.
- Built dynamic post detail pages.
- Made post cards clickable.
- Added navigation back to the Posts collection.
- Created a custom 404 page for missing posts.
- Added a loading skeleton for individual post pages.
- Implemented responsive styling with vibrant colors.

## Routes

| Route | Purpose |
|---|---|
| `/posts` | Displays the post collection |
| `/posts/1` | Displays post 1 |
| `/posts/5` | Displays post 5 |
| `/posts/999` | Displays the custom not-found page |

## Key Takeaways

- Dynamic routes allow one page to handle multiple records.
- Square brackets define dynamic route segments.
- Next.js 16 uses asynchronous route parameters.
- `notFound()` handles missing resources.
- `Link` enables client-side navigation.
- Server Components can fetch individual records directly.

## Technologies

- Next.js
- React
- TypeScript
- CSS Modules
- JSONPlaceholder API