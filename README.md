# Assignment3-Backend

## Project Overview

A small Express assignment from my Route Academy back end course: a user and quiz API backed by JSON files instead of a database. It was built to practise routing, request parsing and file-based persistence before moving on to a real database.

## Features

- Register and list users, stored in `users.json`.
- Serve quiz questions from `questions.text`.
- JSON request parsing and JSON responses throughout.

## Technologies Used

Node.js and Express, with the built-in `fs` module for storage.

## Screenshots

No screenshots: this is an API-only assignment with no interface.

## Live Demo

No live demo. It runs locally only.

## Installation and Setup

```bash
npm install
node main.js
```

The server listens on the port set in `main.js`. The data lives in `users.json`, so delete that file to start from an empty state.

## Project Structure

```
.
├── main.js            Express app and routes
├── users.json         stored users
├── questions.text     quiz questions
└── package.json
```

## Author

**Ahmed Elsayed** — Full-Stack Web Developer

- Portfolio: https://ahmed-portfolio-alpha-dusky.vercel.app
- GitHub: https://github.com/ahmedelsaidn10-art
