
# Day 149: Next.js + TypeScript Foundations

## Overview
Started the Next.js + TypeScript learning journey after completing the React Capstone project.

This day focuses on understanding Next.js, its relationship with React, the App Router, and basic TypeScript integration.

## Topics Covered

### 1. Next.js Introduction
- Understanding what Next.js is.
- Differences between React and Next.js.
- Understanding Next.js as a React framework.
- Introduction to file-based routing.

### 2. Project Setup
- Created a Next.js project using `create-next-app`.
- Configured TypeScript.
- Used the App Router.
- Started the development server.

### 3. Project Structure
Explored the following files and directories:

- `app/`: Application routes and layouts.
- `app/page.tsx`: Homepage component.
- `app/layout.tsx`: Shared application layout.
- `app/globals.css`: Global styling.
- `public/`: Static assets.
- `tsconfig.json`: TypeScript configuration.

### 4. TypeScript Fundamentals
- Understanding TSX.
- Declaring variables with explicit types.
- Creating custom types using `type`.
- Defining object structures.
- Typing arrays using `Task[]`.
- Understanding basic TypeScript type errors.

### 5. Practical Implementation
Created a simple learning task list using:
- A custom `Task` type.
- An array of task objects.
- React's `map()` method.
- Conditional rendering.
- Unique React keys.

## Project Structure

```text
day-149-nextjs-typescript-foundation/
│
├── app/
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── public/
├── package.json
├── package-lock.json
├── tsconfig.json
└── next.config.ts
```

## Key Takeaways
- Next.js builds on React.
- The App Router uses folders and files to define routes.
- `page.tsx` defines route UI.
- `layout.tsx` provides shared layouts.
- TypeScript helps catch type-related mistakes before runtime.
- TSX combines TypeScript with JSX.

## Next Step
Day 150: Continue TypeScript fundamentals and learn how to type React components and their props.
