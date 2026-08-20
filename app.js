// Swe Htoo Su (STS) Agricultural Machinery Manufacturing - Core Application Logic

let currentLang = 'my';
let appData = null;
let currentTab = 'dashboard';
let chartInstances = {};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  setupEventListeners();
  applyLanguage(currentLang);
  checkAuthSession();
  switchTab('dashboard');
  renderAllViews();
});

function loadData() {
  appData = STSStorage.get();
}

function saveData() {
  STSStorage.save(appData);
}

// Format Currency
function formatMoney(amount) {
  if (isNaN(amount) || amount === null || amount === undefined) amount = 0;
  return new Intl.NumberFormat('en-US').format(Math.round(amount)) + " " + (currentLang === 'my' ? 'ကျပ်' : 'MMK');
}

function formatNumber(num) {
  if (isNaN(num) || num === null || num === undefined) num = 0;
  return new Intl.NumberFormat('en-US').format(num);
}

// Set up UI Event Listeners
function setupEventListeners() {
  // Navigation
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const tab = item.dataset.tab;
      if (tab) switchTab(tab);
    });
  });

  // Language Switch
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      applyLanguage(lang);
    });
  });

  // Theme Toggle
  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isDark = document.body.getAttribute('data-theme') === 'dark';
      document.body.setAttribute('data-theme', isDark ? 'light' : 'dark');
      themeBtn.innerHTML = isDark ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
    });
  }

  // Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggleBtn');
  const sidebar = document.querySelector('.app-sidebar');
  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  }

  // Global Search
  const searchInput = document.getElementById('globalSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      handleGlobalSearch(e.target.value.trim().toLowerCase());
    });
  }
}

// Switch Active Navigation Tab
function switchTab(tabId) {
  currentTab = tabId;
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.tab === tabId);
  });

  document.querySelectorAll('.tab-view').forEach(view => {
    view.classList.toggle('active', view.id === `view-${tabId}`);
  });

  // Update Page Header
  const titleMap = {
    dashboard: translations[currentLang].navDashboard,
    finance: translations[currentLang].navFinance,
    manufacturing: translations[currentLang].navManufacturing,
    inventory: translations[currentLang].navInventory,
    sales: translations[currentLang].navSales,
    customers: translations[currentLang].navCustomers,
    payroll: translations[currentLang].navPayroll,
    reports: translations[currentLang].navReports,
    settings: translations[currentLang].navSettings
  };

  const headerTitle = document.getElementById('currentPageTitle');
  if (headerTitle) headerTitle.textContent = titleMap[tabId] || titleMap.dashboard;

  // Refresh Specific Views
  if (tabId === 'dashboard') {
    renderDashboard();
  } else if (tabId === 'finance') {
    renderFinance();
  } else if (tabId === 'manufacturing') {
    renderManufacturing();
  } else if (tabId === 'inventory') {
    renderInventory();
  } else if (tabId === 'sales') {
    renderSales();
  } else if (tabId === 'customers') {
    renderCustomers();
  } else if (tabId === 'payroll') {
    renderPayroll();
  } else if (tabId === 'reports') {
    renderReports();
  } else if (tabId === 'settings') {
    renderSettings();
  }

  // Close mobile sidebar if open
  const sidebar = document.querySelector('.app-sidebar');
  if (sidebar && window.innerWidth <= 900) {
    sidebar.classList.remove('open');
  }
}

// Apply Language
function applyLanguage(lang) {
  currentLang = lang;
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  const t = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key]) {
      if (el.tagName === 'INPUT' && el.getAttribute('placeholder')) {
        el.placeholder = t[key];
      } else {
        el.textContent = t[key];
      }
    }
  });

  renderAllViews();
}

function renderAllViews() {
  renderDashboard();
  renderFinance();
  renderManufacturing();
  renderInventory();
  renderSales();
  renderCustomers();
  renderPayroll();
  renderReports();
}

// ==================== 1. DASHBOARD VIEW ====================
function renderDashboard() {
  const t = translations[currentLang];

  // Calculate Totals
  const totalRevenue = appData.transactions
    .filter(x => x.type === 'Income')
    .reduce((acc, cur) => acc + cur.amount, 0);

  const totalExpense = appData.transactions
    .filter(x => x.type === 'Expense')
    .reduce((acc, cur) => acc + cur.amount, 0);

  const netProfit = totalRevenue - totalExpense;

  const totalReceivables = appData.customers
    .reduce((acc, cur) => acc + (cur.outstandingDebt || 0), 0);

  const totalCashBank = appData.bankAccounts
    .reduce((acc, cur) => acc + cur.balance, 0);

  const activeBatches = appData.productionBatches
    .filter(x => x.status === 'In Progress').length;

  const lowStockCount = appData.rawMaterials
    .filter(x => x.currentStock <= x.reorderLevel).length;

  // Update KPI Elements
  document.getElementById('dashTotalRevenue').textContent = formatMoney(totalRevenue);
  document.getElementById('dashTotalExpense').textContent = formatMoney(totalExpense);
  document.getElementById('dashNetProfit').textContent = formatMoney(netProfit);
  document.getElementById('dashNetProfit').className = `kpi-value ${netProfit >= 0 ? 'amount-income' : 'amount-expense'}`;
  document.getElementById('dashReceivables').textContent = formatMoney(totalReceivables);
  document.getElementById('dashCashBalance').textContent = formatMoney(totalCashBank);
  document.getElementById('dashActiveBatches').textContent = activeBatches + (currentLang === 'my' ? ' သုတ်' : ' Batches');
  document.getElementById('dashLowStock').textContent = lowStockCount + (currentLang === 'my' ? ' မျိုး' : ' Items');

  // Render Recent Transactions Table
  const recentTxBody = document.getElementById('dashRecentTxTableBody');
  if (recentTxBody) {
    const recent = [...appData.transactions].reverse().slice(0, 5);
    recentTxBody.innerHTML = recent.map(tx => `
      <tr>
        <td><strong>${tx.date}</strong></td>
        <td><span class="badge ${tx.type === 'Income' ? 'badge-success' : 'badge-danger'}">${tx.type === 'Income' ? (currentLang === 'my' ? 'ဝင်ငွေ' : 'Income') : (currentLang === 'my' ? 'အသုံးစရိတ်' : 'Expense')}</span></td>
        <td>${currentLang === 'my' && tx.categoryMy ? tx.categoryMy : tx.category}</td>
        <td>${tx.description}</td>
        <td class="${tx.type === 'Income' ? 'amount-income' : 'amount-expense'}">${tx.type === 'Income' ? '+' : '-'}${formatMoney(tx.amount)}</td>
      </tr>
    `).join('');
  }

  // Render Active Production Table
  const prodBody = document.getElementById('dashActiveProdTableBody');
  if (prodBody) {
    const activeList = appData.productionBatches.slice(0, 4);
    prodBody.innerHTML = activeList.map(b => `
      <tr>
        <td><strong>${b.id}</strong></td>
        <td>${b.modelName}</td>
        <td><span class="badge badge-info">${b.quantity} စီး (Units)</span></td>
        <td><span class="badge ${b.status === 'Completed' ? 'badge-success' : 'badge-warning'}">${b.status}</span></td>
        <td><strong>${formatMoney(b.unitCost)}</strong> / စီး</td>
      </tr>
    `).join('');
  }

  // Render Charts
  initDashboardCharts();
}

function initDashboardCharts() {
  if (typeof Chart === 'undefined') return;

  // 1. Revenue vs Expense Chart
  const revExpCtx = document.getElementById('chartRevenueExpense');
  if (revExpCtx) {
    if (chartInstances.revExp) chartInstances.revExp.destroy();

    // Sample monthly trend data
    const months = currentLang === 'my'
      ? ['မေ', 'ဇွန်', 'ဇူလိုင်', 'သြဂုတ်', 'စက်တင်ဘာ (ခန့်မှန်း)', 'အောက်တိုဘာ (ခန့်မှန်း)']
      : ['May', 'Jun', 'Jul', 'Aug', 'Sep (Est)', 'Oct (Est)'];

    chartInstances.revExp = new Chart(revExpCtx, {
      type: 'bar',
      data: {
        labels: months,
        datasets: [
          {
            label: currentLang === 'my' ? 'ဝင်ငွေ (Revenue)' : 'Revenue',
            data: [32000000, 45000000, 52000000, 62100000, 58000000, 70000000],
            backgroundColor: '#0d9488',
            borderRadius: 6
          },
          {
            label: currentLang === 'my' ? 'အသုံးစရိတ် (Expenses)' : 'Expenses',
            data: [21000000, 28000000, 31000000, 18520000, 25000000, 30000000],
            backgroundColor: '#ef4444',
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top' },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.dataset.label}: ${formatMoney(ctx.raw)}`
            }
          }
        },
        scales: {
          y: {
            ticks: {
              callback: (v) => (v / 1000000) + ' M'
            }
          }
        }
      }
    });
  }

  // 2. Sales by Machinery Category
  const catCtx = document.getElementById('chartMachinerySales');
  if (catCtx) {
    if (chartInstances.machinery) chartInstances.machinery.destroy();
    chartInstances.machinery = new Chart(catCtx, {
      type: 'doughnut',
      data: {
        labels: currentLang === 'my'
          ? ['ရိတ်သိမ်းခြွေလှေ့စက်', 'လက်တွန်းထွန်စက်', 'အစေ့ချစက်', 'သီးနှံခြွေလှေ့စက်']
          : ['Combine Harvester', 'Power Tiller', 'Precision Seeder', 'Thresher'],
        datasets: [{
          data: [55500000, 12600000, 2800000, 3600000],
          backgroundColor: ['#0f766e', '#0d9488', '#d97706', '#3b82f6']
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom' }
        }
      }
    });
  }
}

