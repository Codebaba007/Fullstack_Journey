# Day 151: React Event Handling with TypeScript

## Overview

This project introduces React event handling and state management in a Next.js application using TypeScript.

The application allows users to add new learning tasks through an interactive form.

## Concepts Covered

- React Client Components in Next.js
- The `useState` hook
- Handling input changes with `onChange`
- Handling form submissions with `onSubmit`
- Typing React events with TypeScript
- `React.ChangeEvent<HTMLInputElement>`
- `React.FormEvent<HTMLFormElement>`
- Preventing default browser form submission
- Updating arrays immutably using the spread operator
- Controlled components

## Project Structure

```text
day-151-react-event-handling-typescript/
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

- Displays existing learning tasks.
- Allows users to enter new tasks.
- Adds tasks without refreshing the page.
- Prevents empty or whitespace-only submissions.
- Assigns newly created tasks a pending status.
- Clears the input after successful submission.

## Important Implementation Details

### Client Component

The `"use client"` directive enables client-side interactivity, including React state and event handlers.

### State Management

`useState<Task[]>()` manages the task list, while `useState("")` manages the input value.

### Event Handling

- `handleChange()` captures changes in the input.
- `handleSubmit()` processes form submissions.
- `event.preventDefault()` prevents a page refresh.

### Immutable State Updates

The spread operator creates a new task array containing the previous tasks and the newly added task.

## Learning Outcome

The application demonstrates how React manages user interactions and changing data, while TypeScript provides type safety for events, state, and component data.