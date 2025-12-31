# Stamp Collection Web App

A modern web application for managing and displaying a stamp collection, built with React and Tailwind CSS.

## Features

- 📋 List view: Display all stamps in a grid/table
- 🔍 Detail view: Show individual stamp information
- ➕ Create: Add new stamps
- ✏️ Edit: Update existing stamps
- ❌ Delete: Remove stamps
- 🔎 Search/Filter: Find stamps by country, year, value

## Data Model

Each stamp includes:
- `id`: Unique identifier
- `title`: Stamp name/title
- `year`: Year of issue
- `country`: Country of origin
- `value`: Monetary value
- `description`: Detailed description
- `image_url`: URL to stamp image
- `created_at`: Timestamp

## Tech Stack

- **Frontend**: React 18 + Vite + Tailwind CSS
- **Routing**: React Router v6
- **Backend**: To be implemented
- **Database**: To be implemented

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd stamp-collection
```

2. Install dependencies
```bash
npm install
```

### Running the Application

#### Development Mode
Start the development server with hot module replacement:
```bash
npm run dev
```
The application will be available at `http://localhost:3000`

#### Production Build
Build the application for production:
```bash
npm run build
```

#### Preview Production Build
Preview the production build locally:
```bash
npm run preview
```

## Project Structure

```
stamp-collection/
├── src/
│   ├── components/     # Reusable React components
│   │   └── Header.jsx  # Navigation header component
│   ├── pages/          # Page components
│   │   └── Home.jsx    # Homepage component
│   ├── utils/          # Utility functions
│   ├── styles/         # CSS and Tailwind styles
│   │   └── index.css   # Main CSS file with Tailwind directives
│   ├── App.jsx         # Main App component with routing
│   └── main.jsx        # Application entry point
├── index.html          # HTML template
├── vite.config.js      # Vite configuration
├── tailwind.config.js  # Tailwind CSS configuration
├── postcss.config.js   # PostCSS configuration
└── package.json        # Project dependencies and scripts
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm start` - Alias for `npm run dev`
- `npm test` - Run tests (to be implemented)

## Development

This project is being developed autonomously by the Jarvis coding agent system.

## Status

🚧 **In Development** - This project is part of the Jarvis autonomous coding system test suite.

## License

MIT
