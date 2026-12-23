# Day 158: Error Handling in Next.js

## Overview

Learned how to handle API failures and unexpected errors using Next.js error boundaries and JavaScript error handling.

## Topics Covered

- Next.js route error boundaries
- `error.tsx` convention
- Client Components in error handling
- Error props and error messages
- Retry functionality with `reset()`
- JavaScript `try...catch`
- Throwing and propagating errors
- Logging errors with `useEffect`

## Practical Implementation

Improved the existing Community Posts application with a custom error-handling system.

### Features

- Created a custom Posts error page.
- Added a Retry button to recover from errors.
- Handled network failures and unsuccessful HTTP responses.
- Added error logging for debugging.
- Simulated API failures using an invalid endpoint.
- Restored normal API functionality after testing.
- Added a Posts navigation link to the Navbar.
- Designed a responsive error interface with vibrant styling.

## Key Takeaways

- `error.tsx` provides a custom error boundary for a route segment.
- Error boundary components must be Client Components.
- `try...catch` handles JavaScript exceptions.
- Throwing errors allows Next.js to handle failures through error boundaries.
- `reset()` attempts to recover by rendering the failed segment again.
- Loading states and error states serve different purposes.

## Technologies

- Next.js
- React
- TypeScript
- CSS Modules
- JSONPlaceholder API