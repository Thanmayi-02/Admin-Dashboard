// DOM Elements
const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menuToggle');
const closeSidebar = document.getElementById('closeSidebar');
const mainContent = document.getElementById('mainContent');
const addUserModal = document.getElementById('addUserModal');
const closeModal = document.getElementById('closeModal');
const userForm = document.getElementById('userForm');

// Users Array
let users = [];
let currentPage = 'Dashboard';

// Page Templates
const pages = {
    Dashboard: () => `
        <h1>Dashboard Overview</h1>
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon users">👥</div>
                <div class="stat-details">
                    <h3 id="totalUsers">0</h3>
                    <p>Total Users</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon revenue">💰</div>
                <div class="stat-details">
                    <h3 id="totalRevenue">$0</h3>
                    <p>Total Revenue</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orders">📦</div>
                <div class="stat-details">
                    <h3 id="totalOrders">0</h3>
                    <p>Total Orders</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon performance">📈</div>
                <div class="stat-details">
                    <h3 id="performance">0%</h3>
                    <p>Performance</p>
                </div>
            </div>
        </div>
    `,
    Users: () => `
        <h1>User Management</h1>
        <div class="table-container">
            <div class="table-header">
                <h2>All Users</h2>
                <button class="btn-add" id="addUserBtn">+ Add User</button>
            </div>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody id="userTableBody"></tbody>
            </table>
        </div>
    `,
    Orders: () => `
        <h1>Orders Management</h1>
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon orders">📦</div>
                <div class="stat-details">
                    <h3>${users.length * 15}</h3>
                    <p>Total Orders</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">✅</div>
                <div class="stat-details">
                    <h3>${Math.floor(users.length * 12)}</h3>
                    <p>Completed</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">⏳</div>
                <div class="stat-details">
                    <h3>${Math.floor(users.length * 2)}</h3>
                    <p>Pending</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">❌</div>
                <div class="stat-details">
                    <h3>${Math.floor(users.length * 1)}</h3>
                    <p>Cancelled</p>
                </div>
            </div>
        </div>
        <div class="table-container">
            <div class="table-header">
                <h2>Recent Orders</h2>
            </div>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Product</th>
                        <th>Amount</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td>#1001</td><td>John Doe</td><td>Product A</td><td>$250</td><td><span class="status-badge active">Completed</span></td></tr>
                    <tr><td>#1002</td><td>Jane Smith</td><td>Product B</td><td>$180</td><td><span class="status-badge active">Completed</span></td></tr>
                    <tr><td>#1003</td><td>Mike Johnson</td><td>Product C</td><td>$320</td><td><span class="status-badge inactive">Pending</span></td></tr>
                </tbody>
            </table>
        </div>
    `,
    Revenue: () => `
        <h1>Revenue Analytics</h1>
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon revenue">💰</div>
                <div class="stat-details">
                    <h3>$${(users.length * 1250).toLocaleString()}</h3>
                    <p>Total Revenue</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">📊</div>
                <div class="stat-details">
                    <h3>$${(users.length * 850).toLocaleString()}</h3>
                    <p>This Month</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">📈</div>
                <div class="stat-details">
                    <h3>+${Math.floor(Math.random() * 30 + 10)}%</h3>
                    <p>Growth Rate</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">🎯</div>
                <div class="stat-details">
                    <h3>$${(users.length * 1800).toLocaleString()}</h3>
                    <p>Target</p>
                </div>
            </div>
        </div>
        <div class="info-box">
            <h2>💡 Revenue Insights</h2>
            <p>Your revenue has grown by ${Math.floor(Math.random() * 20 + 15)}% compared to last month. Keep up the great work!</p>
        </div>
    `,
    Settings: () => `
        <h1>Settings</h1>
        <div class="settings-container">
            <div class="settings-section">
                <h2>⚙️ General Settings</h2>
                <div class="setting-item">
                    <label>Site Name:</label>
                    <input type="text" value="Admin Dashboard" />
                </div>
                <div class="setting-item">
                    <label>Email Notifications:</label>
                    <label class="toggle">
                        <input type="checkbox" checked />
                        <span class="slider"></span>
                    </label>
                </div>
                <div class="setting-item">
                    <label>Dark Mode:</label>
                    <label class="toggle">
                        <input type="checkbox" />
                        <span class="slider"></span>
                    </label>
                </div>
            </div>
            <div class="settings-section">
                <h2>🔒 Security Settings</h2>
                <div class="setting-item">
                    <label>Two-Factor Authentication:</label>
                    <label class="toggle">
                        <input type="checkbox" />
                        <span class="slider"></span>
                    </label>
                </div>
                <div class="setting-item">
                    <label>Session Timeout (minutes):</label>
                    <input type="number" value="30" min="5" max="120" />
                </div>
            </div>
            <div class="settings-section">
                <h2>🔔 Notification Preferences</h2>
                <div class="setting-item">
                    <label>New User Registration:</label>
                    <label class="toggle">
                        <input type="checkbox" checked />
                        <span class="slider"></span>
                    </label>
                </div>
                <div class="setting-item">
                    <label>Order Updates:</label>
                    <label class="toggle">
                        <input type="checkbox" checked />
                        <span class="slider"></span>
                    </label>
                </div>
                <div class="setting-item">
                    <label>System Alerts:</label>
                    <label class="toggle">
                        <input type="checkbox" checked />
                        <span class="slider"></span>
                    </label>
                </div>
            </div>
            <button class="btn-save">💾 Save Settings</button>
        </div>
    `
};

