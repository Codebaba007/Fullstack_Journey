# Day 162 - Environment Variables and Server-Side Security

## Overview
Implemented environment variable management and server-side configuration validation in a Next.js application.

## Topics Covered
- Environment variables with `.env.local`
- Accessing variables using `process.env`
- Server-side versus public environment variables
- Server-only modules
- Environment validation with Zod
- Protecting sensitive configuration with `.gitignore`

## Features
- Centralized API URL configuration
- Environment variable validation
- Server-only configuration module
- Updated GET and POST requests
- Protected environment files from Git commits

## Key Learning
Environment variables separate application configuration from source code. Server-only modules and proper Git ignore rules help prevent sensitive configuration from being exposed.