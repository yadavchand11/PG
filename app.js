const navItems = [
  ['Dashboard', 'layout-dashboard'], ['Tenants', 'users'], ['Buildings', 'building-2'], ['Floors', 'layers'], ['Rooms', 'door-open'], ['Beds', 'bed-double'],
  ['Rent', 'calendar-clock'], ['Payments', 'credit-card'], ['Receipts', 'receipt-text'], ['Visitors', 'contact-round'], ['Complaints', 'message-square-warning'],
  ['Inventory', 'package-check'], ['Laundry', 'shirt'], ['Food', 'utensils'], ['Utilities', 'bolt'], ['Expenses', 'wallet-cards'], ['Staff', 'briefcase-business'],
  ['Reports', 'file-bar-chart'], ['User Management', 'shield-check'], ['Settings', 'settings']
];

const stats = [
  ['Total PG Buildings', '08', 'building-2', '#7c3aed'], ['Total Floors', '32', 'layers', '#6366f1'], ['Total Rooms', '186', 'door-open', '#3b82f6'],
  ['Total Beds', '412', 'bed-double', '#10b981'], ['Occupied Beds', '363', 'user-check', '#14b8a6'], ['Available Beds', '49', 'badge-check', '#22c55e'],
  ['Total Tenants', '358', 'users', '#0ea5e9'], ['Vacant Rooms', '18', 'home', '#f59e0b'], ['Monthly Rent Collection', 'Rs 18.6L', 'indian-rupee', '#7c3aed'],
  ['Pending Rent', 'Rs 2.4L', 'clock-alert', '#fb7185'], ["Today's Collection", 'Rs 86K', 'wallet', '#10b981'], ['Security Deposits', 'Rs 42L', 'landmark', '#6366f1'],
  ['Electricity Due', 'Rs 74K', 'zap', '#f59e0b'], ['Water Charges', 'Rs 31K', 'droplets', '#3b82f6'], ['Food Charges', 'Rs 1.8L', 'utensils', '#ef4444'],
  ['Maintenance Due', 'Rs 46K', 'wrench', '#8b5cf6'], ['Profit', 'Rs 6.9L', 'trending-up', '#10b981'], ['Expenses', 'Rs 3.2L', 'receipt', '#f97316']
];