// ==================== 2. FINANCE VIEW ====================
function renderFinance() {
  // Render Bank Accounts
  const bankGrid = document.getElementById('financeBankGrid');
  if (bankGrid) {
    bankGrid.innerHTML = appData.bankAccounts.map(acc => {
      let cardClass = 'card-cash';
      if (acc.name.includes('KBZ Bank')) cardClass = 'card-kbz';
      else if (acc.name.includes('KBZPay')) cardClass = 'card-kpay';
      else if (acc.name.includes('AYA')) cardClass = 'card-aya';
      else if (acc.name.includes('CB')) cardClass = 'card-cb';

      return `
        <div class="bank-card ${cardClass}">
          <div class="bank-card-header">
            <span class="bank-card-title">${acc.name}</span>
            <i class="fa-solid fa-building-columns"></i>
          </div>
          <div class="bank-card-number">${acc.accNo}</div>
          <div class="bank-card-balance">${formatMoney(acc.balance)}</div>
        </div>
      `;
    }).join('');
  }

  // Render Transactions Table
  const filterType = document.getElementById('txFilterType') ? document.getElementById('txFilterType').value : 'All';
  const tableBody = document.getElementById('financeTxTableBody');
  if (tableBody) {
    let filtered = [...appData.transactions].reverse();
    if (filterType !== 'All') {
      filtered = filtered.filter(x => x.type === filterType);
    }

    tableBody.innerHTML = filtered.map(tx => `
      <tr>
        <td><strong>${tx.date}</strong></td>
        <td><span class="badge ${tx.type === 'Income' ? 'badge-success' : 'badge-danger'}">${tx.type === 'Income' ? (currentLang === 'my' ? 'ဝင်ငွေ' : 'Income') : (currentLang === 'my' ? 'အသုံးစရိတ်' : 'Expense')}</span></td>
        <td>${currentLang === 'my' && tx.categoryMy ? tx.categoryMy : tx.category}</td>
        <td>${tx.description}</td>
        <td><span class="badge badge-info">${tx.accountName}</span></td>
        <td class="${tx.type === 'Income' ? 'amount-income' : 'amount-expense'}">${tx.type === 'Income' ? '+' : '-'}${formatMoney(tx.amount)}</td>
        <td>
          <button class="btn-action-icon danger" onclick="deleteTransaction('${tx.id}')" title="${translations[currentLang].btnDelete}">
            <i class="fa-solid fa-trash"></i>
          </button>
        </td>
      </tr>
    `).join('');
  }
}

function openAddTransactionModal(type) {
  const modal = document.getElementById('modalTransaction');
  if (!modal) return;

  document.getElementById('txModalTitle').textContent = type === 'Income' ? translations[currentLang].btnAddIncome : translations[currentLang].btnAddExpense;
  document.getElementById('txTypeInput').value = type;
  document.getElementById('txDateInput').value = new Date().toISOString().slice(0, 10);

  // Populate Bank Accounts
  const accSelect = document.getElementById('txAccountSelect');
  accSelect.innerHTML = appData.bankAccounts.map(a => `<option value="${a.id}">${a.name} (${formatMoney(a.balance)})</option>`).join('');

  // Populate Categories
  const catSelect = document.getElementById('txCategorySelect');
  if (type === 'Income') {
    catSelect.innerHTML = `
      <option value="Machinery Sales">စက်ပစ္စည်း ရောင်းရငွေ (Machinery Sales)</option>
      <option value="Maintenance Service">ပြုပြင်ထိန်းသိမ်း ဝန်ဆောင်မှုခ (Repair Service)</option>
      <option value="Spare Parts Sales">အပိုပစ္စည်း ရောင်းရငွေ (Spare Parts Sales)</option>
      <option value="Debt Collection">အကြွေးကောက်ခံရငွေ (Debt Payment Received)</option>
      <option value="Other Income">အခြား ဝင်ငွေ (Other Revenue)</option>
    `;
  } else {
    catSelect.innerHTML = `
      <option value="Raw Material Purchase">ကုန်ကြမ်း သံထည်ဝယ်ယူမှု (Raw Steel Purchase)</option>
      <option value="Engine & Machinery Parts">ဒီဇယ်အင်ဂျင်/ဂီယာ ဝယ်ယူစရိတ် (Engine & Gears)</option>
      <option value="Factory Labor & Wages">စက်ရုံ ဝရိန်/လုပ်အားခ (Factory Labor & Wages)</option>
      <option value="Factory Utilities">လျှပ်စစ်မီတာနှင့် လောင်စာဆီ (Electricity & Fuel)</option>
      <option value="Factory Maintenance">စက်ယန္တရား ပြုပြင်ထိန်းသိမ်းစရိတ် (Maintenance)</option>
      <option value="Transportation & Logistic">သယ်ယူပို့ဆောင်စရိတ် (Logistics)</option>
      <option value="General & Admin">အထွေထွေ အုပ်ချုပ်မှုစရိတ် (General Admin)</option>
    `;
  }

  modal.classList.add('active');
}

function saveTransactionFromModal(e) {
  e.preventDefault();
  const type = document.getElementById('txTypeInput').value;
  const date = document.getElementById('txDateInput').value;
  const catVal = document.getElementById('txCategorySelect').value;
  const catText = document.getElementById('txCategorySelect').selectedOptions[0].text;
  const desc = document.getElementById('txDescInput').value;
  const amount = parseFloat(document.getElementById('txAmountInput').value) || 0;
  const accId = document.getElementById('txAccountSelect').value;
  const account = appData.bankAccounts.find(a => a.id === accId);

  if (!amount || amount <= 0) {
    showToast("ကျေးဇူးပြု၍ ငွေပမာဏ မှန်ကန်စွာ ထည့်သွင်းပါ", "danger");
    return;
  }

  // Update Account Balance
  if (type === 'Income') {
    account.balance += amount;
  } else {
    if (account.balance < amount) {
      if (!confirm("သတိပေးချက်- ငွေစာရင်းတွင် လက်ကျန်ငွေထက် ပိုမိုသုံးစွဲနေပါသည်။ ဆက်လက်လုပ်ဆောင်မည်လား?")) {
        return;
      }
    }
    account.balance -= amount;
  }

  const newTx = {
    id: "TX-" + Date.now().toString().slice(-6),
    date,
    type,
    category: catVal,
    categoryMy: catText.split(' (')[0],
    description: desc,
    accountId: accId,
    accountName: account.name,
    amount: amount,
    reference: "MANUAL-" + new Date().getTime().toString().slice(-4)
  };

  appData.transactions.push(newTx);
  saveData();
  closeModal('modalTransaction');
  renderAllViews();
  showToast(type === 'Income' ? "ဝင်ငွေစာရင်း သိမ်းဆည်းပြီးပါပြီ" : "အသုံးစရိတ်စာရင်း သိမ်းဆည်းပြီးပါပြီ", "success");
}

function deleteTransaction(id) {
  if (!confirm("ဤငွေစာရင်း လှုပ်ရှားမှုကို ဖျက်ပစ်ရန် သေချာပါသလား?")) return;
  const idx = appData.transactions.findIndex(x => x.id === id);
  if (idx > -1) {
    const tx = appData.transactions[idx];
    // Revert account balance
    const acc = appData.bankAccounts.find(a => a.id === tx.accountId);
    if (acc) {
      if (tx.type === 'Income') acc.balance -= tx.amount;
      else acc.balance += tx.amount;
    }
    appData.transactions.splice(idx, 1);
    saveData();
    renderAllViews();
    showToast("ဖျက်ပစ်ပြီးပါပြီ", "success");
  }
}

