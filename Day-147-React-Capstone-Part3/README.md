
# Day 147 - React Capstone Part 3

## Overview

Extended the Sprint Task & Study Hub application with task editing functionality.

This day focused on completing the Update operation in CRUD and integrating it with the existing React Context API and useReducer architecture.

## Features Implemented

- Edit existing task titles.
- Update task tracks.
- Update task notes.
- Preserve task IDs during updates.
- Preserve existing task status.
- Synchronize edit form fields with the selected task.
- Persist updated tasks using localStorage.
- Validate empty task titles.
- Reuse the existing task detail route.

## Concepts Learned

### 1. Reducer Update Actions

Added an `UPDATE_TASK` action to the existing board reducer.

The reducer identifies a task using its ID and updates its properties without directly mutating the original state.

### 2. Immutable State Updates

Used `map()` to create a new tasks array while preserving unchanged task objects.

### 3. Context API

Added an `updateTask()` helper to BoardContext.

Components can now update tasks without directly accessing the reducer's dispatch function.

### 4. useCallback

Used `useCallback` to define a stable update helper inside the Context provider.

### 5. Controlled Forms

Used `useState` to manage title, track, and notes input values.

### 6. useEffect

Used `useEffect` to populate the form when the selected task changes.

The existing persistence effect also saves updated task data to localStorage.

### 7. React Router

Continued using `useParams()` to identify the selected task through its URL parameter.

## Files Modified

- `src/context/BoardContext.jsx`
- `src/pages/TaskDetailPage.jsx`

## CRUD Progress

| Operation | Implementation |
|---|---|
| Create | Add new tasks |
| Read | Display task details |
| Update | Edit existing tasks |
| Delete | Remove tasks |

## Result

The application now supports complete basic CRUD functionality for sprint tasks, with persistent localStorage storage and Context-based state management.

## Next Step

Day 148 - React Capstone Part 4
