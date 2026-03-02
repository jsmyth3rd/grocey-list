const Database = require('better-sqlite3');
const path = require('path');
const { classifyItem, getDepartmentOrder } = require('./aisle-map');

const DB_PATH = path.join(__dirname, 'grocey-list.db');

let db;

function getDb() {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    initSchema();
  }
  return db;
}

function initSchema() {
  const d = getDb();

  d.exec(`
    CREATE TABLE IF NOT EXISTS lists (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      list_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      department TEXT NOT NULL DEFAULT 'Other',
      sort_order INTEGER NOT NULL DEFAULT 99,
      checked INTEGER NOT NULL DEFAULT 0,
      added_by TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (list_id) REFERENCES lists(id) ON DELETE CASCADE
    );
  `);

  // Create a default list if none exists
  const count = d.prepare('SELECT COUNT(*) as c FROM lists').get();
  if (count.c === 0) {
    d.prepare('INSERT INTO lists (name) VALUES (?)').run('Family Shopping List');
  }
}

// --- Lists ---

function getLists() {
  return getDb().prepare('SELECT * FROM lists ORDER BY created_at DESC').all();
}

function getList(id) {
  return getDb().prepare('SELECT * FROM lists WHERE id = ?').get(id);
}

function createList(name) {
  const result = getDb().prepare('INSERT INTO lists (name) VALUES (?)').run(name);
  return getList(result.lastInsertRowid);
}

function deleteList(id) {
  getDb().prepare('DELETE FROM lists WHERE id = ?').run(id);
}

// --- Items ---

function getItems(listId) {
  return getDb()
    .prepare('SELECT * FROM items WHERE list_id = ? ORDER BY checked ASC, sort_order ASC, name ASC')
    .all(listId);
}

function addItem(listId, name, addedBy) {
  const department = classifyItem(name);
  const sortOrder = getDepartmentOrder(department);
  const result = getDb()
    .prepare('INSERT INTO items (list_id, name, department, sort_order, added_by) VALUES (?, ?, ?, ?, ?)')
    .run(listId, name, department, sortOrder, addedBy || null);

  // Update list timestamp
  getDb().prepare("UPDATE lists SET updated_at = datetime('now') WHERE id = ?").run(listId);

  return getDb().prepare('SELECT * FROM items WHERE id = ?').get(result.lastInsertRowid);
}

function toggleItem(id) {
  getDb().prepare('UPDATE items SET checked = CASE WHEN checked = 0 THEN 1 ELSE 0 END WHERE id = ?').run(id);
  const item = getDb().prepare('SELECT * FROM items WHERE id = ?').get(id);
  if (item) {
    getDb().prepare("UPDATE lists SET updated_at = datetime('now') WHERE id = ?").run(item.list_id);
  }
  return item;
}

function deleteItem(id) {
  const item = getDb().prepare('SELECT * FROM items WHERE id = ?').get(id);
  if (item) {
    getDb().prepare('DELETE FROM items WHERE id = ?').run(id);
    getDb().prepare("UPDATE lists SET updated_at = datetime('now') WHERE id = ?").run(item.list_id);
  }
}

function clearChecked(listId) {
  getDb().prepare('DELETE FROM items WHERE list_id = ? AND checked = 1').run(listId);
  getDb().prepare("UPDATE lists SET updated_at = datetime('now') WHERE id = ?").run(listId);
}

function updateItemDepartment(id, department) {
  const sortOrder = getDepartmentOrder(department);
  getDb().prepare('UPDATE items SET department = ?, sort_order = ? WHERE id = ?').run(department, sortOrder, id);
  const item = getDb().prepare('SELECT * FROM items WHERE id = ?').get(id);
  if (item) {
    getDb().prepare("UPDATE lists SET updated_at = datetime('now') WHERE id = ?").run(item.list_id);
  }
  return item;
}

module.exports = {
  getDb,
  getLists,
  getList,
  createList,
  deleteList,
  getItems,
  addItem,
  toggleItem,
  deleteItem,
  clearChecked,
  updateItemDepartment,
};