const moduleContent = {
  Tenants: ['Tenant lifecycle, documents, verification, emergency data, and agreement records.', 'Add Tenant', [['Tenant Operations', ['Add Tenant', 'Edit Tenant', 'Delete Tenant', 'Tenant Profile', 'Photo Upload']], ['Document Vault', ['Aadhaar Upload', 'PAN Upload', 'Driving License', 'Passport', 'Agreement Upload']], ['Verification', ['Police Verification', 'ID Verification', 'Emergency Contact', 'Parent Details']], ['Work Details', ['Office Details', 'Occupation', 'Check-in Date', 'Check-out Date']]]],
  Rooms: ['Building, floor, room, and bed inventory with live cleaning and occupancy state.', 'Create Room', [['Room Structure', ['Building', 'Floor', 'Room', 'Bed Number']], ['Amenities', ['AC / Non AC', 'Attached Bathroom', 'Balcony', 'WiFi']], ['Room Status', ['Occupied', 'Available', 'Maintenance', 'Cleaning Status']], ['Allocation', ['Assign Bed', 'Shift Room', 'Shift Bed', 'Vacate Bed', 'Transfer Tenant']]]],
  Rent: ['Automated due calculations, late fees, rent history, reminders, and receipts.', 'Collect Rent', [['Rent Ledger', ['Monthly Rent', 'Deposit', 'Due Amount', 'Advance Payment', 'Partial Payment']], ['Status Flow', ['Paid Rent', 'Pending Rent', 'Rent History', 'Next Due Date']], ['Automation', ['Auto Due Calculation', 'Late Fee', 'Payment Reminder', 'Receipt Generation']], ['Status Colors', ['Paid', 'Partial', 'Pending']]]],
  Payments: ['Multi-mode payment collection with history, invoices, GST documents, and reconciliation.', 'New Payment', [['Payment Modes', ['Cash', 'UPI', 'Bank Transfer', 'Card', 'Net Banking']], ['Documents', ['Receipt', 'Invoice', 'GST Invoice Optional', 'Payment History']], ['Reconciliation', ['Paid', 'Partial', 'Pending', 'Advance Payment']]]],
  Expenses: ['Track all operational spend and compare it against monthly revenue.', 'Add Expense', [['Utility Spend', ['Electricity Bill', 'Water Bill', 'Internet']], ['Operations', ['Staff Salary', 'Food', 'Maintenance', 'Repairs']], ['Services', ['Cleaning', 'Security', 'Miscellaneous']]]],
  Visitors: ['Gate desk workflows with OTP verification, gate passes, and visitor history.', 'Visitor Entry', [['Gate Register', ['Visitor Entry', 'Visitor Exit', 'Visitor History']], ['Security', ['OTP Verification', 'Gate Pass', 'Emergency Contact']]]],
  Staff: ['Manage staff roles, attendance, salary, and shift assignments.', 'Add Staff', [['Roles', ['Manager', 'Security Guard', 'Cleaner', 'Cook', 'Electrician', 'Housekeeping']], ['Workforce', ['Attendance', 'Salary', 'Shift']]]],
  Complaints: ['Tenant complaint intake, assignment, SLA tracking, and closure.', 'Raise Complaint', [['Workflow', ['Raise Complaint', 'Assign Staff', 'Track Status']], ['Status', ['Completed', 'Pending', 'Maintenance']]]],
  Inventory: ['Asset tracking for every room and common area, including barcode and QR support.', 'Add Item', [['Room Assets', ['Mattress', 'Bed', 'Chair', 'Table', 'Fan', 'AC', 'Cooler', 'Bucket']], ['Shared Assets', ['Furniture', 'Kitchen Items', 'Barcode Support', 'QR Code Support']]]],
  Laundry: ['Collection, delivery, charges, and garment status tracking.', 'New Order', [['Laundry Flow', ['Clothes Collection', 'Delivery', 'Charges', 'Status']]]],
  Food: ['Meal plans, extra food charges, and food attendance tracking.', 'Meal Plan', [['Meals', ['Breakfast', 'Lunch', 'Dinner', 'Meal Plan', 'Extra Charges', 'Attendance']]]],
  Utilities: ['Electricity and water meter readings with consumption and auto billing.', 'Add Reading', [['Utility Billing', ['Electricity Meter Reading', 'Water Meter Reading', 'Unit Consumption', 'Auto Bill Calculation']]]],
  Reports: ['Export operational, financial, tenant, room, utility, and staff reports.', 'Export Report', [['Reports', ['Occupancy Report', 'Monthly Collection', 'Pending Rent', 'Tenant Report', 'Room Report', 'Profit Report']], ['More Reports', ['Expense Report', 'Electricity Report', 'Food Report', 'Staff Report', 'Visitor Report']], ['Export', ['PDF', 'Excel', 'CSV']]]],
  'User Management': ['Role-based permissions for owners, accountants, reception, managers, and staff.', 'Invite User', [['Roles', ['Super Admin', 'Owner', 'Manager', 'Accountant', 'Receptionist', 'Staff', 'Role-Based Permissions']]]],
  Settings: ['Configure PG details, tax, banking, payment gateway, branding, theme, and data backup.', 'Save Settings', [['Configuration', ['PG Information', 'GST', 'Taxes', 'Bank Details', 'Payment Gateway', 'Logo', 'Theme', 'Backup', 'Restore']]]]
};

const fallbackModules = {
  Buildings: ['Building', 'Floors', 'Rooms', 'Beds', 'Owner Assignment'],
  Floors: ['Floor Number', 'Room Count', 'Cleaning Status', 'Maintenance'],
  Beds: ['Bed Number', 'Assign Bed', 'Shift Bed', 'Vacate Bed', 'Available'],
  Receipts: ['Receipt Generation', 'Invoice', 'GST Invoice Optional', 'Payment History']
};

