# Personal Task Manager

A full-featured task management application built with React, Redux Toolkit, and Tailwind CSS.

## Features

### Authentication & Routing
- Login page with form validation
- Protected dashboard route
- Automatic redirect to login for unauthenticated users
- Session persistence with localStorage

### Task Management
- **Add Tasks**: Create tasks with title, description, and priority levels
- **Edit Tasks**: Update existing task details
- **Complete/Uncomplete**: Toggle task completion status
- **Delete Tasks**: Remove tasks with confirmation
- **Filter Tasks**: View All, Completed, or Pending tasks
- **Priority Levels**: High, Medium, Low with visual indicators
- **Task Statistics**: Overview of total, pending, and completed tasks

### State Management
- Redux Toolkit for global state management
- Separate slices for authentication and tasks
- Persistent storage using localStorage

### UI/UX
- Modern, responsive design with Tailwind CSS
- Custom UI components (Button, Card, Input, Dialog, etc.)
- Toast notifications for user feedback
- Loading states and form validation
- Professional color scheme and typography

### Data Integration
- Loads initial tasks from JSONPlaceholder API
- Merges API data with user-created tasks
- Graceful error handling for API failures

## Tech Stack

- **Frontend**: React 19+ with Vite
- **State Management**: Redux Toolkit
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with Tailwind
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Build Tool**: Vite
- **Linting**: ESLint

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd complete_App
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Login Credentials
For demo purposes, any email and password combination will work for login.

## Project Structure

```
src/
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Input.jsx
│   │   ├── Label.jsx
│   │   ├── Textarea.jsx
│   │   ├── Dialog.jsx
│   │   └── Toast.jsx
│   ├── Dashboard.jsx       # Main dashboard component
│   ├── Login.jsx          # Login form component
│   ├── TaskForm.jsx       # Add/Edit task modal
│   ├── TaskItem.jsx       # Individual task component
│   └── ProtectedRoute.jsx # Route protection wrapper
├── store/
│   ├── index.js           # Redux store configuration
│   ├── authSlice.js       # Authentication state slice
│   └── tasksSlice.js      # Tasks state slice
├── lib/
│   └── utils.js           # Utility functions
├── App.jsx                # Main app component with routing
└── main.jsx              # App entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Features Implemented

✅ **Authentication & Routing**
- Login/Logout functionality
- Protected routes
- Session persistence

✅ **State Management**
- Redux Toolkit integration
- Authentication state management
- Task CRUD operations

✅ **Task Features**
- Add, edit, delete tasks
- Mark tasks as complete/incomplete
- Filter tasks (All, Completed, Pending)
- Priority levels with visual indicators

✅ **Hooks Usage**
- useState for form inputs
- useEffect for API data loading
- Custom hooks for reusable logic

✅ **UI & Styling**
- Tailwind CSS for styling
- Custom UI components
- Responsive design
- Professional appearance

✅ **Bonus Features**
- localStorage persistence
- Toast notifications
- Initial data from API
- Task statistics
- Confirmation dialogs

## API Integration

The app loads initial tasks from the JSONPlaceholder API (`https://jsonplaceholder.typicode.com/todos`) on first load. These tasks are transformed to match the app's data structure and merged with user-created tasks.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
