const Todo = require('../models/Todo');

// @desc    Get all todos
// @route   GET /api/todos
// @access  Public
const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: todos.length,
      data: todos
    });
  } catch (error) {
    console.error('Error fetching todos:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error - Unable to fetch todos'
    });
  }
};

// @desc    Get single todo
// @route   GET /api/todos/:id
// @access  Public
const getTodo = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: `No todo found with id ${req.params.id}`
      });
    }

    res.status(200).json({
      success: true,
      data: todo
    });
  } catch (error) {
    console.error('Error fetching todo:', error);
    
    // Check if the ID format is valid
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: `No todo found with id ${req.params.id}`
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server Error - Unable to fetch todo'
    });
  }
};

// @desc    Create new todo
// @route   POST /api/todos
// @access  Public
const createTodo = async (req, res) => {
  try {
    const { title } = req.body;

    // Validate input
    if (!title || title.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Title is required and cannot be empty'
      });
    }

    const todo = await Todo.create({
      title: title.trim()
    });

    res.status(201).json({
      success: true,
      data: todo
    });
  } catch (error) {
    console.error('Error creating todo:', error);

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server Error - Unable to create todo'
    });
  }
};

// @desc    Update todo
// @route   PUT /api/todos/:id
// @access  Public
const updateTodo = async (req, res) => {
  try {
    let todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: `No todo found with id ${req.params.id}`
      });
    }

    // Update the todo
    todo = await Todo.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true, // Return updated document
        runValidators: true // Run schema validators
      }
    );

    res.status(200).json({
      success: true,
      data: todo
    });
  } catch (error) {
    console.error('Error updating todo:', error);

    // Check if the ID format is valid
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: `No todo found with id ${req.params.id}`
      });
    }

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server Error - Unable to update todo'
    });
  }
};

// @desc    Delete todo
// @route   DELETE /api/todos/:id
// @access  Public
const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: `No todo found with id ${req.params.id}`
      });
    }

    await Todo.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Todo removed'
    });
  } catch (error) {
    console.error('Error deleting todo:', error);

    // Check if the ID format is valid
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: `No todo found with id ${req.params.id}`
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server Error - Unable to delete todo'
    });
  }
};

module.exports = {
  getTodos,
  getTodo,
  createTodo,
  updateTodo,
  deleteTodo
};