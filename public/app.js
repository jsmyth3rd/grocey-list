const LIST_ID = 1; // Default family list
const POLL_INTERVAL = 5000; // Check for updates every 5 seconds

let currentUser = localStorage.getItem('grocey-user') || '';
let departments = [];
let lastUpdated = null;
let pollTimer = null;

// --- DOM refs ---
const userSetup = document.getElementById('user-setup');
const userNameInput = document.getElementById('user-name');
const saveNameBtn = document.getElementById('save-name-btn');
const mainContent = document.getElementById('main-content');
const itemInput = document.getElementById('item-input');
const addBtn = document.getElementById('add-btn');
const shoppingList = document.getElementById('shopping-list');
const emptyState = document.getElementById('empty-state');
const listActions = document.getElementById('list-actions');
const itemCount = document.getElementById('item-count');
const clearCheckedBtn = document.getElementById('clear-checked-btn');

// --- Init ---
async function init() {
  if (currentUser) {
    showMainContent();
  }

  saveNameBtn.addEventListener('click', saveName);
  userNameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') saveName();
  });

  addBtn.addEventListener('click', addItem);
  itemInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addItem();
  });

  clearCheckedBtn.addEventListener('click', clearChecked);

  departments = await fetchJSON('/api/departments');
}

function saveName() {
  const name = userNameInput.value.trim();
  if (!name) return;
  currentUser = name;
  localStorage.setItem('grocey-user', name);
  showMainContent();
}

function showMainContent() {
  userSetup.classList.add('hidden');
  mainContent.classList.remove('hidden');
  loadItems();
  startPolling();
}

// --- API helpers ---
async function fetchJSON(url, options) {
  const res = await fetch(url, options);
  if (res.status === 204) return null;
  return res.json();
}

// --- Items ---
async function loadItems() {
  const items = await fetchJSON(`/api/lists/${LIST_ID}/items`);
  renderItems(items);

  // Track last updated for polling
  const list = await fetchJSON(`/api/lists/${LIST_ID}/poll`);
  if (list) lastUpdated = list.updated_at;
}

async function addItem() {
  const name = itemInput.value.trim();
  if (!name) return;

  itemInput.value = '';
  itemInput.focus();

  await fetchJSON(`/api/lists/${LIST_ID}/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, added_by: currentUser }),
  });

  await loadItems();
}

async function toggleItem(id) {
  await fetchJSON(`/api/items/${id}/toggle`, { method: 'PATCH' });
  await loadItems();
}

async function deleteItem(id) {
  await fetchJSON(`/api/items/${id}`, { method: 'DELETE' });
  await loadItems();
}

async function changeDepartment(id, department) {
  await fetchJSON(`/api/items/${id}/department`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ department }),
  });
  await loadItems();
}

async function clearChecked() {
  await fetchJSON(`/api/lists/${LIST_ID}/clear-checked`, { method: 'POST' });
  await loadItems();
}

// --- Rendering ---
function renderItems(items) {
  shoppingList.innerHTML = '';

  if (items.length === 0) {
    emptyState.classList.remove('hidden');
    listActions.classList.add('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  listActions.classList.remove('hidden');

  const unchecked = items.filter(i => !i.checked).length;
  const checked = items.filter(i => i.checked).length;
  itemCount.textContent = `${unchecked} item${unchecked !== 1 ? 's' : ''} remaining`;
  clearCheckedBtn.classList.toggle('hidden', checked === 0);

  // Group by department
  const grouped = {};
  for (const item of items) {
    if (!grouped[item.department]) {
      grouped[item.department] = {
        items: [],
        sort_order: item.sort_order,
      };
    }
    grouped[item.department].items.push(item);
  }

  // Sort departments by sort_order
  const sortedDepts = Object.entries(grouped).sort((a, b) => a[1].sort_order - b[1].sort_order);

  for (const [deptName, group] of sortedDepts) {
    const section = document.createElement('div');
    section.className = 'department-section';

    const uncheckedInDept = group.items.filter(i => !i.checked).length;

    section.innerHTML = `
      <div class="department-header">
        ${escapeHtml(deptName)}
        <span class="dept-count">${uncheckedInDept}/${group.items.length}</span>
      </div>
      <div class="item-list">
        ${group.items.map(item => renderItem(item)).join('')}
      </div>
    `;

    shoppingList.appendChild(section);
  }

  // Attach event listeners
  shoppingList.querySelectorAll('.item-checkbox').forEach(el => {
    el.addEventListener('click', () => toggleItem(el.dataset.id));
  });

  shoppingList.querySelectorAll('.item-action-btn.delete').forEach(el => {
    el.addEventListener('click', () => deleteItem(el.dataset.id));
  });

  shoppingList.querySelectorAll('.dept-select').forEach(el => {
    el.addEventListener('change', (e) => changeDepartment(el.dataset.id, e.target.value));
  });
}

function renderItem(item) {
  const deptOptions = departments
    .map(d => `<option value="${escapeHtml(d.name)}" ${d.name === item.department ? 'selected' : ''}>${escapeHtml(d.name)}</option>`)
    .join('');

  return `
    <div class="item ${item.checked ? 'checked' : ''}">
      <div class="item-checkbox" data-id="${item.id}" role="checkbox" aria-checked="${item.checked ? 'true' : 'false'}"></div>
      <div class="item-details">
        <div class="item-name">${escapeHtml(item.name)}</div>
        ${item.added_by ? `<div class="item-added-by">added by ${escapeHtml(item.added_by)}</div>` : ''}
      </div>
      <select class="dept-select" data-id="${item.id}" title="Change department">
        ${deptOptions}
      </select>
      <div class="item-actions">
        <button class="item-action-btn delete" data-id="${item.id}" title="Delete">&times;</button>
      </div>
    </div>
  `;
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// --- Polling for real-time sync ---
function startPolling() {
  if (pollTimer) clearInterval(pollTimer);
  pollTimer = setInterval(async () => {
    try {
      const data = await fetchJSON(`/api/lists/${LIST_ID}/poll`);
      if (data && data.updated_at !== lastUpdated) {
        lastUpdated = data.updated_at;
        await loadItems();
      }
    } catch {
      // Silently ignore poll errors
    }
  }, POLL_INTERVAL);
}

// --- Start ---
init();
