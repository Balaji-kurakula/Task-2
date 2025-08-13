# Todo App with JWT Authentication

A modern, responsive todo application built with React and JWT authentication. This app features user registration, login, and full CRUD operations for managing todos.

## Features

### 🔐 Authentication
- User registration with validation
- Secure login with JWT tokens
- Automatic token refresh handling
- Protected routes and session management

### ✅ Todo Management
- Create new todos
- Mark todos as complete/incomplete
- Edit existing todos inline
- Delete todos with confirmation
- Filter todos by status (All, Active, Completed)
- Real-time todo statistics

### 🎨 Modern UI/UX
- Beautiful, responsive design
- Modern CSS with custom properties
- Smooth transitions and hover effects
- Mobile-first responsive layout
- Loading states and error handling
- Accessible components

## Tech Stack

### Frontend
- **React 19** - Modern React with hooks
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API calls
- **JWT Decode** - JWT token handling
- **Lucide React** - Beautiful icons
- **Vite** - Fast development and build tool

### Backend (Mock Server)
- **Express.js** - Web framework
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd todo-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the backend server**
   ```bash
   npm run server
   ```
   The server will run on `http://localhost:5000`

4. **Start the frontend development server** (in a new terminal)
   ```bash
   npm run dev
   ```
   The app will run on `http://localhost:5173`

## Usage

### User Registration
1. Navigate to the registration page
2. Fill in your name, email, and password
3. Click "Create Account"
4. You'll be automatically logged in and redirected to the dashboard

### Login
1. Navigate to the login page
2. Enter your email and password
3. Click "Sign In"
4. You'll be redirected to the dashboard

### Managing Todos
- **Add Todo**: Type in the input field and press Enter or click the + button
- **Complete Todo**: Click the checkbox next to a todo
- **Edit Todo**: Click the edit icon, modify the text, and press Enter or click save
- **Delete Todo**: Click the delete icon and confirm
- **Filter Todos**: Use the filter buttons to view All, Active, or Completed todos

## API Endpoints

### Authentication
- `POST /api/register` - User registration
- `POST /api/login` - User login

### Todos
- `GET /api/todos` - Get user's todos
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo

## Project Structure

```
src/
├── components/
│   ├── auth/
│   │   ├── Login.jsx          # Login form component
│   │   └── Register.jsx       # Registration form component
│   ├── todo/
│   │   ├── AddTodo.jsx        # Add todo input component
│   │   ├── TodoItem.jsx       # Individual todo item
│   │   └── TodoList.jsx       # Todo list with filtering
│   ├── Dashboard.jsx          # Main dashboard component
│   └── ProtectedRoute.jsx     # Route protection wrapper
├── context/
│   └── AuthContext.jsx        # Authentication context
├── services/
│   └── api.js                 # API service layer
├── App.jsx                    # Main app component with routing
├── App.css                    # Application styles
├── index.css                  # Global styles and variables
└── main.jsx                   # Entry point
```

## Features in Detail

### Authentication System
- JWT tokens stored in localStorage
- Automatic token validation on app load
- Token expiration handling with automatic logout
- Protected routes that redirect to login
- Public routes that redirect authenticated users

### Todo Management
- Real-time CRUD operations
- Optimistic UI updates
- Error handling with user feedback
- Persistent storage via API
- Client-side filtering and statistics

### Responsive Design
- Mobile-first CSS approach
- Flexible layouts using CSS Grid and Flexbox
- Touch-friendly interfaces
- Accessible keyboard navigation
- Modern design system with CSS custom properties

## Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run server` - Start mock backend server
- `npm run lint` - Run ESLint

### Code Style
- Modern React with functional components and hooks
- Clean component architecture with separation of concerns
- Consistent naming conventions
- Comprehensive error handling
- Accessible HTML structure

## Security Features

### Frontend Security
- JWT token validation
- Automatic token cleanup on expiration
- Protected routes with authentication checks
- Input validation and sanitization

### Backend Security
- Password hashing with bcrypt
- JWT token signing and verification
- CORS configuration
- Input validation

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License
This project is open source and available under the [MIT License](LICENSE).

## Contributing
Contributions are welcome! Please feel free to submit a Pull Request.
