const express = require('express');
const morgan = require('morgan');
const bodyParser = require('body-parser');

const app = express();

// Middleware
app.use(morgan('dev'));
app.use(bodyParser.json());

// In-memory todo items
let todoItems = [
  { todoItemId: 0, name: 'an item', priority: 3, completed: false },
  { todoItemId: 1, name: 'another item', priority: 2, completed: false },
  { todoItemId: 2, name: 'a done item', priority: 1, completed: true }
];

// Root route
app.get('/', (req, res) => {
  res.json({ status: 'ok' });
});

// Get all todo items
app.get('/api/TodoItems', (req, res) => {
  res.json(todoItems);
});

// Get a single todo item by ID
app.get('/api/TodoItems/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = todoItems.find(item => item.todoItemId === id);
  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }
  res.json(item);
});

// Add or update a todo item
app.post('/api/TodoItems', (req, res) => {
  const { todoItemId } = req.body;
  const index = todoItems.findIndex(item => item.todoItemId === todoItemId);

  if (index !== -1) {
    // Update existing item
    todoItems[index] = req.body;
  } else {
    // Add new item
    todoItems.push(req.body);
  }
  res.status(201).json(req.body);
});

// Delete a todo item by ID
app.delete('/api/TodoItems/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = todoItems.findIndex(item => item.todoItemId === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }

  const deleted = todoItems.splice(index, 1)[0];
  res.json(deleted);
});

module.exports = app;