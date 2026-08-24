# Persistent Priority Queue

## Saralweb Software Development Engineer Assignment

A persistent priority queue implementation using JavaScript and Node.js.

## Features

The queue supports the following operations:

- `insert`
- `extract_min`
- `extract_max`
- `peek`
- `update`
- `delete`
- `is_empty`

The queue state is persisted to a JSON file so that data remains available after restarting the application.

## Technologies Used

- JavaScript
- Node.js
- Node.js File System (`fs`)
- JavaScript Map
- Binary Min Heap
- Binary Max Heap
- Node.js built-in test runner

## Project Structure

```text
saralweb-sde-assignment/
│
├── module.js
├── package.json
├── README.md
│
├── data/
│   └── queue.json
│
└── test/
    └── module.test.js