// Load Page
function loadPage(pageName) {
    currentPage = pageName;
    mainContent.innerHTML = pages[pageName]();
    
    if (pageName === 'Dashboard') {
        updateStats();
    } else if (pageName === 'Users') {
        renderUsers();
        document.getElementById('addUserBtn').addEventListener('click', openAddUserModal);
    } else if (pageName === 'Settings') {
        const saveBtn = document.querySelector('.btn-save');
        if (saveBtn) {
            saveBtn.addEventListener('click', () => showNotification('Settings saved successfully!'));
        }
    }
}

// Load Users from Local Storage
function loadUsers() {
    const savedUsers = localStorage.getItem('dashboardUsers');
    if (savedUsers) {
        users = JSON.parse(savedUsers);
    } else {
        users = [
            { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
            { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active' },
            { id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'Manager', status: 'Inactive' }
        ];
        saveUsers();
    }
}

// Save Users to Local Storage
function saveUsers() {
    localStorage.setItem('dashboardUsers', JSON.stringify(users));
}

// Generate Unique ID
function generateId() {
    return users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
}

// Add User
function addUser(e) {
    e.preventDefault();
    
    const name = document.getElementById('userName').value.trim();
    const email = document.getElementById('userEmail').value.trim();
    const role = document.getElementById('userRole').value;
    const status = document.getElementById('userStatus').value;
    
    users.push({ id: generateId(), name, email, role, status });
    saveUsers();
    renderUsers();
    closeAddUserModal();
    userForm.reset();
    showNotification('User added successfully!');
}

// Delete User
function deleteUser(id) {
    if (confirm('Are you sure you want to delete this user?')) {
        users = users.filter(u => u.id !== id);
        saveUsers();
        renderUsers();
        showNotification('User deleted successfully!');
    }
}

// Render Users Table
function renderUsers() {
    const tbody = document.getElementById('userTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = users.map(user => `
        <tr>
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.role}</td>
            <td><span class="status-badge ${user.status.toLowerCase()}">${user.status}</span></td>
            <td><button class="btn-delete" onclick="deleteUser(${user.id})">Delete</button></td>
        </tr>
    `).join('');
}

// Update Dashboard Stats
function updateStats() {
    const totalUsersEl = document.getElementById('totalUsers');
    const totalRevenueEl = document.getElementById('totalRevenue');
    const totalOrdersEl = document.getElementById('totalOrders');
    const performanceEl = document.getElementById('performance');
    
    if (totalUsersEl) totalUsersEl.textContent = users.length;
    if (totalRevenueEl) totalRevenueEl.textContent = `$${(users.length * 1250).toLocaleString()}`;
    if (totalOrdersEl) totalOrdersEl.textContent = users.length * 15;
    if (performanceEl) {
        const activeUsers = users.filter(u => u.status === 'Active').length;
        const performance = users.length > 0 ? Math.round((activeUsers / users.length) * 100) : 0;
        performanceEl.textContent = `${performance}%`;
    }
}

// Open Add User Modal
function openAddUserModal() {
    addUserModal.classList.remove('hidden');
}

// Close Add User Modal
function closeAddUserModal() {
    addUserModal.classList.add('hidden');
}

// Toggle Sidebar (Mobile)
function toggleSidebar() {
    sidebar.classList.toggle('active');
}

// Show Notification
function showNotification(message) {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => notification.classList.add('show'), 10);
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Event Listeners
menuToggle.addEventListener('click', toggleSidebar);
closeSidebar.addEventListener('click', toggleSidebar);
closeModal.addEventListener('click', closeAddUserModal);
userForm.addEventListener('submit', addUser);

addUserModal.addEventListener('click', (e) => {
    if (e.target === addUserModal) closeAddUserModal();
});

document.addEventListener('click', (e) => {
    if (window.innerWidth <= 1024 && !sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
        sidebar.classList.remove('active');
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !addUserModal.classList.contains('hidden')) {
        closeAddUserModal();
    }
});

// Sidebar Navigation
const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
        
        const pageName = item.querySelector('.text').textContent;
        loadPage(pageName);
        
        if (window.innerWidth <= 1024) {
            sidebar.classList.remove('active');
        }
    });
});

// Initialize
loadUsers();
loadPage('Dashboard');
