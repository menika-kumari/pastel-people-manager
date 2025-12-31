# Employee Management System

A beautiful and efficient employee management system with elegant pastel design.

## Technologies

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS
- Local Storage (for data persistence)

## Getting Started

### Prerequisites

- Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

### Installation

```sh
# Step 1: Clone the repository
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies
npm i

# Step 4: Start the development server
npm run dev
```

## Development

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
  ├── components/     # React components
  ├── pages/          # Page components
  ├── hooks/          # Custom React hooks
  └── lib/            # Utility functions (including local storage)
```

## Authentication

The application uses local storage for authentication and data persistence. 

**Default Admin Credentials:**
- Email: `admin@example.com`
- Password: `admin123`

You can create additional users by signing up through the application interface.