const loginForm = document.getElementById('loginForm');
const loginShell = document.getElementById('loginShell');
const appShell = document.getElementById('appShell');
const sideNav = document.getElementById('sideNav');
const pageTitle = document.getElementById('pageTitle');
const dashboardView = document.getElementById('dashboardView');
const moduleView = document.getElementById('moduleView');
const moduleTitle = document.getElementById('moduleTitle');
const moduleSubtitle = document.getElementById('moduleSubtitle');
const moduleGrid = document.getElementById('moduleGrid');
const moduleAction = document.getElementById('moduleAction');
const sidebar = document.getElementById('sidebar');

function boot() {
  renderNav();
  renderStats();
  renderRentList();
  drawCharts();
  wireEvents();
  if (window.lucide) lucide.createIcons();
}

function wireEvents() {
  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    loginShell.classList.add('is-hidden');
    appShell.classList.remove('is-hidden');
    setTimeout(drawCharts, 40);
    if (window.lucide) lucide.createIcons();
  });
  document.getElementById('themeBtn').addEventListener('click', () => {
    document.body.classList.toggle('dark');
    setTimeout(drawCharts, 60);
  });
  document.getElementById('menuBtn').addEventListener('click', () => sidebar.classList.toggle('open'));
}

function renderNav(active = 'Dashboard') {
  sideNav.innerHTML = navItems.map(([label, icon]) => `<button class="nav-item ${label === active ? 'active' : ''}" data-label="${label}"><i data-lucide="${icon}"></i><span>${label}</span></button>`).join('');
  sideNav.querySelectorAll('.nav-item').forEach((button) => {
    button.addEventListener('click', () => {
      const label = button.dataset.label;
      renderNav(label);
      openView(label);
      sidebar.classList.remove('open');
      if (window.lucide) lucide.createIcons();
    });
  });
}

function openView(label) {
  pageTitle.textContent = label;
  if (label === 'Dashboard') {
    dashboardView.classList.remove('is-hidden');
    moduleView.classList.add('is-hidden');
    setTimeout(drawCharts, 40);
    return;
  }
  dashboardView.classList.add('is-hidden');
  moduleView.classList.remove('is-hidden');
  const data = moduleContent[label] || [`Manage ${label.toLowerCase()} records with enterprise controls, audit-friendly details, and quick actions.`, `Add ${label.replace(/s$/, '')}`, [[`${label} Tools`, fallbackModules[label] || ['Create', 'Edit', 'Track Status', 'Export']]]];
  moduleTitle.textContent = label;
  moduleSubtitle.textContent = data[0];
  moduleAction.innerHTML = `<i data-lucide="plus"></i>${data[1]}`;
  moduleGrid.innerHTML = data[2].map(([title, items], index) => moduleCard(title, items, index)).join('');
}

function moduleCard(title, items, index) {
  const statuses = ['paid', 'partial', 'pending'];
  return `<article class="module-card"><div class="panel-head"><h3>${title}</h3><span class="status ${statuses[index % statuses.length]}">${index === 0 ? 'Active' : index === 1 ? 'Ready' : 'Live'}</span></div><div class="pill-cloud">${items.map((item) => `<span class="pill">${item}</span>`).join('')}</div></article>`;
}

function renderStats() {
  document.getElementById('statsGrid').innerHTML = stats.map(([label, value, icon, color]) => `<article class="stat-card" style="--accent:${color}"><div class="stat-icon"><i data-lucide="${icon}"></i></div><span>${label}</span><strong>${value}</strong></article>`).join('');
}

function renderRentList() {
  const rows = [
    ['Aarav Sharma', 'Room B-203 - due 3 days', 'Rs 18,000', 'pending'],
    ['Meera Joshi', 'Room A-108 - partial paid', 'Rs 7,500', 'partial'],
    ['Rohan Verma', 'Room C-301 - reminder sent', 'Rs 14,000', 'pending'],
    ['Nisha Patel', 'Room D-118 - paid today', 'Rs 16,500', 'paid']
  ];
  document.getElementById('rentList').innerHTML = rows.map(([name, room, amount, status]) => `<div class="rent-row"><div><strong>${name}</strong><small>${room}</small></div><div><strong>${amount}</strong><span class="status ${status}">${status}</span></div></div>`).join('');
}

