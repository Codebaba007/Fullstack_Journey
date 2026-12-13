# Day 152: Typed Click Events and Component Communication

## Overview

This project extends the Day 151 task manager by introducing typed click events and communication between parent and child components in React.

Users can mark individual tasks as completed through buttons displayed inside each task card.

## Concepts Covered

- React mouse events
- `React.MouseEvent<HTMLButtonElement>`
- TypeScript callback function types
- Passing functions through component props
- Parent-to-child communication
- Child-to-parent communication through callbacks
- Lifting state up
- Updating specific objects inside arrays
- Immutable state updates using `.map()` and the spread operator

## Project Structure

```text
day-152-typed-click-events/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── TaskCard.tsx
├── types/
│   └── task.ts
├── public/
├── package.json
├── package-lock.json
└── tsconfig.json
```

## Features

- Displays learning tasks.
- Allows users to add new tasks.
- Allows users to mark individual tasks as completed.
- Hides the completion button for completed tasks.
- Updates task status without refreshing the page.
- Prevents empty task submissions.

## Important Implementation Details

### Callback Props

The `TaskCard` component receives an `onComplete` callback through its props.

```tsx
onComplete: (taskId: number) => void;
```

The child component calls this function when its completion button is clicked.

### Parent State Management

The parent component owns the task array and handles updates through `handleComplete()`.

### Immutable Updates

The `.map()` method creates a new array and updates only the task whose ID matches the selected task.

### Component Communication

The parent passes task data and callback functions to child components. The child invokes the callback to request a state update.

## Learning Outcome

This project demonstrates how React components communicate through props and callbacks, how TypeScript provides type safety for event handlers and functions, and how React state can be updated immutably.