# To-Do List API - Postman Examples

## Collection Setup

Create a new Postman collection called "To-Do List API" and add the following requests:

### Environment Variables
Set up an environment with the following variable:
- `base_url`: `http://localhost:5000`

## API Requests

### 1. GET All Todos
- **Method**: GET
- **URL**: `{{base_url}}/api/todos`
- **Headers**: None required
- **Description**: Fetches all todos from the database
- **Expected Response**: 200 OK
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
    },
    {
      "_id": "60d5ec49f8a3d62c4c8b4568",
      "title": "Build API",
      "completed": true,
      "createdAt": "2021-06-26T10:35:00.000Z"
    }
  ]
}
```

### 2. Create New Todo
- **Method**: POST
- **URL**: `{{base_url}}/api/todos`
- **Headers**: 
  - `Content-Type: application/json`
- **Body** (raw JSON):
```json
{
  "title": "Complete To-Do App"
}
```
- **Expected Response**: 201 Created
```json
{
  "success": true,
  "data": {
    "_id": "60d5ec49f8a3d62c4c8b4569",
    "title": "Complete To-Do App",
    "completed": false,
    "createdAt": "2021-06-26T11:00:00.000Z"
  }
}
```

### 3. Get Single Todo
- **Method**: GET
- **URL**: `{{base_url}}/api/todos/60d5ec49f8a3d62c4c8b4567`
- **Headers**: None required
- **Description**: Fetches a specific todo by ID
- **Expected Response**: 200 OK
```json
{
  "success": true,
  "data": {
    "_id": "60d5ec49f8a3d62c4c8b4567",
    "title": "Learn React",
    "completed": false,
    "createdAt": "2021-06-26T10:30:00.000Z"
  }
}
```

### 4. Update Todo
- **Method**: PUT
- **URL**: `{{base_url}}/api/todos/60d5ec49f8a3d62c4c8b4567`
- **Headers**: 
  - `Content-Type: application/json`
- **Body** (raw JSON):
```json
{
  "title": "Master React Hooks",
  "completed": true
}
```
- **Expected Response**: 200 OK
```json
{
  "success": true,
  "data": {
    "_id": "60d5ec49f8a3d62c4c8b4567",
    "title": "Master React Hooks",
    "completed": true,
    "createdAt": "2021-06-26T10:30:00.000Z"
  }
}
```

### 5. Delete Todo
- **Method**: DELETE
- **URL**: `{{base_url}}/api/todos/60d5ec49f8a3d62c4c8b4567`
- **Headers**: None required
- **Expected Response**: 200 OK
```json
{
  "success": true,
  "message": "Todo removed"
}
```

## Common Response Codes

- `200 OK`: Request successful
- `201 Created`: Resource created successfully
- `400 Bad Request`: Invalid request data
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

## Testing Scenarios

### Validations Testing
1. **Empty title**: Try POST with empty title - should return 400
2. **Invalid ID**: Try GET with invalid ObjectId - should return 404
3. **Non-existent ID**: Try operations on non-existent ID - should return 404

### Error Handling
1. **Server error**: Check error responses when database is down
2. **Validation error**: Check responses for invalid data formats

## Interview Explanation

### 1. Architecture Overview
- **Frontend**: React application with functional components, hooks (useState, useEffect)
- **Backend**: Node.js with Express framework following REST principles
- **Database**: MongoDB with Mongoose ODM for data modeling
- **Communication**: REST API with JSON responses

### 2. Key Features Implemented
- **CRUD Operations**: Complete Create, Read, Update, Delete functionality
- **Error Handling**: Proper HTTP status codes and error messages
- **Validation**: Input validation on both frontend and backend
- **Responsive UI**: Clean, professional design with CSS
- **State Management**: Proper React state management with hooks

### 3. Code Quality
- **Modular Structure**: Separation of concerns with models, controllers, routes
- **Documentation**: Well-commented code with JSDoc-style comments
- **Security**: CORS enabled, input validation, proper error handling
- **Performance**: Optimized queries with MongoDB indexes

### 4. Technical Decisions
- **MongoDB**: Chosen for flexible schema and scalability
- **Mongoose**: Provides schema validation and object modeling
- **React Hooks**: Modern approach to state management without class components
- **CSS**: Pure CSS for styling (no frameworks) to demonstrate core CSS skills

### 5. Scalability Considerations
- **Database Indexes**: Added for efficient queries
- **Error Handling**: Comprehensive error handling at multiple levels
- **API Design**: RESTful design for easy integration
- **Separation of Concerns**: Clear separation between frontend and backend

### 6. Potential Improvements
- **Authentication**: JWT-based user authentication
- **Pagination**: For handling large datasets
- **Real-time Updates**: WebSocket integration
- **Testing**: Unit and integration tests with Jest
- **Caching**: Redis for improved performance
- **Deployment**: Docker containerization, CI/CD pipeline

### 7. Development Process
1. **Planning**: Designed API endpoints and database schema
2. **Backend**: Implemented server, models, controllers, and routes
3. **Frontend**: Created React components with state management
4. **Styling**: Applied responsive CSS design
5. **Testing**: Verified all CRUD operations work correctly
6. **Documentation**: Created comprehensive README and API documentation

This application demonstrates proficiency in modern full-stack web development with a focus on clean code, proper architecture, and best practices.