// ==================== 3. MANUFACTURING & BOM COSTING VIEW ====================
function renderManufacturing() {
  const container = document.getElementById('mfgBatchListContainer');
  if (!container) return;

  container.innerHTML = appData.productionBatches.map(b => {
    let statusBadge = 'badge-warning';
    if (b.status === 'Completed') statusBadge = 'badge-success';
    else if (b.status === 'Cancelled') statusBadge = 'badge-danger';

    return `
      <div class="batch-card">
        <div class="batch-header">
          <div>
            <span class="badge badge-info" style="margin-bottom: 6px;">${b.id}</span>
            <h3 style="font-size: 18px; font-weight: 700; color: var(--text-main);">${b.modelName}</h3>
            <span style="font-size: 13px; color: var(--text-muted);"><i class="fa-regular fa-calendar"></i> ${b.startDate} မှ ${b.endDate} အထိ</span>
          </div>
          <div style="text-align: right;">
            <span class="badge ${statusBadge}" style="font-size: 13px; padding: 6px 12px;">${b.status}</span>
            <div style="font-size: 14px; font-weight: 700; margin-top: 6px;">အရေအတွက်: ${b.quantity} စီး</div>
          </div>
        </div>

        <p style="font-size: 13px; color: var(--text-muted); margin-bottom: 12px;"><i class="fa-solid fa-circle-info"></i> ${b.notes || ''}</p>

        <div class="batch-cost-breakdown">
          <div class="cost-item">
            <span class="cost-label">${translations[currentLang].totalMaterialCost}</span>
            <span class="cost-val">${formatMoney(b.materialCost)}</span>
          </div>
          <div class="cost-item">
            <span class="cost-label">${translations[currentLang].totalLaborCost}</span>
            <span class="cost-val">${formatMoney(b.laborCost)}</span>
          </div>
          <div class="cost-item">
            <span class="cost-label">${translations[currentLang].totalOverheadCost}</span>
            <span class="cost-val">${formatMoney(b.overheadCost)}</span>
          </div>
          <div class="cost-item" style="border-left: 2px solid var(--primary); padding-left: 10px;">
            <span class="cost-label" style="color: var(--primary); font-weight: 600;">${translations[currentLang].unitCost}</span>
            <span class="cost-val" style="color: var(--primary); font-size: 16px;">${formatMoney(b.unitCost)} / စီး</span>
          </div>
          <div class="cost-item">
            <span class="cost-label" style="color: var(--accent-gold);">${translations[currentLang].suggestedPrice}</span>
            <span class="cost-val" style="color: var(--accent-gold); font-size: 16px;">${formatMoney(b.suggestedUnitPrice)}</span>
          </div>
        </div>

        <div style="margin-top: 14px; display: flex; justify-content: flex-end; gap: 10px;">
          ${b.status === 'In Progress' ? `
            <button class="btn btn-primary" style="padding: 6px 14px; font-size: 13px;" onclick="completeProductionBatch('${b.id}')">
              <i class="fa-solid fa-check-double"></i> ထုတ်လုပ်မှု အောင်မြင်စွာပြီးစီးကြောင်း မှတ်တမ်းတင်မည်
            </button>
          ` : ''}
          <button class="btn btn-secondary" style="padding: 6px 14px; font-size: 13px;" onclick="showBatchCostSheet('${b.id}')">
            <i class="fa-solid fa-file-invoice-dollar"></i> ကုန်ကျစရိတ် စာရွက်ကြည့်မည်
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function openNewBatchModal() {
  const modal = document.getElementById('modalNewBatch');
  if (!modal) return;

  const modelSelect = document.getElementById('batchModelSelect');
  modelSelect.innerHTML = appData.machineModels.map(m => `<option value="${m.id}">${m.name} (လက်ရှိသိုလှောင်ရုံလက်ကျန်: ${m.stockCount} စီး)</option>`).join('');

  document.getElementById('batchStartDateInput').value = new Date().toISOString().slice(0, 10);
  const future = new Date();
  future.setDate(future.getDate() + 15);
  document.getElementById('batchEndDateInput').value = future.toISOString().slice(0, 10);

  updateBatchCostPreview();
  modal.classList.add('active');
}

function updateBatchCostPreview() {
  const modelId = document.getElementById('batchModelSelect').value;
  const qty = parseInt(document.getElementById('batchQtyInput').value) || 1;
  const model = appData.machineModels.find(m => m.id === modelId);

  if (!model) return;

  let matCostPerUnit = 0;
  model.defaultBom.forEach(item => {
    const rm = appData.rawMaterials.find(r => r.id === item.rawMaterialId);
    if (rm) {
      matCostPerUnit += (rm.unitCost * item.qty);
    }
  });

  const totalMat = matCostPerUnit * qty;
  const totalLabor = model.laborCostPerUnit * qty;
  const totalOverhead = model.overheadCostPerUnit * qty;
  const totalCost = totalMat + totalLabor + totalOverhead;
  const unitCost = totalCost / qty;

  document.getElementById('previewMatCost').textContent = formatMoney(totalMat);
  document.getElementById('previewLaborCost').textContent = formatMoney(totalLabor);
  document.getElementById('previewOverheadCost').textContent = formatMoney(totalOverhead);
  document.getElementById('previewTotalCost').textContent = formatMoney(totalCost);
  document.getElementById('previewUnitCost').textContent = formatMoney(unitCost);
  document.getElementById('previewSuggestedPrice').textContent = formatMoney(model.suggestedPrice);
}

function saveNewBatch(e) {
  e.preventDefault();
  const modelId = document.getElementById('batchModelSelect').value;
  const qty = parseInt(document.getElementById('batchQtyInput').value) || 1;
  const startDate = document.getElementById('batchStartDateInput').value;
  const endDate = document.getElementById('batchEndDateInput').value;
  const notes = document.getElementById('batchNotesInput').value;
  const model = appData.machineModels.find(m => m.id === modelId);

  if (!model || qty <= 0) return;

  // Deduct Raw Materials from Stock
  let canFulfill = true;
  let missingItems = [];
  model.defaultBom.forEach(bItem => {
    const rm = appData.rawMaterials.find(r => r.id === bItem.rawMaterialId);
    const requiredQty = bItem.qty * qty;
    if (!rm || rm.currentStock < requiredQty) {
      canFulfill = false;
      missingItems.push(`${rm ? rm.name : 'Unknown'} (လိုအပ်ချက်: ${requiredQty}, လက်ကျန်: ${rm ? rm.currentStock : 0})`);
    }
  });

  if (!canFulfill) {
    alert("သတိပေးချက်: ကုန်ကြမ်းလက်ကျန် မလုံလောက်ပါ!\n" + missingItems.join("\n") + "\n\nကျေးဇူးပြု၍ ကုန်ကြမ်းများ အရင်ဖြည့်တင်းပါ။");
    return;
  }

  // Deduct stock
  let matCostPerUnit = 0;
  model.defaultBom.forEach(bItem => {
    const rm = appData.rawMaterials.find(r => r.id === bItem.rawMaterialId);
    if (rm) {
      rm.currentStock -= (bItem.qty * qty);
      matCostPerUnit += (rm.unitCost * bItem.qty);
    }
  });

  const totalMat = matCostPerUnit * qty;
  const totalLabor = model.laborCostPerUnit * qty;
  const totalOverhead = model.overheadCostPerUnit * qty;
  const totalCost = totalMat + totalLabor + totalOverhead;
  const unitCost = totalCost / qty;

  const newBatch = {
    id: "BAT-" + new Date().getFullYear() + "-" + (appData.productionBatches.length + 1).toString().padStart(2, '0'),
    modelId: model.id,
    modelName: model.name,
    quantity: qty,
    startDate,
    endDate,
    status: "In Progress",
    materialCost: totalMat,
    laborCost: totalLabor,
    overheadCost: totalOverhead,
    totalCost: totalCost,
    unitCost: unitCost,
    suggestedUnitPrice: model.suggestedPrice,
    notes: notes || `စက်ပစ္စည်း ${qty} စီး စတင်ထုတ်လုပ်ခြင်း။`
  };

  appData.productionBatches.unshift(newBatch);
  saveData();
  closeModal('modalNewBatch');
  renderAllViews();
  showToast("ထုတ်လုပ်မှုအသုတ်သစ် စတင်ပြီး ကုန်ကြမ်းလက်ကျန်များ နှုတ်ယူပြီးပါပြီ", "success");
}

function completeProductionBatch(batchId) {
  const batch = appData.productionBatches.find(b => b.id === batchId);
  if (!batch) return;

  if (confirm(`အသုတ် ${batch.id} (${batch.modelName} ${batch.quantity} စီး) ထုတ်လုပ်မှုပြီးစီးကြောင်း အတည်ပြုပြီး ကုန်ချောသိုလှောင်ရုံသို့ သွင်းမည်လား?`)) {
    batch.status = "Completed";
    const model = appData.machineModels.find(m => m.id === batch.modelId);
    if (model) {
      model.stockCount += batch.quantity;
    }
    saveData();
    renderAllViews();
    showToast(`ကုန်ချောစက်ပစ္စည်း ${batch.quantity} စီး သိုလှောင်ရုံသို့ ပေါင်းထည့်ပြီးပါပြီ!`, "success");
  }
}

function showBatchCostSheet(batchId) {
  const batch = appData.productionBatches.find(b => b.id === batchId);
  if (!batch) return;
  alert(`=== ${batch.id} ကုန်ကျစရိတ် အစီရင်ခံစာ ===\nစက်ပစ္စည်း: ${batch.modelName}\nအရေအတွက်: ${batch.quantity} စီး\n\n- ကုန်ကြမ်းစရိတ် စုစုပေါင်း: ${formatMoney(batch.materialCost)}\n- လုပ်အားခ စုစုပေါင်း: ${formatMoney(batch.laborCost)}\n- စက်ရုံလည်ပတ်စရိတ်: ${formatMoney(batch.overheadCost)}\n-----------------------------\nစုစုပေါင်း ထုတ်လုပ်မှုကုန်ကျစရိတ်: ${formatMoney(batch.totalCost)}\nစက်တစ်စီး ကုန်ကျစရိတ် (Unit Cost): ${formatMoney(batch.unitCost)}\nအကြံပြုရောင်းဈေး: ${formatMoney(batch.suggestedUnitPrice)}`);
}

// ==================== 4. INVENTORY VIEW ====================
function renderInventory() {
  // Raw Materials Table
  const rmTableBody = document.getElementById('inventoryRawTableBody');
  if (rmTableBody) {
    rmTableBody.innerHTML = appData.rawMaterials.map(rm => {
      const isLow = rm.currentStock <= rm.reorderLevel;
      const valuation = rm.currentStock * rm.unitCost;
      return `
        <tr>
          <td><strong>${rm.code}</strong></td>
          <td><strong>${rm.name}</strong></td>
          <td><span class="badge badge-info">${rm.category}</span></td>
          <td><strong>${rm.currentStock}</strong> ${rm.unit}</td>
          <td>${formatMoney(rm.unitCost)}</td>
          <td><strong>${formatMoney(valuation)}</strong></td>
          <td>
            <span class="badge ${isLow ? 'badge-danger' : 'badge-success'}">
              ${isLow ? (currentLang === 'my' ? 'လက်ကျန်နည်း' : 'Low Stock') : (currentLang === 'my' ? 'လုံလောက်' : 'Sufficient')}
            </span>
          </td>
          <td>
            <button class="btn btn-secondary" style="padding: 4px 8px; font-size: 12px;" onclick="restockItemPrompt('${rm.id}')">
              <i class="fa-solid fa-plus"></i> လက်ကျန်ဖြည့်
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  // Finished Goods Machinery Table
  const fgTableBody = document.getElementById('inventoryFinishedTableBody');
  if (fgTableBody) {
    fgTableBody.innerHTML = appData.machineModels.map(m => {
      const totalVal = m.stockCount * m.suggestedPrice;
      return `
        <tr>
          <td><strong>${m.code}</strong></td>
          <td><strong>${m.name}</strong></td>
          <td>${m.category}</td>
          <td><span class="badge badge-primary" style="font-size: 14px;">${m.stockCount} စီး</span></td>
          <td><strong>${formatMoney(m.suggestedPrice)}</strong></td>
          <td><strong>${formatMoney(totalVal)}</strong></td>
          <td>
            <button class="btn btn-primary" style="padding: 4px 10px; font-size: 12px;" onclick="openSaleModalWithModel('${m.id}')">
              <i class="fa-solid fa-cart-shopping"></i> ရောင်းချမည်
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }
}

function restockItemPrompt(rmId) {
  const rm = appData.rawMaterials.find(r => r.id === rmId);
  if (!rm) return;
  const addQtyStr = prompt(`${rm.name} အတွက် ဖြည့်တင်းလိုသော အရေအတွက် ရိုက်ထည့်ပါ:`, "10");
  if (!addQtyStr) return;
  const addQty = parseInt(addQtyStr);
  if (isNaN(addQty) || addQty <= 0) return;

  rm.currentStock += addQty;
  saveData();
  renderAllViews();
  showToast(`${rm.name} ပစ္စည်းလက်ကျန် ${addQty} ${rm.unit} ဖြည့်သွင်းပြီးပါပြီ`, "success");
}

function openAddRawMaterialModal() {
  const modal = document.getElementById('modalAddRawMaterial');
  if (!modal) return;
  modal.classList.add('active');
}

function saveRawMaterial(e) {
  e.preventDefault();
  const name = document.getElementById('rmNameInput').value;
  const category = document.getElementById('rmCategoryInput').value;
  const unit = document.getElementById('rmUnitInput').value;
  const stock = parseInt(document.getElementById('rmStockInput').value) || 0;
  const cost = parseFloat(document.getElementById('rmCostInput').value) || 0;
  const reorder = parseInt(document.getElementById('rmReorderInput').value) || 5;

  const newRm = {
    id: "RM-" + (100 + appData.rawMaterials.length + 1),
    code: "RM-" + category.slice(0, 3).toUpperCase() + "-" + (appData.rawMaterials.length + 1).toString().padStart(2, '0'),
    name,
    category,
    unit,
    currentStock: stock,
    unitCost: cost,
    reorderLevel: reorder
  };

  appData.rawMaterials.push(newRm);
  saveData();
  closeModal('modalAddRawMaterial');
  renderAllViews();
  showToast("ကုန်ကြမ်းပစ္စည်းအသစ် သိမ်းဆည်းပြီးပါပြီ", "success");
}

// ==================== 5. SALES & INVOICING VIEW ====================
function renderSales() {
  const tableBody = document.getElementById('salesInvoiceTableBody');
  if (!tableBody) return;

  tableBody.innerHTML = [...appData.salesInvoices].reverse().map(inv => {
    let payBadge = 'badge-success';
    if (inv.status === 'Partial') payBadge = 'badge-warning';
    else if (inv.status === 'Unpaid') payBadge = 'badge-danger';

    return `
      <tr>
        <td><strong>${inv.invoiceNo}</strong></td>
        <td>${inv.date}</td>
        <td><strong>${inv.customerName}</strong></td>
        <td>
          ${inv.items.map(i => `<div style="font-size: 12.5px;">• ${i.modelName} (x${i.qty})</div>`).join('')}
        </td>
        <td><strong>${formatMoney(inv.grandTotal)}</strong></td>
        <td class="amount-income">${formatMoney(inv.paidAmount)}</td>
        <td class="${inv.dueAmount > 0 ? 'amount-expense' : 'amount-neutral'}"><strong>${formatMoney(inv.dueAmount)}</strong></td>
        <td><span class="badge ${payBadge}">${inv.paymentType} (${inv.status})</span></td>
        <td>
          <button class="btn btn-outline" style="padding: 4px 8px; font-size: 12px;" onclick="printVoucherModal('${inv.id}')" title="ပရင့်ထုတ်မည်">
            <i class="fa-solid fa-print"></i> ဘောက်ချာ
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

function openNewSaleModal() {
  const modal = document.getElementById('modalNewSale');
  if (!modal) return;

  document.getElementById('saleDateInput').value = new Date().toISOString().slice(0, 10);

  // Populate Customer Select
  const custSelect = document.getElementById('saleCustomerSelect');
  custSelect.innerHTML = `<option value="">-- ဖောက်သည် ရွေးချယ်ပါ --</option>` + appData.customers.map(c => `<option value="${c.id}">${c.name} (${c.address})</option>`).join('');

  // Populate Machine Model Select
  const modelSelect = document.getElementById('saleModelSelect');
  modelSelect.innerHTML = appData.machineModels.map(m => `<option value="${m.id}" data-price="${m.suggestedPrice}">${m.name} - ${formatMoney(m.suggestedPrice)} (လက်ကျန်: ${m.stockCount} စီး)</option>`).join('');

  // Populate Accounts
  const accSelect = document.getElementById('saleAccountSelect');
  accSelect.innerHTML = appData.bankAccounts.map(a => `<option value="${a.id}">${a.name}</option>`).join('');

  updateSalePriceCalculation();
  modal.classList.add('active');
}

function openSaleModalWithModel(modelId) {
  openNewSaleModal();
  const modelSelect = document.getElementById('saleModelSelect');
  if (modelSelect) {
    modelSelect.value = modelId;
    updateSalePriceCalculation();
  }
}

function updateSalePriceCalculation() {
  const modelSelect = document.getElementById('saleModelSelect');
  const selectedOpt = modelSelect.selectedOptions[0];
  const unitPrice = selectedOpt ? parseFloat(selectedOpt.dataset.price) || 0 : 0;
  const qty = parseInt(document.getElementById('saleQtyInput').value) || 1;
  const discount = parseFloat(document.getElementById('saleDiscountInput').value) || 0;

  const total = (unitPrice * qty) - discount;
  document.getElementById('saleTotalAmountDisplay').textContent = formatMoney(total);

  const payType = document.getElementById('salePaymentTypeSelect').value;
  const paidInput = document.getElementById('salePaidAmountInput');

  if (payType === 'Cash') {
    paidInput.value = total;
    paidInput.readOnly = true;
  } else if (payType === 'Credit') {
    paidInput.value = 0;
    paidInput.readOnly = true;
  } else {
    paidInput.readOnly = false;
    if (!paidInput.value || parseFloat(paidInput.value) > total) {
      paidInput.value = total / 2; // Default half downpayment
    }
  }

  const paid = parseFloat(paidInput.value) || 0;
  const due = Math.max(0, total - paid);
  document.getElementById('saleDueAmountDisplay').textContent = formatMoney(due);
}

function saveNewSale(e) {
  e.preventDefault();
  const date = document.getElementById('saleDateInput').value;
  const custId = document.getElementById('saleCustomerSelect').value;
  const modelId = document.getElementById('saleModelSelect').value;
  const qty = parseInt(document.getElementById('saleQtyInput').value) || 1;
  const discount = parseFloat(document.getElementById('saleDiscountInput').value) || 0;
  const payType = document.getElementById('salePaymentTypeSelect').value;
  const paidAmount = parseFloat(document.getElementById('salePaidAmountInput').value) || 0;
  const accId = document.getElementById('saleAccountSelect').value;
  const notes = document.getElementById('saleNotesInput').value;

  const customer = appData.customers.find(c => c.id === custId);
  const model = appData.machineModels.find(m => m.id === modelId);
  const account = appData.bankAccounts.find(a => a.id === accId);

  if (!customer || !model) {
    alert("ကျေးဇူးပြု၍ ဖောက်သည်နှင့် စက်ပစ္စည်းကို ရွေးချယ်ပါ");
    return;
  }

  if (model.stockCount < qty) {
    if (!confirm(`သတိပေးချက်: သိုလှောင်ရုံတွင် လက်ကျန် ${model.stockCount} စီးသာရှိပြီး ${qty} စီး ရောင်းချနေပါသည်။ ဆက်လက်လုပ်ဆောင်မည်လား?`)) {
      return;
    }
  }

  const subtotal = model.suggestedPrice * qty;
  const grandTotal = subtotal - discount;
  const dueAmount = Math.max(0, grandTotal - paidAmount);
  let status = "Paid";
  if (dueAmount > 0) {
    status = paidAmount > 0 ? "Partial" : "Unpaid";
  }

  // Deduct Stock
  model.stockCount = Math.max(0, model.stockCount - qty);

  // Update Customer Receivables
  customer.totalPurchases += grandTotal;
  customer.totalPaid += paidAmount;
  customer.outstandingDebt += dueAmount;

  // Add Income Transaction
  if (paidAmount > 0 && account) {
    account.balance += paidAmount;
    appData.transactions.push({
      id: "TX-" + Date.now().toString().slice(-6),
      date: date,
      type: "Income",
      category: "Machinery Sales",
      categoryMy: "စက်ပစ္စည်း ရောင်းရငွေ",
      description: `ဘောက်ချာ STS-INV-${(appData.salesInvoices.length + 1).toString().padStart(3, '0')} (${customer.name})`,
      accountId: account.id,
      accountName: account.name,
      amount: paidAmount,
      reference: "STS-INV-" + (appData.salesInvoices.length + 1).toString().padStart(3, '0')
    });
  }

  const newInvoice = {
    id: "INV-" + Date.now().toString().slice(-6),
    invoiceNo: "STS-INV-" + (appData.salesInvoices.length + 1).toString().padStart(3, '0'),
    date: date,
    customerId: customer.id,
    customerName: customer.name,
    customerPhone: customer.phone,
    customerAddress: customer.address,
    items: [
      {
        modelId: model.id,
        modelName: model.name,
        qty: qty,
        unitPrice: model.suggestedPrice,
        total: subtotal
      }
    ],
    subtotal: subtotal,
    discount: discount,
    grandTotal: grandTotal,
    paidAmount: paidAmount,
    dueAmount: dueAmount,
    paymentType: payType,
    paymentAccountId: accId,
    accountName: account ? account.name : '',
    dueDate: date,
    status: status,
    notes: notes || "ဆွေထူးဆု လယ်ယာသုံးစက်ပစ္စည်းများ အားပေးမှုအတွက် ကျေးဇူးတင်ရှိပါသည်။"
  };

  appData.salesInvoices.push(newInvoice);
  saveData();
  closeModal('modalNewSale');
  renderAllViews();
  showToast("အရောင်းဘောက်ချာ ဖွင့်ပြီးပါပြီ!", "success");

  // Show printable voucher immediately
  printVoucherModal(newInvoice.id);
}

// Print / View Voucher Modal
function printVoucherModal(invoiceId) {
  const inv = appData.salesInvoices.find(i => i.id === invoiceId);
  if (!inv) return;

  const voucherBody = document.getElementById('printableVoucherContent');
  if (voucherBody) {
    voucherBody.innerHTML = `
      <div class="printable-invoice">
        <div class="voucher-header">
          <div style="display: flex; align-items: center; gap: 14px;">
            <img src="assets/logo.png" class="voucher-logo-img" alt="Swe Htoo Shu Industrial Logo">
            <div class="voucher-brand">
              <h2>${appData.company.nameMy}</h2>
              <div style="font-size: 13px; font-weight: 600; color: #0d9488;">${appData.company.nameEn}</div>
              <p><i class="fa-solid fa-location-dot"></i> ${appData.company.address}</p>
              <p><i class="fa-solid fa-phone"></i> ${appData.company.phone} | Reg: ${appData.company.regNo}</p>
            </div>
          </div>
          <div class="voucher-meta">
            <h3 style="color: #0d9488; font-weight: 800;">အရောင်းပြေစာ / ဘောက်ချာ</h3>
            <div style="font-size: 14px; font-weight: 700; margin-top: 4px;"># ${inv.invoiceNo}</div>
            <div style="font-size: 12px; color: #64748b;">ရက်စွဲ: ${inv.date}</div>
            <div style="margin-top: 6px;"><span class="badge ${inv.status === 'Paid' ? 'badge-success' : 'badge-warning'}">${inv.paymentType} (${inv.status})</span></div>
          </div>
        </div>

        <div class="voucher-details-grid">
          <div class="voucher-party-box">
            <strong style="color: #0d9488;">ဝယ်ယူသူ / တောင်သူ အချက်အလက်</strong>
            <div style="font-size: 15px; font-weight: 700; margin-top: 4px;">${inv.customerName}</div>
            <div>ဖုန်း: ${inv.customerPhone || '-'}</div>
            <div>လိပ်စာ: ${inv.customerAddress || '-'}</div>
          </div>
          <div class="voucher-party-box">
            <strong style="color: #0d9488;">ငွေပေးချေမှု အချက်အလက်</strong>
            <div>ငွေပေးချေသည့် စာရင်း: <strong>${inv.accountName || 'Cash in Hand'}</strong></div>
            <div>အခြေအနေ: <strong>${inv.status}</strong></div>
            <div>မှတ်ချက်: ${inv.notes || '-'}</div>
          </div>
        </div>

        <table class="voucher-table">
          <thead>
            <tr>
              <th>စဉ်</th>
              <th>စက်ပစ္စည်း အမျိုးအမည်</th>
              <th>အရေအတွက်</th>
              <th>တစ်ယူနစ်ဈေး</th>
              <th>စုစုပေါင်းကျသင့်ငွေ</th>
            </tr>
          </thead>
          <tbody>
            ${inv.items.map((item, idx) => `
              <tr>
                <td>${idx + 1}</td>
                <td><strong>${item.modelName}</strong></td>
                <td>${item.qty} စီး</td>
                <td>${formatMoney(item.unitPrice)}</td>
                <td><strong>${formatMoney(item.total)}</strong></td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <div class="voucher-summary-grid">
          <div style="width: 50%; font-size: 12px; color: #64748b;">
            <p><strong>စည်းကမ်းသတ်မှတ်ချက်များ:</strong></p>
            <p>၁။ စက်ပစ္စည်းများကို ဝယ်ယူပြီး (၁) နှစ် အာမခံ ပေးပါသည်။</p>
            <p>၂။ အပိုပစ္စည်းနှင့် ပြုပြင်ထိန်းသိမ်းမှု ဝန်ဆောင်မှုကို စက်ရုံမှ တာဝန်ယူပါသည်။</p>
          </div>
          <div style="width: 40%; text-align: right; font-size: 14px;">
            <div style="display: flex; justify-content: space-between; padding: 4px 0;">
              <span>ကျသင့်ငွေ စုစုပေါင်း:</span>
              <strong>${formatMoney(inv.subtotal)}</strong>
            </div>
            ${inv.discount > 0 ? `
              <div style="display: flex; justify-content: space-between; padding: 4px 0; color: #ef4444;">
                <span>လျှော့ဈေး:</span>
                <span>-${formatMoney(inv.discount)}</span>
              </div>
            ` : ''}
            <div style="display: flex; justify-content: space-between; padding: 6px 0; border-top: 1px solid #cbd5e1; font-size: 16px; font-weight: 800; color: #0f766e;">
              <span>ကျသင့်ငွေ အသားတင်:</span>
              <span>${formatMoney(inv.grandTotal)}</span>
            </div>
            <div style="display: flex; justify-content: space-between; padding: 4px 0; color: #059669; font-weight: 700;">
              <span>ပေးသွင်းပြီးငွေ:</span>
              <span>${formatMoney(inv.paidAmount)}</span>
            </div>
            <div style="display: flex; justify-content: space-between; padding: 4px 0; color: #dc2626; font-weight: 800;">
              <span>ပေးရန်ကျန်ငွေ:</span>
              <span>${formatMoney(inv.dueAmount)}</span>
            </div>
          </div>
        </div>

        <div class="voucher-signatures">
          <div class="sig-box">ဝယ်ယူသူ လက်မှတ်</div>
          <div class="sig-box">ပစ္စည်းထုတ်ပေးသူ</div>
          <div class="sig-box">စာရင်းကိုင် / စက်ရုံမှူး</div>
        </div>
      </div>
    `;
  }

  const modal = document.getElementById('modalPrintVoucher');
  if (modal) modal.classList.add('active');
}

// ==================== 6. CUSTOMERS & RECEIVABLES VIEW ====================
function renderCustomers() {
  const tableBody = document.getElementById('customerTableBody');
  if (!tableBody) return;

  tableBody.innerHTML = appData.customers.map(c => `
    <tr>
      <td><strong>${c.name}</strong></td>
      <td>${c.phone}</td>
      <td>${c.address}</td>
      <td><strong>${formatMoney(c.totalPurchases)}</strong></td>
      <td class="amount-income">${formatMoney(c.totalPaid)}</td>
      <td class="${c.outstandingDebt > 0 ? 'amount-expense' : 'amount-neutral'}">
        <strong>${formatMoney(c.outstandingDebt)}</strong>
      </td>
      <td>
        ${c.outstandingDebt > 0 ? `
          <button class="btn btn-gold" style="padding: 4px 10px; font-size: 12px;" onclick="openPayDebtModal('${c.id}')">
            <i class="fa-solid fa-hand-holding-dollar"></i> အကြွေးဆပ်
          </button>
        ` : `<span class="badge badge-success">ရှင်းပြီး</span>`}
      </td>
    </tr>
  `).join('');
}

function openAddCustomerModal() {
  const modal = document.getElementById('modalAddCustomer');
  if (!modal) return;
  modal.classList.add('active');
}

function saveNewCustomer(e) {
  e.preventDefault();
  const name = document.getElementById('custNameInput').value;
  const phone = document.getElementById('custPhoneInput').value;
  const address = document.getElementById('custAddressInput').value;

  const newCust = {
    id: "CUST-" + (appData.customers.length + 1).toString().padStart(2, '0'),
    name,
    phone,
    address,
    totalPurchases: 0,
    totalPaid: 0,
    outstandingDebt: 0,
    status: "Active"
  };

  appData.customers.push(newCust);
  saveData();
  closeModal('modalAddCustomer');
  renderAllViews();
  showToast("ဖောက်သည်အသစ် မှတ်ပုံတင်ပြီးပါပြီ", "success");
}

function openPayDebtModal(custId) {
  const cust = appData.customers.find(c => c.id === custId);
  if (!cust) return;

  const modal = document.getElementById('modalPayDebt');
  if (!modal) return;

  document.getElementById('debtCustIdInput').value = cust.id;
  document.getElementById('debtCustNameDisplay').textContent = cust.name;
  document.getElementById('debtTotalDueDisplay').textContent = formatMoney(cust.outstandingDebt);
  document.getElementById('debtPayAmountInput').value = cust.outstandingDebt;
  document.getElementById('debtPayAmountInput').max = cust.outstandingDebt;

  const accSelect = document.getElementById('debtAccountSelect');
  accSelect.innerHTML = appData.bankAccounts.map(a => `<option value="${a.id}">${a.name}</option>`).join('');

  modal.classList.add('active');
}

function savePayDebt(e) {
  e.preventDefault();
  const custId = document.getElementById('debtCustIdInput').value;
  const payAmount = parseFloat(document.getElementById('debtPayAmountInput').value) || 0;
  const accId = document.getElementById('debtAccountSelect').value;

  const cust = appData.customers.find(c => c.id === custId);
  const acc = appData.bankAccounts.find(a => a.id === accId);

  if (!cust || payAmount <= 0) return;

  cust.totalPaid += payAmount;
  cust.outstandingDebt = Math.max(0, cust.outstandingDebt - payAmount);

  if (acc) {
    acc.balance += payAmount;
    appData.transactions.push({
      id: "TX-" + Date.now().toString().slice(-6),
      date: new Date().toISOString().slice(0, 10),
      type: "Income",
      category: "Debt Collection",
      categoryMy: "အကြွေးကောက်ခံရငွေ",
      description: `${cust.name} ထံမှ အကြွေးပေးသွင်းငွေ`,
      accountId: acc.id,
      accountName: acc.name,
      amount: payAmount,
      reference: "DEBT-PAY-" + cust.id
    });
  }

  saveData();
  closeModal('modalPayDebt');
  renderAllViews();
  showToast(`${cust.name} ၏ အကြွေး ${formatMoney(payAmount)} ပေးသွင်းပြီးပါပြီ`, "success");
}

// ==================== 7. PAYROLL & STAFF VIEW ====================
function renderPayroll() {
  const tableBody = document.getElementById('payrollTableBody');
  if (!tableBody) return;

  tableBody.innerHTML = appData.employees.map(emp => {
    const net = emp.baseSalary + emp.allowances - emp.deductions;
    return `
      <tr>
        <td><strong>${emp.name}</strong></td>
        <td><span class="badge badge-info">${emp.role}</span></td>
        <td>${emp.phone}</td>
        <td>${formatMoney(emp.baseSalary)}</td>
        <td class="amount-income">+${formatMoney(emp.allowances)}</td>
        <td class="amount-expense">-${formatMoney(emp.deductions)}</td>
        <td><strong style="color: var(--primary); font-size: 15px;">${formatMoney(net)}</strong></td>
        <td>
          <button class="btn btn-secondary" style="padding: 4px 8px; font-size: 12px;" onclick="paySalaryPrompt('${emp.id}')">
            <i class="fa-solid fa-money-check-dollar"></i> လစာထုတ်ပေးမည်
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

function paySalaryPrompt(empId) {
  const emp = appData.employees.find(e => e.id === empId);
  if (!emp) return;
  const net = emp.baseSalary + emp.allowances - emp.deductions;

  if (confirm(`${emp.name} (${emp.role}) အတွက် အသားတင်လစာ ${formatMoney(net)} ကို စက်ရုံငွေစာရင်းမှ ထုတ်ပေးရန် အတည်ပြုပါသလား?`)) {
    // Add Expense Transaction
    const cashAcc = appData.bankAccounts.find(a => a.id === "ACC-01") || appData.bankAccounts[0];
    cashAcc.balance -= net;
    appData.transactions.push({
      id: "TX-" + Date.now().toString().slice(-6),
      date: new Date().toISOString().slice(0, 10),
      type: "Expense",
      category: "Factory Labor & Wages",
      categoryMy: "လစာနှင့် ဝန်ထမ်းစရိတ်",
      description: `${emp.name} (${emp.role}) လစာထုတ်ပေးခြင်း`,
      accountId: cashAcc.id,
      accountName: cashAcc.name,
      amount: net,
      reference: "PAYROLL-" + emp.id
    });

    saveData();
    renderAllViews();
    showToast(`${emp.name} အတွက် လစာထုတ်ပေးမှု မှတ်တမ်းတင်ပြီးပါပြီ`, "success");
  }
}

function openAddEmployeeModal() {
  const modal = document.getElementById('modalAddEmployee');
  if (!modal) return;
  modal.classList.add('active');
}

function saveNewEmployee(e) {
  e.preventDefault();
  const name = document.getElementById('empNameInput').value;
  const role = document.getElementById('empRoleInput').value;
  const phone = document.getElementById('empPhoneInput').value;
  const salary = parseFloat(document.getElementById('empSalaryInput').value) || 0;
  const allowances = parseFloat(document.getElementById('empAllowancesInput').value) || 0;

  const newEmp = {
    id: "EMP-" + (appData.employees.length + 1).toString().padStart(2, '0'),
    name,
    role,
    phone,
    baseSalary: salary,
    allowances: allowances,
    deductions: 0,
    status: "Active"
  };

  appData.employees.push(newEmp);
  saveData();
  closeModal('modalAddEmployee');
  renderAllViews();
  showToast("ဝန်ထမ်းအသစ် စာရင်းသွင်းပြီးပါပြီ", "success");
}

// ==================== 8. REPORTS & STATEMENTS VIEW ====================
function renderReports() {
  const totalRevenue = appData.transactions
    .filter(x => x.type === 'Income')
    .reduce((acc, cur) => acc + cur.amount, 0);

  const totalExpense = appData.transactions
    .filter(x => x.type === 'Expense')
    .reduce((acc, cur) => acc + cur.amount, 0);

  const netProfit = totalRevenue - totalExpense;

  const rawMaterialExpenses = appData.transactions
    .filter(x => x.type === 'Expense' && (x.category.includes('Raw') || x.category.includes('Engine')))
    .reduce((acc, cur) => acc + cur.amount, 0);

  const laborExpenses = appData.transactions
    .filter(x => x.type === 'Expense' && x.category.includes('Labor'))
    .reduce((acc, cur) => acc + cur.amount, 0);

  const otherExpenses = totalExpense - rawMaterialExpenses - laborExpenses;

  // Render P&L summary table
  const pnlContainer = document.getElementById('reportPnlContainer');
  if (pnlContainer) {
    pnlContainer.innerHTML = `
      <div style="background: var(--bg-card); border-radius: var(--radius-md); padding: 20px; border: 1px solid var(--border-color);">
        <h4 style="font-size: 16px; margin-bottom: 14px; color: var(--primary);">အရှုံးအမြတ် စာရင်းရှင်းတမ်း (Profit & Loss Statement)</h4>
        <table class="custom-table">
          <tbody>
            <tr>
              <td><strong>စုစုပေါင်း ရောင်းရငွေ (Gross Revenue)</strong></td>
              <td class="amount-income" style="text-align: right; font-size: 16px;">+${formatMoney(totalRevenue)}</td>
            </tr>
            <tr>
              <td style="padding-left: 28px;">- ကုန်ကြမ်းနှင့် အင်ဂျင် ဝယ်ယူစရိတ်များ</td>
              <td class="amount-expense" style="text-align: right;">-${formatMoney(rawMaterialExpenses)}</td>
            </tr>
            <tr>
              <td style="padding-left: 28px;">- စက်ရုံလုပ်အားခနှင့် ဝရိန်သမားစရိတ်</td>
              <td class="amount-expense" style="text-align: right;">-${formatMoney(laborExpenses)}</td>
            </tr>
            <tr>
              <td style="padding-left: 28px;">- စက်ရုံလည်ပတ်စရိတ်နှင့် အထွေထွေအသုံးစရိတ်များ</td>
              <td class="amount-expense" style="text-align: right;">-${formatMoney(otherExpenses)}</td>
            </tr>
            <tr style="background: var(--bg-card-subtle); font-size: 15px; font-weight: 700;">
              <td>စုစုပေါင်း အသုံးစရိတ် (Total Expenses)</td>
              <td class="amount-expense" style="text-align: right;">-${formatMoney(totalExpense)}</td>
            </tr>
            <tr style="border-top: 2px solid var(--primary); font-size: 17px; font-weight: 800;">
              <td style="color: var(--primary);">အသားတင် အမြတ်ငွေ (Net Profit)</td>
              <td class="${netProfit >= 0 ? 'amount-income' : 'amount-expense'}" style="text-align: right;">
                ${formatMoney(netProfit)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    `;
  }
}

// ==================== 9. SETTINGS VIEW ====================
function renderSettings() {
  const form = document.getElementById('companyProfileForm');
  if (form) {
    document.getElementById('setCompanyMy').value = appData.company.nameMy;
    document.getElementById('setCompanyEn').value = appData.company.nameEn;
    document.getElementById('setCompanyAddress').value = appData.company.address;
    document.getElementById('setCompanyPhone').value = appData.company.phone;
    document.getElementById('setCompanyReg').value = appData.company.regNo;
  }

  // Render User Accounts in Settings
  const userContainer = document.getElementById('settingsUserAccountsContainer');
  if (userContainer && appData.users) {
    userContainer.innerHTML = appData.users.map(u => `
      <div style="padding: 16px; border: 1px solid var(--border-color); border-radius: var(--radius-md); background: var(--bg-card-subtle); display: flex; flex-direction: column; justify-content: space-between; gap: 12px;">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <div class="user-avatar" style="width: 40px; height: 40px; font-size: 16px;">
              <i class="fa-solid ${u.avatar || 'fa-user'}"></i>
            </div>
            <div>
              <strong style="font-size: 14.5px; color: var(--text-main);">${u.fullName}</strong>
              <div style="font-size: 12px; color: var(--text-muted);">${u.roleTitle || u.role}</div>
            </div>
          </div>
          <span class="badge badge-info" style="text-transform: capitalize;">${u.role}</span>
        </div>

        <div style="background: var(--bg-card); padding: 10px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); font-size: 12.5px; display: flex; flex-direction: column; gap: 4px;">
          <div><i class="fa-solid fa-user" style="width: 16px; color: var(--primary);"></i> Username: <code style="font-weight: 700; color: var(--primary);">${u.username}</code></div>
          <div><i class="fa-solid fa-phone" style="width: 16px; color: var(--text-muted);"></i> Phone: <span>${u.phone || '-'}</span></div>
          <div><i class="fa-solid fa-key" style="width: 16px; color: var(--text-muted);"></i> Password: <span>••••••••</span></div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 4px;">
          <button type="button" class="btn btn-outline" style="padding: 6px 10px; font-size: 12px;" onclick="openEditUserModal('${u.id}')">
            <i class="fa-solid fa-pen-to-square"></i> ပြင်ဆင်မည်
          </button>
          <button type="button" class="btn btn-primary" style="padding: 6px 10px; font-size: 12px;" onclick="handleQuickDemoLogin('${u.username}')">
            <i class="fa-solid fa-right-to-bracket"></i> အကောင့်ပြောင်း
          </button>
        </div>
      </div>
    `).join('');
  }
}

function openEditUserModal(userId) {
  const user = appData.users.find(u => u.id === userId);
  if (!user) return;

  const modal = document.getElementById('modalEditUser');
  if (!modal) return;

  document.getElementById('editUserModalTitle').innerHTML = `<i class="fa-solid fa-user-pen"></i> အသုံးပြုသူ အကောင့်ပြင်ဆင်ခြင်း (${user.fullName})`;
  document.getElementById('editUserIdInput').value = user.id;
  document.getElementById('editFullNameInput').value = user.fullName;
  document.getElementById('editUsernameInput').value = user.username;
  document.getElementById('editPhoneInput').value = user.phone || '';
  document.getElementById('editRoleSelect').value = user.role;
  document.getElementById('editPasswordInput').value = user.password;
  document.getElementById('editConfirmPasswordInput').value = user.password;

  modal.classList.add('active');
}

function openAddUserModal() {
  const modal = document.getElementById('modalEditUser');
  if (!modal) return;

  document.getElementById('editUserModalTitle').innerHTML = `<i class="fa-solid fa-user-plus"></i> + အသုံးပြုသူ အကောင့်အသစ် ထည့်သွင်းခြင်း`;
  document.getElementById('editUserIdInput').value = "";
  document.getElementById('editFullNameInput').value = "";
  document.getElementById('editUsernameInput').value = "";
  document.getElementById('editPhoneInput').value = "";
  document.getElementById('editRoleSelect').value = "accountant";
  document.getElementById('editPasswordInput').value = "";
  document.getElementById('editConfirmPasswordInput').value = "";

  modal.classList.add('active');
}

function saveUserAccount(e) {
  e.preventDefault();
  const userId = document.getElementById('editUserIdInput').value;
  const fullName = document.getElementById('editFullNameInput').value.trim();
  const username = document.getElementById('editUsernameInput').value.trim().toLowerCase();
  const phone = document.getElementById('editPhoneInput').value.trim();
  const role = document.getElementById('editRoleSelect').value;
  const password = document.getElementById('editPasswordInput').value;
  const confirmPassword = document.getElementById('editConfirmPasswordInput').value;

  if (password !== confirmPassword) {
    showToast(translations[currentLang].passwordMismatch, "danger");
    return;
  }

  // Check username uniqueness
  const duplicate = appData.users.find(u => u.username.toLowerCase() === username && u.id !== userId);
  if (duplicate) {
    showToast(translations[currentLang].userAlreadyExists, "danger");
    return;
  }

  const roleTitles = {
    admin: "စက်ရုံမှူး / Factory Admin",
    accountant: "စာရင်းကိုင် / ဘဏ္ဍာရေး",
    supervisor: "စက်ရုံကြီးကြပ်ရေးမှူး",
    sales: "အရောင်းကိုယ်စားလှယ်"
  };

  const avatars = {
    admin: 'fa-user-shield',
    accountant: 'fa-calculator',
    supervisor: 'fa-helmet-safety',
    sales: 'fa-cart-shopping'
  };

  if (userId) {
    // Edit existing user
    const user = appData.users.find(u => u.id === userId);
    if (user) {
      user.fullName = fullName;
      user.username = username;
      user.phone = phone;
      user.role = role;
      user.roleTitle = roleTitles[role] || role;
      user.password = password;
      user.avatar = avatars[role] || 'fa-user';

      // If current logged-in user edited their own profile, update session
      const currentUser = AuthManager.getCurrentUser();
      if (currentUser && currentUser.id === user.id) {
        AuthManager.setCurrentUser({
          id: user.id,
          username: user.username,
          fullName: user.fullName,
          role: user.role,
          roleTitle: user.roleTitle,
          phone: user.phone,
          avatar: user.avatar
        });
        updateUserDisplay(user);
      }
    }
  } else {
    // Add new user
    const newUser = {
      id: "USR-" + (appData.users.length + 1).toString().padStart(2, '0'),
      username: username,
      password: password,
      fullName: fullName,
      role: role,
      roleTitle: roleTitles[role] || role,
      phone: phone,
      avatar: avatars[role] || 'fa-user',
      createdAt: new Date().toISOString().slice(0, 10)
    };
    appData.users.push(newUser);
  }

  saveData();
  closeModal('modalEditUser');
  renderSettings();
  showToast("အသုံးပြုသူ အကောင့် အချက်အလက်များ သိမ်းဆည်းပြီးပါပြီ!", "success");
}

function togglePasswordVisibility(inputId) {
  const input = document.getElementById(inputId);
  const icon = document.getElementById(`toggleIcon-${inputId}`);
  if (!input) return;

  if (input.type === 'password') {
    input.type = 'text';
    if (icon) {
      icon.classList.remove('fa-eye');
      icon.classList.add('fa-eye-slash');
    }
  } else {
    input.type = 'password';
    if (icon) {
      icon.classList.remove('fa-eye-slash');
      icon.classList.add('fa-eye');
    }
  }
}

function saveCompanyProfile(e) {
  e.preventDefault();
  appData.company.nameMy = document.getElementById('setCompanyMy').value;
  appData.company.nameEn = document.getElementById('setCompanyEn').value;
  appData.company.address = document.getElementById('setCompanyAddress').value;
  appData.company.phone = document.getElementById('setCompanyPhone').value;
  appData.company.regNo = document.getElementById('setCompanyReg').value;

  saveData();
  showToast("လုပ်ငန်းအချက်အလက်များ သိမ်းဆည်းပြီးပါပြီ", "success");
}

function handleExportBackup() {
  STSStorage.exportJSON();
  showToast("ဒေတာဖိုင် ထုတ်ယူပြီးပါပြီ (Export Successful)", "success");
}

function handleImportBackup(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    const success = STSStorage.importJSON(e.target.result);
    if (success) {
      loadData();
      renderAllViews();
      showToast("ဒေတာများ အောင်မြင်စွာ ပြန်လည်ထည့်သွင်းပြီးပါပြီ!", "success");
    }
  };
  reader.readAsText(file);
}

function handleResetData() {
  if (confirm("သတိပေးချက်- စနစ်ဒေတာအားလုံးကို မူလနမူနာဒေတာအတိုင်း ပြန်လည်ထားရှိမည်လား?")) {
    appData = STSStorage.reset();
    renderAllViews();
    showToast("မူလနမူနာဒေတာများ ပြန်လည်သတ်မှတ်ပြီးပါပြီ", "info");
  }
}

// ==================== UTILS & MODALS ====================
function closeModal(modalId) {
  if (modalId === 'authModalOverlay' && !AuthManager.getCurrentUser()) {
    return; // Cannot close auth modal if not authenticated
  }
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('active');
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-circle-check' : (type === 'danger' ? 'fa-triangle-exclamation' : 'fa-circle-info')}"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ==================== AUTHENTICATION & LOGIN/REGISTER ====================
function checkAuthSession() {
  const user = AuthManager.getCurrentUser();
  const appContainer = document.querySelector('.app-container');

  if (!user) {
    if (appContainer) appContainer.style.display = 'none';
    openAuthModal('login', true);
    return false;
  } else {
    if (appContainer) appContainer.style.display = 'flex';
    updateUserDisplay(user);
    return true;
  }
}

function updateUserDisplay(user) {
  if (!user) {
    user = { fullName: "ဧည့်သည်", roleTitle: "Guest", role: "guest", avatar: "fa-user" };
  }

  const nameEl = document.getElementById('headerUserName');
  const roleEl = document.getElementById('headerUserRole');
  const avatarEl = document.getElementById('headerUserAvatar');
  const sidebarNameEl = document.getElementById('sidebarUserName');

  if (nameEl) nameEl.textContent = user.fullName;
  if (roleEl) roleEl.textContent = user.roleTitle || user.role;
  if (avatarEl) avatarEl.innerHTML = `<i class="fa-solid ${user.avatar || 'fa-user'}"></i>`;
  if (sidebarNameEl) sidebarNameEl.textContent = user.fullName;
}

function openAuthModal(tab = 'login', forceLogin = false) {
  const modal = document.getElementById('authModalOverlay');
  if (!modal) return;
  switchAuthTab(tab);

  const loggedIn = AuthManager.getCurrentUser();
  const closeBtn = document.getElementById('authCloseBtn');
  if (closeBtn) {
    // If not logged in, hide the close button so user must login/register
    closeBtn.style.display = (forceLogin || !loggedIn) ? 'none' : 'block';
  }

  // Only show Quick Demo chips if user is ALREADY logged in and switching accounts
  const demoSection = document.getElementById('demoLoginSection');
  if (demoSection) {
    demoSection.style.display = loggedIn ? 'block' : 'none';
  }

  modal.classList.add('active');
}

function switchAuthTab(tab) {
  const loginTabBtn = document.getElementById('authTabLoginBtn');
  const regTabBtn = document.getElementById('authTabRegisterBtn');
  const loginForm = document.getElementById('authLoginForm');
  const regForm = document.getElementById('authRegisterForm');

  if (tab === 'login') {
    if (loginTabBtn) loginTabBtn.classList.add('active');
    if (regTabBtn) regTabBtn.classList.remove('active');
    if (loginForm) loginForm.style.display = 'flex';
    if (regForm) regForm.style.display = 'none';
  } else {
    if (loginTabBtn) loginTabBtn.classList.remove('active');
    if (regTabBtn) regTabBtn.classList.add('active');
    if (loginForm) loginForm.style.display = 'none';
    if (regForm) regForm.style.display = 'flex';
  }
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const username = document.getElementById('loginUsernameInput').value;
  const password = document.getElementById('loginPasswordInput').value;

  const result = AuthManager.login(username, password);
  if (result.success) {
    const appContainer = document.querySelector('.app-container');
    if (appContainer) appContainer.style.display = 'flex';
    updateUserDisplay(result.user);
    closeModal('authModalOverlay');
    showToast(translations[currentLang].loginSuccess, "success");
    renderAllViews();
  } else {
    showToast(translations[currentLang][result.message] || translations[currentLang].invalidCredentials, "danger");
  }
}

function handleRegisterSubmit(e) {
  e.preventDefault();
  const fullName = document.getElementById('regFullNameInput').value;
  const username = document.getElementById('regUsernameInput').value;
  const phone = document.getElementById('regPhoneInput').value;
  const role = document.getElementById('regRoleSelect').value;
  const password = document.getElementById('regPasswordInput').value;
  const confirmPassword = document.getElementById('regConfirmPasswordInput').value;

  if (password !== confirmPassword) {
    showToast(translations[currentLang].passwordMismatch, "danger");
    return;
  }

  const result = AuthManager.register({
    fullName,
    username,
    phone,
    role,
    password
  });

  if (result.success) {
    const appContainer = document.querySelector('.app-container');
    if (appContainer) appContainer.style.display = 'flex';
    updateUserDisplay(result.user);
    closeModal('authModalOverlay');
    showToast(translations[currentLang].registerSuccess, "success");
    renderAllViews();
  } else {
    showToast(translations[currentLang][result.message] || "Registration failed", "danger");
  }
}

function handleQuickDemoLogin(username) {
  const passwords = {
    admin: "admin123",
    accountant: "sts123",
    supervisor: "sts123",
    sales: "sts123"
  };

  const pass = passwords[username] || "sts123";
  const result = AuthManager.login(username, pass);
  if (result.success) {
    const appContainer = document.querySelector('.app-container');
    if (appContainer) appContainer.style.display = 'flex';
    updateUserDisplay(result.user);
    closeModal('authModalOverlay');
    showToast(`${result.user.fullName} (${result.user.roleTitle}) အဖြစ် Login ဝင်ရောက်ပြီးပါပြီ`, "success");
    renderAllViews();
  } else {
    showToast("Demo login failed", "danger");
  }
}

function handleLogout() {
  if (confirm("အကောင့်မှ ထွက်ရန် သေချာပါသလား?")) {
    AuthManager.logout();
    updateUserDisplay(null);
    const appContainer = document.querySelector('.app-container');
    if (appContainer) appContainer.style.display = 'none';
    showToast(translations[currentLang].logoutSuccess, "info");
    openAuthModal('login', true);
  }
}

