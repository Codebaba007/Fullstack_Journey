
# Day 150: TypeScript Fundamentals + React Component Props

## Overview

Continued the Next.js + TypeScript journey by exploring TypeScript object structures and learning how to build reusable React components with strongly typed props.

## Topics Covered

### 1. Type vs Interface
- Understanding TypeScript `type`.
- Understanding TypeScript `interface`.
- Differences and common use cases.

### 2. Optional Properties
- Using `?` to define optional properties.
- Understanding required and optional object properties.

### 3. Union Types
- Creating union types.
- Restricting values to a predefined set.
- Implementing a TaskStatus type.

### 4. React Component Props
- Creating reusable React components.
- Defining component prop interfaces.
- Passing typed objects between components.
- Understanding destructured props.

### 5. Shared Type Definitions
- Separating shared types from components.
- Creating a dedicated `types/` directory.
- Importing types using `import type`.

## Practical Implementation

Built a reusable task-list interface using:

- Next.js App Router.
- TypeScript interfaces.
- Custom Task and TaskStatus types.
- A reusable TaskCard component.
- Typed component props.
- Array mapping with React.
- Conditional rendering.
- TypeScript type checking.

## Project Structure

```text
day-150-typescript-component-props/
│
├── app/
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   └── TaskCard.tsx
│
├── types/
│   └── task.ts
│
├── public/
├── package.json
├── package-lock.json
├── tsconfig.json
└── next.config.ts
```

## Key Takeaways

- `type` and `interface` describe data structures.
- Optional properties allow fields to be omitted.
- Union types restrict values to specified alternatives.
- Component props define the data a component accepts.
- Shared types reduce duplication and improve maintainability.
- `import type` explicitly imports TypeScript types.

## Next Step

Day 151: React Event Handling with TypeScript.