function drawCharts() {
  drawBarChart('incomeChart', [8.2, 9.4, 11.1, 12.6, 14.8, 18.6], ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']);
  drawDonutChart('roomChart', [363, 49, 18], ['#10b981', '#3b82f6', '#f59e0b']);
  drawLineChart('financeChart', [10.2, 11.6, 12.4, 14.3, 15.2, 18.6], [3.8, 4.1, 3.9, 4.7, 5.2, 3.2], ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']);
}

function prepCanvas(id) {
  const canvas = document.getElementById(id);
  if (!canvas) return null;
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, rect.width * dpr);
  canvas.height = 220 * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, rect.width, 220);
  return { ctx, w: rect.width, h: 220 };
}

function drawBarChart(id, values, labels) {
  const chart = prepCanvas(id);
  if (!chart) return;
  const { ctx, w, h } = chart;
  const max = Math.max(...values) * 1.18;
  const gap = 16;
  const barW = Math.max(18, (w - gap * (values.length + 1)) / values.length);
  values.forEach((value, i) => {
    const x = gap + i * (barW + gap);
    const barH = (value / max) * (h - 48);
    const y = h - 30 - barH;
    const gradient = ctx.createLinearGradient(0, y, 0, h);
    gradient.addColorStop(0, '#7c3aed');
    gradient.addColorStop(1, '#3b82f6');
    roundRect(ctx, x, y, barW, barH, 13, gradient);
    ctx.fillStyle = getMuted();
    ctx.font = '700 12px Inter';
    ctx.textAlign = 'center';
    ctx.fillText(labels[i], x + barW / 2, h - 8);
  });
}

function drawDonutChart(id, values, colors) {
  const chart = prepCanvas(id);
  if (!chart) return;
  const { ctx, w, h } = chart;
  const total = values.reduce((a, b) => a + b, 0);
  const cx = w / 2;
  const cy = h / 2;
  let start = -Math.PI / 2;
  values.forEach((value, i) => {
    const angle = (value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx, cy, Math.min(w, h) * 0.34, start, start + angle);
    ctx.lineWidth = 30;
    ctx.lineCap = 'round';
    ctx.strokeStyle = colors[i];
    ctx.stroke();
    start += angle;
  });
  ctx.fillStyle = getInk();
  ctx.font = '800 28px Inter';
  ctx.textAlign = 'center';
  ctx.fillText('412', cx, cy + 2);
  ctx.fillStyle = getMuted();
  ctx.font = '700 12px Inter';
  ctx.fillText('Total Beds', cx, cy + 26);
}

function drawLineChart(id, revenue, expense, labels) {
  const chart = prepCanvas(id);
  if (!chart) return;
  const { ctx, w, h } = chart;
  const all = [...revenue, ...expense];
  const max = Math.max(...all) * 1.18;
  drawGrid(ctx, w, h);
  plotLine(ctx, revenue, max, w, h, '#10b981');
  plotLine(ctx, expense, max, w, h, '#fb7185');
  ctx.fillStyle = getMuted();
  ctx.font = '700 12px Inter';
  ctx.textAlign = 'center';
  labels.forEach((label, i) => ctx.fillText(label, 24 + i * ((w - 48) / (labels.length - 1)), h - 8));
}

function plotLine(ctx, values, max, w, h, color) {
  ctx.beginPath();
  values.forEach((value, i) => {
    const x = 24 + i * ((w - 48) / (values.length - 1));
    const y = h - 32 - (value / max) * (h - 58);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
}

function drawGrid(ctx, w, h) {
  ctx.strokeStyle = document.body.classList.contains('dark') ? 'rgba(226,232,240,.12)' : 'rgba(100,116,139,.16)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    const y = 20 + i * ((h - 58) / 3);
    ctx.beginPath();
    ctx.moveTo(20, y);
    ctx.lineTo(w - 20, y);
    ctx.stroke();
  }
}

function roundRect(ctx, x, y, width, height, radius, fill) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function getInk() { return getComputedStyle(document.body).getPropertyValue('--ink').trim(); }
function getMuted() { return getComputedStyle(document.body).getPropertyValue('--muted').trim(); }
window.addEventListener('resize', () => window.requestAnimationFrame(drawCharts));
boot();
