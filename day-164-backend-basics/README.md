# Day 164 — Backend Development Fundamentals

## Overview

Introduction to backend development and client-server communication.

## Topics Covered

- Frontend vs backend development
- Responsibilities of a backend application
- Client and server architecture
- Requests and responses
- Understanding APIs
- The role of databases in backend applications

## Client-Server Communication

A client sends a request to a server. The server processes that request and returns a response.

A typical fullstack application follows this structure:

1. Frontend collects user input.
2. Backend receives and validates the request.
3. Backend processes application logic.
4. Database stores or retrieves information.
5. Backend returns a response.
6. Frontend displays the result.

## Practical Experiment

Used JavaScript's `fetch()` function to request a post from JSONPlaceholder.

```javascript
const response = await fetch(
  "https://jsonplaceholder.typicode.com/posts/1"
);

console.log("Status:", response.status);

const data = await response.json();

console.log(data);
```

**Expected result:** HTTP status `200` and a JSON object containing post information.

## Key Takeaways

- Frontend handles user interaction.
- Backend handles application logic and data operations.
- APIs provide communication interfaces between software.
- Clients send requests and servers return responses.
- Databases provide persistent data storage.

## Next Lesson

Day 165 — How the Internet Works: HTTP, HTTPS, DNS and Ports.