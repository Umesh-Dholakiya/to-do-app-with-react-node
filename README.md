# To-Do List Application

A full-stack To-Do List CRUD application built with React, Node.js, Express, and MongoDB. Perfect for interview demonstrations showcasing modern web development skills.

## Tech Stack

- **Frontend**: React (functional components, hooks)
- **Backend**: Node.js + Express
- **Database**: MongoDB with Mongoose
- **Styling**: Pure CSS (no frameworks)
- **API Communication**: Fetch API

## Features

- ✅ Create, Read, Update, Delete (CRUD) operations
- ✅ Mark todos as completed
- ✅ Real-time updates
- ✅ Loading and error handling
- ✅ Responsive design
- ✅ Clean, professional UI

## Project Structure

```
to-do-list-app/
├── backend/
│   ├── server.js
│   ├── models/
│   │   └── Todo.js
│   ├── controllers/
│   │   └── todoController.js
│   └── routes/
│       └── todoRoutes.js
└── frontend/
    ├── public/
    │   └── index.html
    └── src/
        ├── App.js
        ├── App.css
        └── index.js
```

## API Endpoints

### GET /api/todos
Fetch all todos
- **Response**: `200 OK`
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "60d5ec49f8a3d62c4c8b4567",
      "title": "Learn React",
      "completed": false,
      "createdAt": "2021-06-26T10:30:00.000Z"
    }
  ]
}
```

### POST /api/todos
Create a new todo
- **Request Body**:
```json
{
  "title": "New task"
}
```
- **Response**: `201 Created`
```json
{
  "success": true,
  "data": {
    "_id": "60d5ec49f8a3d62c4c8b4568",
    "title": "New task",
    "completed": false,
    "createdAt": "2021-06-26T10:35:00.000Z"
  }
}
```

### PUT /api/todos/:id
Update a todo
- **Request Body**:
```json
{
  "title": "Updated task",
  "completed": true
}
```
- **Response**: `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "60d5ec49f8a3d62c4c8b4567",
    "title": "Updated task",
    "completed": true,
    "createdAt": "2021-06-26T10:30:00.000Z"
  }
}
```

### DELETE /api/todos/:id
Delete a todo
- **Response**: `200 OK`
```json
{
  "success": true,
  "message": "Todo removed"
}
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install express mongoose cors dotenv
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/todoapp
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/todoapp
```

4. Start the server:
```bash
node server.js
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional):
```env
REACT_APP_API_URL=http://localhost:5000/api/todos
```

4. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## In-Memory Array Alternative (For Demo Purposes)

If you don't want to use MongoDB for a quick demo, you can modify the backend to use an in-memory array instead:

1. Replace the Todo model with a simple array in the controller:
```javascript
// In-memory storage (instead of MongoDB)
let todos = [
  { _id: 1, title: 'Sample task', completed: false, createdAt: new Date() }
];
let nextId = 2;
```

2. Update all controller functions to use the array instead of Mongoose operations.

## Postman Testing

### 1. GET All Todos
- **Method**: GET
- **URL**: `http://localhost:5000/api/todos`
- **Headers**: None required
- **Expected Response**: 200 OK with array of todos

### 2. Create Todo
- **Method**: POST
- **URL**: `http://localhost:5000/api/todos`
- **Headers**: 
  - `Content-Type: application/json`
- **Body**: 
```json
{
  "title": "New task to complete"
}
```
- **Expected Response**: 201 Created with new todo object

### 3. Update Todo
- **Method**: PUT
- **URL**: `http://localhost:5000/api/todos/60d5ec49f8a3d62c4c8b4567`
- **Headers**: 
  - `Content-Type: application/json`
- **Body**: 
```json
{
  "title": "Updated task",
  "completed": true
}
```
- **Expected Response**: 200 OK with updated todo object

### 4. Delete Todo
- **Method**: DELETE
- **URL**: `http://localhost:5000/api/todos/60d5ec49f8a3d62c4c8b4567`
- **Headers**: None required
- **Expected Response**: 200 OK with success message

## How CRUD Works

### Create (POST)
1. User enters a task in the input field
2. Frontend sends POST request to `/api/todos` with the task title
3. Backend validates the input and creates a new todo in MongoDB
4. Backend returns the created todo object
5. Frontend adds the new todo to the list

### Read (GET)
1. On component mount, frontend sends GET request to `/api/todos`
2. Backend fetches all todos from MongoDB
3. Backend returns all todos
4. Frontend displays the todos in the UI

### Update (PUT)
1. User clicks edit or marks as complete
2. Frontend sends PUT request to `/api/todos/:id` with updated data
3. Backend finds and updates the specific todo in MongoDB
4. Backend returns the updated todo
5. Frontend updates the todo in the UI

### Delete (DELETE)
1. User clicks delete button
2. Frontend sends DELETE request to `/api/todos/:id`
3. Backend finds and removes the specific todo from MongoDB
4. Backend returns success message
5. Frontend removes the todo from the UI

## Frontend-Backend-Database Flow

1. **Frontend** (React) - User interacts with the UI
2. **API Communication** - Fetch/Axios sends HTTP requests to backend
3. **Backend** (Node.js/Express) - Processes requests and validates data
4. **Database** (MongoDB) - Stores/retrieves data
5. **Response Chain** - Data flows back to frontend for display

## Interview Explanation Script (1 Minute)

"Hi, I've built a complete To-Do List application showcasing full-stack development skills. 

The frontend is built with React using functional components and hooks like useState and useEffect. It features a clean, responsive UI with CRUD operations - users can add, edit, delete, and mark tasks as complete.

The backend uses Node.js with Express and follows REST API principles. It connects to MongoDB using Mongoose for data persistence. I've implemented proper error handling, validation, and HTTP status codes.

The application demonstrates modern development practices: separation of concerns with controllers and routes, proper state management, and asynchronous data handling. It's production-ready with loading states, error handling, and a polished UI.

For interviews, I could easily extend this with authentication, pagination, or real-time updates using WebSockets."

## Possible Improvements

- **Authentication**: Add user login/signup with JWT
- **Pagination**: Handle large datasets efficiently
- **Deployment**: Deploy to platforms like Heroku/Netlify
- **Testing**: Add unit and integration tests
- **Real-time**: Implement WebSocket for live updates
- **Search/Filter**: Add search functionality
- **Categories**: Organize todos by categories/tags
- **Due Dates**: Add deadline functionality

## Running the Application

1. Start MongoDB (if using local installation)
2. Start the backend server: `cd backend && node server.js`
3. In a new terminal, start the frontend: `cd frontend && npm start`
4. Open your browser to `http://localhost:3000`

## License

This project is open source and available under the [MIT License](LICENSE).