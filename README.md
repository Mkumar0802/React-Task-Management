# Task Management Application

A full-stack MERN (MongoDB, Express.js, React, Node.js) task management application with user authentication and real-time task operations.

![MERN Stack](https://img.shields.io/badge/Stack-MERN-green)
![License](https://img.shields.io/badge/License-MIT-blue)
![Node](https://img.shields.io/badge/Node.js-v14+-green)
![React](https://img.shields.io/badge/React-v18+-blue)

## 🚀 Features

### Backend Features
- **User Authentication**
  - JWT-based registration and login
  - Password hashing with bcrypt
  - Protected API routes
  
- **Task Management**
  - Create, read, update, and delete tasks
  - User-specific task isolation
  - Task status management (Pending/Completed)
  
- **Security**
  - Environment variable configuration
  - CORS enabled
  - Input validation and error handling

### Frontend Features
- **User Interface**
  - Responsive design with Tailwind CSS
  - Modern and clean task management interface
  - Real-time task updates
  
- **Authentication**
  - User registration and login forms
  - Automatic token management
  - Protected routes
  
- **Task Operations**
  - Add tasks with form or quick add
  - Toggle task status
  - Delete tasks with confirmation
  - View task creation dates

## 📁 Project Structure

```
task-management-app/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── modules/
│   │   ├── auth.module.js
│   │   └── task.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   └── allroutes.js
│   ├── .env
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   └── TaskList.jsx
    │   ├── redux/
    │   │   ├── actions/
    │   │   └── store.js
    │   └── App.jsx
    ├── package.json
    └── vite.config.js
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn package manager

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   
   Create a `.env` file in the backend root directory and add the following:
   
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   PORT=4000
   ```

4. **Start the backend server**
   ```bash
   npm run dev
   ```
   
   The backend will run on `http://localhost:4000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   
   Create a `.env` file in the frontend root directory:
   
   ```env
   VITE_API_URL=http://localhost:4000/api
   ```

4. **Start the frontend development server**
   ```bash
   npm run dev
   ```
   
   The frontend will run on `http://localhost:5173`

## 📚 API Endpoints

### Authentication Routes

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | User registration | No |
| POST | `/api/auth/login` | User login | No |

### Task Routes (Protected)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/tasks` | Get all tasks for logged-in user | Yes |
| POST | `/api/addtasks` | Create a new task | Yes |
| PUT | `/api/updatetasks/:id` | Update a task | Yes |
| DELETE | `/api/deletetask/:id` | Delete a task | Yes |

## 🗃️ Database Models

### User Model
```javascript
{
  username: String,
  email: String,
  password: String // (hashed)
}
```

### Task Model
```javascript
{
  title: String,
  description: String,
  status: String, // enum: ['Pending', 'Completed']
  user: ObjectId, // reference to User
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 Authentication Flow

1. **Registration**: User creates account with username, email, and password
2. **Login**: User logs in with email and password, receives JWT token
3. **Token Storage**: Frontend stores token in Redux state and localStorage
4. **Protected Routes**: All task routes require valid JWT token in `x-auth-token` header
5. **User Isolation**: Each user can only access their own tasks

## 🎨 Frontend Components

### Login Component
- Email and password authentication
- Form validation
- Error handling
- Redirect to registration

### Register Component
- User registration with username, email, and password
- Password confirmation
- Form validation
- Auto-redirect to login after successful registration

### TaskList Component
- Display user's tasks
- Add new tasks (form or quick add)
- Toggle task status between Pending/Completed
- Delete tasks with confirmation
- Task count display
- Logout functionality

## 🛡️ Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Protected API routes
- User-specific data isolation
- Input validation
- CORS configuration

## 🚦 Scripts

### Backend Scripts
```bash
npm run dev    # Start development server with nodemon
npm start      # Start production server
```

### Frontend Scripts
```bash
npm run dev      # Start Vite development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## 📦 Dependencies

### Backend Dependencies
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT authentication
- `cors` - Cross-Origin Resource Sharing
- `dotenv` - Environment variable management
- `morgan` - HTTP request logger

### Frontend Dependencies
- `react` - UI library
- `react-dom` - DOM rendering
- `react-redux` - State management
- `react-router-dom` - Routing
- `axios` - HTTP client
- `tailwindcss` - CSS framework
- `vite` - Build tool

## 🔧 Development

### Backend Development
- Uses Express.js framework
- MongoDB with Mongoose ODM
- JWT for authentication
- Middleware for route protection
- Error handling utilities

### Frontend Development
- Built with React and Vite
- Redux for state management
- Tailwind CSS for styling
- Axios for API calls
- React Router for navigation

## 🌐 Deployment

### Backend Deployment
1. Set environment variables on hosting platform
2. Ensure MongoDB connection string is configured
3. Deploy to platforms like Heroku, Railway, or DigitalOcean

### Frontend Deployment
1. Update API URL in environment variables
2. Build the project: `npm run build`
3. Deploy to platforms like Netlify, Vercel, or GitHub Pages

## 🆘 Troubleshooting

### Common Issues

**MongoDB Connection Error**
- Check connection string in `.env`
- Verify MongoDB cluster IP whitelist
- Ensure MongoDB service is running

**JWT Token Issues**
- Verify JWT secret in `.env`
- Check token expiration
- Clear browser localStorage and re-login

**CORS Errors**
- Ensure backend CORS is properly configured
- Verify frontend API URL matches backend
- Check for typos in environment variables

**Environment Variables**
- Restart server after changing `.env` files
- Check variable names match exactly
- Ensure no trailing spaces in values

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for details.

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check existing documentation and issues

## 🙏 Acknowledgments

- MERN Stack Community
- MongoDB Documentation
- Express.js Team
- React Team
- All contributors

---

**Made with ❤️ using the MERN Stack**
