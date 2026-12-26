# Day 160 - Server Actions and Form Handling

## Overview
Learned how to use Next.js Server Actions to handle form submissions and send data to a server without creating a separate API route.

## Topics Covered
- Server Actions with `"use server"`
- Form submission using `FormData`
- Server-side input validation
- `useActionState`
- `useFormStatus`
- POST requests with Fetch API
- Success and error handling
- Client and server component interaction

## Features
- Create Post page at `/posts/new`
- Form with title and content fields
- Server-side validation
- Submission loading state
- Success and error messages
- Integration with JSONPlaceholder POST API

## Key Learning
Server Actions allow forms to communicate directly with server-side functions. They provide a convenient way to handle mutations in Next.js applications.

**Note:** JSONPlaceholder simulates post creation. Submitted posts are not permanently stored.