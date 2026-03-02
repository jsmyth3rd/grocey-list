const express = require('express');
const path = require('path');
const db = require('./database');
const { getDepartments } = require('./aisle-map');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// --- API Routes ---

// Get all departments (for the dropdown)
app.get('/api/departments', (req, res) => {
  res.json(getDepartments());
});

// Get all lists
app.get('/api/lists', (req, res) => {
  res.json(db.getLists());
});

// Create a new list
app.post('/api/lists', (req, res) => {
  const { name } = req.body;
  if (!name || !name.trim()) {
    return res.status(400).json({ error: 'List name is required' });
  }
  const list = db.createList(name.trim());
  res.status(201).json(list);
});

// Delete a list
app.delete('/api/lists/:id', (req, res) => {
  db.deleteList(req.params.id);
  res.status(204).end();
});

// Get items for a list
app.get('/api/lists/:listId/items', (req, res) => {
  const items = db.getItems(req.params.listId);
  res.json(items);
});

// Add an item to a list
app.post('/api/lists/:listId/items', (req, res) => {
  const { name, added_by } = req.body;
  if (!name || !name.trim()) {
    return res.status(400).json({ error: 'Item name is required' });
  }
  const item = db.addItem(req.params.listId, name.trim(), added_by);
  res.status(201).json(item);
});

// Toggle item checked
app.patch('/api/items/:id/toggle', (req, res) => {
  const item = db.toggleItem(req.params.id);
  if (!item) return res.status(404).json({ error: 'Item not found' });
  res.json(item);
});

// Update item department
app.patch('/api/items/:id/department', (req, res) => {
  const { department } = req.body;
  if (!department) return res.status(400).json({ error: 'Department is required' });
  const item = db.updateItemDepartment(req.params.id, department);
  if (!item) return res.status(404).json({ error: 'Item not found' });
  res.json(item);
});

// Delete an item
app.delete('/api/items/:id', (req, res) => {
  db.deleteItem(req.params.id);
  res.status(204).end();
});

// Clear checked items
app.post('/api/lists/:listId/clear-checked', (req, res) => {
  db.clearChecked(req.params.listId);
  res.status(204).end();
});

// Poll endpoint - returns list updated_at timestamp for change detection
app.get('/api/lists/:listId/poll', (req, res) => {
  const list = db.getList(req.params.listId);
  if (!list) return res.status(404).json({ error: 'List not found' });
  res.json({ updated_at: list.updated_at });
});

// Serve the app for any non-API route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Grocey List running at http://localhost:${PORT}`);
});
