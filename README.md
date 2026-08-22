# 2048 — React + Redux Toolkit

A modern implementation of the classic **2048 puzzle game**, built with React, TypeScript, and Redux Toolkit.

## Tech Stack

- React
- TypeScript
- Redux Toolkit
- React Redux
- Vite
- CSS

## Features

- 4×4 game board
- Random tile generation
- Tile movement in all four directions
- Tile merging
- Score calculation
- Best score tracking
- Best score persistence using `localStorage`
- Win detection at 2048
- Game-over detection
- New Game functionality
- Keyboard controls
- Tile-specific styling
- Tile pop animations
- Win/Game Over overlay
- Redux-based game state management

## Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm

### Clone the Repository

```bash
git clone <repository-url>
cd 2048-game-react
```

### Install Dependencies

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

Open the application using the URL provided by Vite.

### Build for Production

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

## How to Play

Use the arrow keys to move the tiles.

Combine tiles with the same number to create higher-value tiles.

Reach **2048** to win the game.

If no valid moves remain, the game is over.