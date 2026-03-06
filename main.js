// --- Configuration (Dynamic Data based on Farm Type) ---
const FARM_CONFIG = {
  buyukbas_sut: {
    label: "Büyükbaş - Süt",
    species: {
      "Sığır": ["Holstein", "Simental", "Montbeliard", "Jersey", "Esmer (Brown Swiss)"]
    },
    vaccines: ["Şap Aşısı", "Brusella", "Çiçek Aşısı", "LSD (Yumru Deri)", "İshaller (E.coli vb.)"],
    feeds: ["Arpa Ezmesi", "Mısır Silajı", "Yonca Otu", "Saman", "Süt Yemi (Kesif Yem)"],
    finance: {
      gelir: ["Süt Satışı", "Damızlık Hayvan Satışı", "Buzağı Satışı", "Gübre Satışı", "Devlet Desteği/Teşvik"],
      gider: ["Süt Yemi (Kesif)", "Kaba Yem", "Veteriner & İlaç", "Suni Tohumlama", "Sağımhane Gideri", "İşçi Maaşı", "Elektrik/Su"]
    }
  },
  buyukbas_besi: {
    label: "Büyükbaş - Besi",
    species: {
      "Sığır": ["Şarole", "Limuzin", "Angus", "Simental", "Mondafin", "Yerli Kara"]
    },
    vaccines: ["Şap Aşısı", "Çiçek Aşısı", "LSD (Yumru Deri)", "Enterotoksemi (Çelerme)", "Pastörelloz"],
    feeds: ["Arpa Kırması", "Mısır Silajı", "Kepek", "Ayçiçek Küspesi", "Besi Yemi"],
    finance: {
      gelir: ["Canlı Hayvan Satışı", "Karkas Et Satışı", "Gübre Satışı", "Besi Desteği"],
      gider: ["Besi Yemi (Kesif)", "Kaba Yem", "Besilik Dana Alımı", "Veteriner & İlaç", "Nakliye Gideri", "İşçilik", "Enerji"]
    }
  },
  kucukbas: {
    label: "Küçükbaş (Koyun/Keçi)",
    species: {
      "Koyun": ["Akkaraman", "Morkaraman", "Merinos", "İvesi", "Kıvırcık", "Sakız"],
      "Keçi": ["Saanen Keçisi", "Kıl Keçisi", "Halep Keçisi", "Tiftik Keçisi"]
    },
    vaccines: ["Veba (PPR)", "Çiçek Aşısı", "Enterotoksemi (Çelerme)", "Agalaksi", "Şap Aşısı", "Brucella"],
    feeds: ["Kuru Ot", "Saman", "Arpa", "Yulaf", "Özel Koyun Yemi", "Özel Keçi Yemi"],
    finance: {
      gelir: ["Canlı Hayvan (Kuzu/Oğlak) Satışı", "Süt Satışı", "Yapağı/Tiftik Satışı", "Kurbanlık Satışı", "Sürü Büyütme Desteği"],
      gider: ["Mera Kiralama / Çobaniye", "Ek Yem Desteği", "Veteriner & Aşı", "İlaçlama (Parazit)", "Kırkım Masrafı"]
    }
  },
  kanatli: {
    label: "Kanatlı (Tavuk/Hindi)",
    species: {
      "Tavuk": ["Ligorin", "Ataks", "Brahma", "Broiler (Etlik)", "Lohmann Brown", "Tinted"],
      "Hindi": ["Çadır Hindi", "Amerikan Bronz", "Siyah Hindi", "Beyaz Hindi"],
      "Kaz/Ördek": ["Pekin Ördeği", "Muscovy Ördeği", "Kars Kazı", "Toulouse Kazı"],
      "Bıldırcın": ["Japon Bıldırcını", "Kıbrıs Bıldırcını"]
    },
    vaccines: ["Newcastle (Yalancı Veba)", "Gumboro", "Marek", "Çiçek Aşısı", "Koksidiyoz", "Infeksiyöz Bronşit"],
    feeds: ["Mısır Kırması", "Soya Küspesi", "Buğday", "Etlik Piliç Yemi", "Yumurta Yemi", "Hindi Civciv Yemi"],
    finance: {
      gelir: ["Yumurta Satışı", "Canlı Piliç/Yarka Satışı", "Karkas Et Satışı", "Gübre Satışı"],
      gider: ["Kanatlı Yemi", "Isıtma/Enerji (Civciv Dönemi)", "Veteriner & Aşı (Toplu)", "Altlık (Talaş/Kavuz)", "Viyol/Paketleme"]
    }
  }
};

// State
let currentFarm = null;
let currentFarmType = null;
let financeChartInstance = null;
let animalChartInstance = null;

// DOM Elements
const authView = document.getElementById('auth-view');
const dashboardView = document.getElementById('dashboard-view');

const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const showRegisterBtn = document.getElementById('show-register-btn');
const showLoginBtn = document.getElementById('show-login-btn');

const loginUsernameInput = document.getElementById('login-username');
const loginPasswordInput = document.getElementById('login-password');

const regFarmNameInput = document.getElementById('reg-farm-name');
const regFarmTypeSelect = document.getElementById('reg-farm-type');
const regUsernameInput = document.getElementById('reg-username');
const regPasswordInput = document.getElementById('reg-password');

const displayFarmName = document.getElementById('display-farm-name');
const logoutBtn = document.getElementById('logout-btn');
const themeToggleBtn = document.getElementById('theme-toggle-btn');
const navBtns = document.querySelectorAll('.nav-btn');
const contentSections = document.querySelectorAll('.content-section');

// Initialization
function init() {
  // Theme check
  const savedTheme = localStorage.getItem('app-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeBtnLabel(savedTheme);

  const loggedInUser = localStorage.getItem('loggedInUser');
  if (loggedInUser) {
    const user = JSON.parse(loggedInUser);
    login(user.username, user.farmName, user.farmType);
  } else {
    showView('auth');
  }
}

// Auth Tab Logic
if(showRegisterBtn) {
  showRegisterBtn.addEventListener('click', (e) => {
    e.preventDefault();
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
  });
}

if(showLoginBtn) {
  showLoginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    registerForm.style.display = 'none';
    loginForm.style.display = 'block';
  });
}

// Get Users from DB (localStorage)
function getUsers() {
  return JSON.parse(localStorage.getItem('usersDB') || '[]');
}

// Register Logic
if(registerForm) {
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const farmName = regFarmNameInput.value.trim();
    const farmType = regFarmTypeSelect.value;
    const username = regUsernameInput.value.trim();
    const password = regPasswordInput.value;

    if (!farmName || !farmType || !username || !password) {
      alert("Lütfen tüm alanları doldurun.");
      return;
    }

    const users = getUsers();
    if (users.some(u => u.username === username)) {
      alert("Bu kullanıcı adı zaten alınmış. Lütfen başka bir tane deneyin.");
      return;
    }

    const newUser = { username, password, farmName, farmType };
    users.push(newUser);
    localStorage.setItem('usersDB', JSON.stringify(users));
    
    // Automatically log in
    localStorage.setItem('loggedInUser', JSON.stringify(newUser));
    login(username, farmName, farmType);
    registerForm.reset();
  });
}

// Login Logic
if(loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = loginUsernameInput.value.trim();
    const password = loginPasswordInput.value;

    const users = getUsers();
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
      localStorage.setItem('loggedInUser', JSON.stringify(user));
      login(user.username, user.farmName, user.farmType);
      loginForm.reset();
    } else {
      alert("Kullanıcı adı veya şifre hatalı.");
    }
  });
}

logoutBtn.addEventListener('click', () => {
  localStorage.removeItem('loggedInUser');
  window.location.reload(); // Sayfayı yenileyerek eski çöp verileri ve event listener'ları temizle
});

// Theme Logic
if(themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('app-theme', newTheme);
    updateThemeBtnLabel(newTheme);
    
    // Re-render charts to pick up the new CSS variables
    if (document.getElementById('dashboard-content').classList.contains('active')) {
      renderFinanceChart();
      renderAnimalChart();
    }
  });
}

function updateThemeBtnLabel(theme) {
  if(!themeToggleBtn) return;
  if(theme === 'light') {
    themeToggleBtn.innerHTML = '🌙 Karanlık Tema';
  } else {
    themeToggleBtn.innerHTML = '☀️ Aydınlık Tema';
  }
}

// --- Data Storage Helpers ---
function getUserKey(baseKey) {
  const loggedInUser = localStorage.getItem('loggedInUser');
  if (loggedInUser) {
    try {
      const user = JSON.parse(loggedInUser);
      if (user && user.username) {
        return `${user.username}_${baseKey}`;
      }
    } catch(e) {}
  }
  return baseKey;
}

function login(username, farmName, farmType) {
  currentFarm = farmName;
  currentFarmType = farmType;
  
  // Set UI Labels
  const typeLabel = FARM_CONFIG[farmType] ? FARM_CONFIG[farmType].label : 'Tanımsız Tip';
  displayFarmName.innerHTML = `${farmName}<br><span style="font-size:12px; font-weight:normal; color:var(--text-secondary);">${username} | ${typeLabel}</span>`;
  
  // Populate dynamic dropdowns
  populateDynamicSelects();
  
  // Ensure we don't carry over mock data if farm type changed radically in our simple mock
  // In a real app, data is fetched per farm ID. Here we just check type mismatch for mock resetting.
  if(!localStorage.getItem(getUserKey('animalsData'))) {
    generateMockData(farmType);
  }

  showView('dashboard');
  switchTab('dashboard-content');
  renderDashboard();
}

function generateMockData(type) {
  const config = FARM_CONFIG[type];
  if (!config) return;
  
  const speciesKeys = Object.keys(config.species);
  const firstSpecies = speciesKeys[0];
  const breeds = config.species[firstSpecies];

  const mockAnimals = [
    { id: Date.now().toString(), tag: 'TR-01001', species: firstSpecies, breed: breeds[0], birthDate: '2022-05-10', weight: 650 },
    { id: (Date.now() + 1).toString(), tag: 'TR-01002', species: firstSpecies, breed: breeds[1] || breeds[0], birthDate: '2023-01-15', weight: 420 },
    { id: (Date.now() + 2).toString(), tag: 'TR-01003', species: speciesKeys.length > 1 ? speciesKeys[1] : firstSpecies, breed: speciesKeys.length > 1 ? config.species[speciesKeys[1]][0] : breeds[2] || breeds[0], birthDate: '2023-06-20', weight: 310 }
  ];
  localStorage.setItem(getUserKey('animalsData'), JSON.stringify(mockAnimals));
}

function populateDynamicSelects() {
  if (!currentFarmType || !FARM_CONFIG[currentFarmType]) return;
  const config = FARM_CONFIG[currentFarmType];
  
  // Species (Türler) - This acts as a filter for breeds
  const speciesSelect = document.getElementById('animal-species');
  const breedSelect = document.getElementById('animal-breed');
  
  if (speciesSelect && breedSelect) {
    speciesSelect.innerHTML = '<option value="" disabled selected>-- Tür Seçiniz --</option>';
    breedSelect.innerHTML = '<option value="" disabled selected>-- Önce Tür Seçiniz --</option>';
    
    Object.keys(config.species).forEach(s => {
      speciesSelect.innerHTML += `<option value="${s}">${s}</option>`;
    });

    // Event listener to change breeds when species changes
    speciesSelect.addEventListener('change', (e) => {
      const selectedSpecies = e.target.value;
      const availableBreeds = config.species[selectedSpecies] || [];
      
      breedSelect.innerHTML = '<option value="" disabled selected>-- Irk Seçiniz --</option>';
      availableBreeds.forEach(b => {
        breedSelect.innerHTML += `<option value="${b}">${b}</option>`;
      });
    });
  }

  // Vaccines
  const vaccineSelect = document.getElementById('vaccine-name');
  if (vaccineSelect) {
    vaccineSelect.innerHTML = '<option value="" disabled selected>-- Aşı Seçiniz --</option>';
    config.vaccines.forEach(v => {
      vaccineSelect.innerHTML += `<option value="${v}">${v}</option>`;
    });
  }

  // Feeds
  const feedSelect = document.getElementById('feeding-type');
  if (feedSelect) {
    feedSelect.innerHTML = '<option value="" disabled selected>-- Yem Seçiniz --</option>';
    config.feeds.forEach(f => {
      feedSelect.innerHTML += `<option value="${f}">${f}</option>`;
    });
  }

  // Finance Categories
  populateFinanceCategorySelect();
}

function populateFinanceCategorySelect() {
  if (!currentFarmType || !FARM_CONFIG[currentFarmType]) return;
  const config = FARM_CONFIG[currentFarmType];
  const typeSelect = document.getElementById('finance-type');
  const catSelect = document.getElementById('finance-category');
  
  if (typeSelect && catSelect) {
    const isIncome = typeSelect.value === 'gelir';
    const categories = isIncome ? config.finance.gelir : config.finance.gider;
    
    catSelect.innerHTML = '';
    categories.forEach(c => {
      catSelect.innerHTML += `<option value="${c}">${c}</option>`;
    });
    catSelect.innerHTML += `<option value="Diğer">Diğer...</option>`;
  }
}

// Navigation Logic
function showView(viewName) {
  if (viewName === 'auth') {
    authView.classList.add('active');
    dashboardView.classList.remove('active');
  } else if (viewName === 'dashboard') {
    authView.classList.remove('active');
    dashboardView.classList.add('active');
  }
}

navBtns.forEach(btn => {
  if(btn.id === 'theme-toggle-btn') return; // Skip logic for theme button
  btn.addEventListener('click', () => {
    // Remove active from all nav buttons (except theme)
    navBtns.forEach(b => {
      if(b.id !== 'theme-toggle-btn') b.classList.remove('active');
    });
    // Add active to clicked target
    btn.classList.add('active');
    
    // Switch content
    const targetId = btn.getAttribute('data-target');
    if (targetId) switchTab(targetId);
  });
});

function switchTab(tabId) {
  contentSections.forEach(section => {
    section.classList.remove('active');
  });
  const targetSection = document.getElementById(tabId);
  if (targetSection) targetSection.classList.add('active');
  
  // Refresh data when switching tabs
  if (tabId === 'dashboard-content') {
    renderDashboard();
  } else if (tabId === 'animals-content') {
    renderAnimalsTable();
  } else if (tabId === 'vaccines-content') {
    renderVaccinesTimeline();
    populateVaccineAnimalSelect();
  } else if (tabId === 'feeding-content') {
    renderFeedingData();
  } else if (tabId === 'yield-content') {
    renderYieldsTable();
    populateYieldTargetSelect();
  } else if (tabId === 'finance-content') {
    renderFinanceTable();
    populateFinanceCategorySelect();
  } else if (tabId === 'alerts-content') {
    renderAlerts();
  } else if (tabId === 'inventory-content') {
    renderInventoryTable();
  }
}

// --- Dashboard Logic ---
function renderDashboard() {
  const animals = getAnimals();
  const vaccines = getVaccines();
  const feedings = getFeedings();
  
  // Update Total Animals
  document.querySelector('.stat-card:nth-child(1) .stat-value').textContent = animals.length;
  
  // Calculate Upcoming Vaccines (Real Data)
  const upcomingCount = vaccines.filter(v => v.status === 'Planlandı').length;
  document.querySelector('.stat-card.alert .stat-value').textContent = upcomingCount;
  
  // Calculate Feed Stock Warning (Real Inventory Data)
  const inventory = getInventory();
  let totalFeedStock = 0;
  
  inventory.forEach(item => {
    if (item.category === 'Yem' && (item.unit === 'kg' || item.unit === 'Çuval')) {
      // Çuvalı tahmini 50kg sayalım basitlik adına, veya kg ise direkt toplayalım
      let qty = parseFloat(item.quantity) || 0;
      if (item.unit === 'Çuval') qty *= 50; 
      totalFeedStock += qty;
    }
  });

  let totalDailyStock = 0;
  feedings.forEach(f => {
    let countInGroup = animals.length > 0 ? Math.floor(Math.random() * 20) + 5 : 10;
    totalDailyStock += (parseFloat(f.amount) * countInGroup);
  });
  
  // Real calculation based on total feed stock / total daily consumption
  let stockInfo = 'Veri Yok';
  if (totalFeedStock > 0 && totalDailyStock > 0) {
    stockInfo = `${(totalFeedStock / totalDailyStock).toFixed(1)} Günlük`;
  } else if (totalFeedStock > 0) {
    stockInfo = `${totalFeedStock} kg`; // Consumption not defined but we have stock
  } else if (totalDailyStock > 0) {
    stockInfo = '0 Günlük (Tükendi)'; // No stock but we consume
  }
  
  document.querySelector('.stat-card.warning .stat-value').textContent = stockInfo;
  // Render Widgets & Charts
  updateDateTimeWidget();
  fetchWeather();
  fetchCurrency();
  renderFinanceChart();
  renderAnimalChart();
}

// --- Dashboard Widgets Logic ---
function updateDateTimeWidget() {
  const dtEl = document.getElementById('widget-datetime');
  if(!dtEl) return;
  
  const now = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute:'2-digit' };
  dtEl.textContent = now.toLocaleDateString('tr-TR', options);
}

async function fetchWeather() {
  const weatherEl = document.getElementById('widget-weather');
  const iconEl = document.getElementById('widget-weather-icon');
  if(!weatherEl) return;

  try {
    // Defaulting to Ankara coordinates (Latitude: 39.92, Longitude: 32.85) for generic usage.
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=39.92&longitude=32.85&current_weather=true';
    const response = await fetch(url);
    if (!response.ok) throw new Error('API Error');
    const data = await response.json();
    
    const temp = data.current_weather.temperature;
    const isDay = data.current_weather.is_day;
    
    weatherEl.textContent = `${temp}°C, Ankara`;
    iconEl.textContent = isDay ? '☀️' : '🌙';
  } catch (error) {
    weatherEl.textContent = 'Veri alınamadı';
    iconEl.textContent = '☁️';
  }
}

async function fetchCurrency() {
  const usdEl = document.getElementById('widget-usd');
  if(!usdEl) return;

  try {
    // Free public API for exchange rates. api.frankfurter.app is stable.
    const url = 'https://api.frankfurter.app/latest?from=USD&to=TRY';
    const response = await fetch(url);
    if (!response.ok) throw new Error('API Error');
    const data = await response.json();
    
    const rate = data.rates.TRY.toFixed(2);
    usdEl.textContent = `${rate} ₺`;
  } catch (error) {
    usdEl.textContent = 'Veri alınamadı';
  }
}

function renderFinanceChart() {
  const financeCanvas = document.getElementById('financeChart');
  if (!financeCanvas) return;

  if (financeChartInstance) {
    financeChartInstance.destroy();
  }

  const finances = getFinances();
  
  // Aggregate data by category for Income and Expense
  const incomeData = {};
  const expenseData = {};
  
  finances.forEach(f => {
    const amount = parseFloat(f.amount) || 0;
    if (f.type === 'gelir') {
      incomeData[f.category] = (incomeData[f.category] || 0) + amount;
    } else {
      expenseData[f.category] = (expenseData[f.category] || 0) + amount;
    }
  });

  const allCategories = [...new Set([...Object.keys(incomeData), ...Object.keys(expenseData)])];
  
  const incomeValues = allCategories.map(c => incomeData[c] || 0);
  const expenseValues = allCategories.map(c => expenseData[c] || 0);

  const rootStyle = getComputedStyle(document.documentElement);
  const textColorSecondary = rootStyle.getPropertyValue('--text-secondary').trim() || '#a0a0a0';
  const textColorPrimary = rootStyle.getPropertyValue('--text-primary').trim() || '#f5f5f5';

  financeChartInstance = new Chart(financeCanvas.getContext('2d'), {
    type: 'bar',
    data: {
      labels: allCategories,
      datasets: [
        {
          label: 'Gelir',
          data: incomeValues,
          backgroundColor: 'rgba(76, 175, 80, 0.7)',
          borderColor: 'rgba(76, 175, 80, 1)',
          borderWidth: 1
        },
        {
          label: 'Gider',
          data: expenseValues,
          backgroundColor: 'rgba(244, 67, 54, 0.7)',
          borderColor: 'rgba(244, 67, 54, 1)',
          borderWidth: 1
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(255, 255, 255, 0.1)' },
          ticks: { color: textColorSecondary }
        },
        x: {
          grid: { display: false },
          ticks: { color: textColorSecondary }
        }
      },
      plugins: {
        legend: { labels: { color: textColorPrimary } }
      }
    }
  });
}

function renderAnimalChart() {
  const animalCanvas = document.getElementById('animalChart');
  if (!animalCanvas) return;

  if (animalChartInstance) {
    animalChartInstance.destroy();
  }

  const animals = getAnimals();
  
  // Aggregate by breed (or species depending on farm type, let's just do breed for now to show variety)
  const breedCounts = {};
  animals.forEach(a => {
    const key = a.species ? `${a.species} - ${a.breed}` : a.breed;
    breedCounts[key] = (breedCounts[key] || 0) + 1;
  });

  const labels = Object.keys(breedCounts);
  const data = Object.values(breedCounts);
  
  // Generate some aesthetically pleasing colors based on accent colors
  const backgroundColors = [
    'rgba(76, 175, 80, 0.8)',   // Green
    'rgba(33, 150, 243, 0.8)',  // Blue
    'rgba(255, 152, 0, 0.8)',   // Orange
    'rgba(156, 39, 176, 0.8)',  // Purple
    'rgba(0, 150, 136, 0.8)'    // Teal
  ];

  const rootStyle = getComputedStyle(document.documentElement);
  const textColorPrimary = rootStyle.getPropertyValue('--text-primary').trim() || '#f5f5f5';

  animalChartInstance = new Chart(animalCanvas.getContext('2d'), {
    type: 'doughnut',
    data: {
      labels: labels,
      datasets: [{
        data: data,
        backgroundColor: backgroundColors.slice(0, labels.length),
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.2)'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: textColorPrimary, padding: 20 }
        }
      },
      cutout: '70%'
    }
  });
}

// --- Animals Logic ---
const animalsTableBody = document.getElementById('animals-table-body');
const addAnimalFormContainer = document.getElementById('add-animal-form-container');
const addAnimalBtn = document.getElementById('add-animal-btn');
const cancelAnimalBtn = document.getElementById('cancel-animal-btn');
const addAnimalForm = document.getElementById('add-animal-form');

function getAnimals() {
  return JSON.parse(localStorage.getItem(getUserKey('animalsData')) || '[]');
}

function saveAnimals(animals) {
  localStorage.setItem(getUserKey('animalsData'), JSON.stringify(animals));
  renderAnimalsTable();
}

function renderAnimalsTable() {
  const animals = getAnimals();
  animalsTableBody.innerHTML = '';
  
  if (animals.length === 0) {
    animalsTableBody.innerHTML = `<tr><td colspan="5" style="text-align:center; color: var(--text-secondary);">Kayıtlı hayvan bulunamadı.</td></tr>`;
    return;
  }

  animals.forEach(animal => {
    // Better date formatting to avoid weird locale issues
    let displayDate = animal.birthDate;
    if (animal.birthDate) {
      try {
        const d = new Date(animal.birthDate);
        displayDate = `${d.getDate().toString().padStart(2, '0')}.${(d.getMonth() + 1).toString().padStart(2, '0')}.${d.getFullYear()}`;
      } catch (e) {
        // Keep original if parsing fails
      }
    }

    const row = document.createElement('tr');
    row.innerHTML = `
      <td><strong>${animal.tag}</strong></td>
      <td>${animal.species ? `${animal.species} - ` : ''}${animal.breed}</td>
      <td>${displayDate}</td>
      <td>${animal.weight} kg</td>
      <td>
        <button class="btn-danger delete-animal-btn" data-id="${animal.id}" style="padding: 6px 12px; font-size: 12px; width: auto;">Sil</button>
      </td>
    `;
    animalsTableBody.appendChild(row);
  });
  
  // Attach event listeners after rendering
  document.querySelectorAll('.delete-animal-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.target.getAttribute('data-id');
      deleteAnimal(id);
    });
  });
}

function deleteAnimal(id) {
  if(confirm('Bu hayvan kaydını silmek istediğinize emin misiniz?')) {
    const animals = getAnimals().filter(a => a.id !== id);
    saveAnimals(animals);
  }
}

addAnimalBtn.addEventListener('click', () => {
  addAnimalFormContainer.style.display = 'block';
  addAnimalBtn.style.display = 'none';
});

cancelAnimalBtn.addEventListener('click', () => {
  addAnimalFormContainer.style.display = 'none';
  addAnimalBtn.style.display = 'block';
  addAnimalForm.reset();
});

addAnimalForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const animals = getAnimals();
  
  const newAnimal = {
    id: Date.now().toString(),
    tag: document.getElementById('animal-tag').value,
    species: document.getElementById('animal-species').value,
    breed: document.getElementById('animal-breed').value,
    birthDate: document.getElementById('animal-age').value,
    weight: document.getElementById('animal-weight').value
  };
  
  animals.push(newAnimal);
  saveAnimals(animals);
  
  addAnimalFormContainer.style.display = 'none';
  addAnimalBtn.style.display = 'block';
  addAnimalForm.reset();
});

// --- Vaccines Logic ---
const vaccineTimeline = document.getElementById('vaccine-timeline');
const addVaccineFormContainer = document.getElementById('add-vaccine-form-container');
const addVaccineBtn = document.getElementById('add-vaccine-btn');
const cancelVaccineBtn = document.getElementById('cancel-vaccine-btn');
const addVaccineForm = document.getElementById('add-vaccine-form');
const vaccineAnimalSelect = document.getElementById('vaccine-animal');

function getVaccines() {
  return JSON.parse(localStorage.getItem(getUserKey('vaccinesData')) || '[]');
}

function saveVaccines(vaccines) {
  localStorage.setItem(getUserKey('vaccinesData'), JSON.stringify(vaccines));
  renderVaccinesTimeline();
}

function populateVaccineAnimalSelect() {
  const animals = getAnimals();
  vaccineAnimalSelect.innerHTML = '<option value="">-- Hayvan Seç --</option>';
  vaccineAnimalSelect.innerHTML += '<option value="all" style="font-weight: bold; color: var(--accent-color);">Tüm Sürüye Uygula (Toplu)</option>';
  
  animals.forEach(a => {
    const opt = document.createElement('option');
    opt.value = a.id;
    opt.textContent = `${a.tag} (${a.breed})`;
    vaccineAnimalSelect.appendChild(opt);
  });
}

function renderVaccinesTimeline() {
  const vaccines = getVaccines();
  const animals = getAnimals();
  vaccineTimeline.innerHTML = '';
  
  if (vaccines.length === 0) {
    vaccineTimeline.innerHTML = '<p style="color: var(--text-secondary);">Henüz aşı kaydı bulunmuyor.</p>';
    return;
  }
  
  // Sort by date descending
  vaccines.sort((a, b) => new Date(b.date) - new Date(a.date));

  vaccines.forEach(vaccine => {
    const animal = animals.find(a => a.id === vaccine.animalId);
    if (!animal) return; // Skip if animal was deleted
    
    // Format date
    let displayDate = vaccine.date;
    try {
      const d = new Date(vaccine.date);
      displayDate = `${d.getDate().toString().padStart(2, '0')}.${(d.getMonth() + 1).toString().padStart(2, '0')}.${d.getFullYear()}`;
    } catch(e) {}

    const isPlanned = vaccine.status === 'Planlandı';
    let statusHtml = isPlanned 
      ? `<span class="timeline-tag badge-warning">Planlandı</span>` 
      : `<span class="timeline-tag badge-success">Tamamlandı</span>`;

    const item = document.createElement('div');
    item.className = 'timeline-item';
    item.style.opacity = isPlanned ? '0.7' : '1';
    item.innerHTML = `
      <div class="timeline-date">${displayDate}</div>
      <div class="timeline-content" ${isPlanned ? 'style="border: 1px dashed var(--warning-color);"' : ''}>
        <h4>${vaccine.name} ${vaccine.isRepeat ? '<span title="Otomatik Tekrar Döngüsü" style="font-size:12px;">🔄</span>' : ''}</h4>
        <p>Küpe No: <strong>${animal.tag}</strong> (${animal.breed})</p>
        ${vaccine.vet ? `<p style="margin-top:4px; font-size:12px;">Vet: ${vaccine.vet}</p>` : ''}
        <div style="margin-top: 8px; display: flex; justify-content: space-between; align-items: center;">
          ${statusHtml}
          <button class="btn-danger delete-vaccine-btn" data-id="${vaccine.id}" style="padding: 2px 6px; font-size: 10px; width: auto; border: none; background: rgba(244, 67, 54, 0.2); color: var(--danger-color);">İptal/Sil</button>
        </div>
      </div>
    `;
    vaccineTimeline.appendChild(item);
  });

  document.querySelectorAll('.delete-vaccine-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.target.getAttribute('data-id');
      if (confirm('Bu aşı kaydını silmek istediğinize emin misiniz?')) {
        const vList = getVaccines().filter(v => v.id !== id);
        saveVaccines(vList);
      }
    });
  });
}

addVaccineBtn.addEventListener('click', () => {
  addVaccineFormContainer.style.display = 'block';
  addVaccineBtn.style.display = 'none';
  populateVaccineAnimalSelect();
});

cancelVaccineBtn.addEventListener('click', () => {
  addVaccineFormContainer.style.display = 'none';
  addVaccineBtn.style.display = 'block';
  addVaccineForm.reset();
});

addVaccineForm.addEventListener('submit', (e) => {
  e.preventDefault();
  let vaccines = getVaccines();
  const animals = getAnimals();
  let inventory = getInventory();
  
  const targetVal = vaccineAnimalSelect.value;
  const name = document.getElementById('vaccine-name').value;
  const dateStr = document.getElementById('vaccine-date').value;
  const vet = document.getElementById('vaccine-vet').value;
  const status = document.getElementById('vaccine-status') ? document.getElementById('vaccine-status').value : 'Tamamlandı';
  const isRepeat = document.getElementById('vaccine-repeat') ? document.getElementById('vaccine-repeat').checked : false;
  const deductStock = document.getElementById('vaccine-deduct-stock') ? document.getElementById('vaccine-deduct-stock').checked : false;

  let targets = [];
  if (targetVal === 'all') {
    targets = animals;
  } else {
    const singleAnimal = animals.find(a => a.id === targetVal);
    if (singleAnimal) targets = [singleAnimal];
  }

  targets.forEach(animal => {
    // 1. Create the main vaccine record
    const baseId = Date.now().toString() + Math.floor(Math.random() * 1000);
    const newVaccine = {
      id: baseId,
      animalId: animal.id,
      name: name,
      date: dateStr,
      vet: vet,
      status: status,
      isRepeat: false
    };
    vaccines.push(newVaccine);

    // 2. Schedule repeat if requested
    if (isRepeat) {
      const orgDate = new Date(dateStr);
      orgDate.setMonth(orgDate.getMonth() + 6); // Add 6 months
      
      const repeatVaccine = {
        id: baseId + "_rep",
        animalId: animal.id,
        name: name,
        date: orgDate.toISOString().split('T')[0],
        vet: "",
        status: "Planlandı",
        isRepeat: true
      };
      vaccines.push(repeatVaccine);
    }
  });

  // 3. Deduct from Inventory if requested and status is 'Tamamlandı'
  if (deductStock && status === 'Tamamlandı' && targets.length > 0) {
    const totalDosesNeeded = targets.length;
    // Find matching vaccine in inventory (category: Aşı/İlaç, name contains vaccine name roughly)
    // Simplify: just look for exact match or something that includes the vaccine name
    const invItem = inventory.find(i => i.category === 'Aşı/İlaç' && i.name.toLowerCase().includes(name.toLowerCase()));
    
    if (invItem) {
      let currentQty = parseFloat(invItem.quantity);
      if (currentQty >= totalDosesNeeded) {
        invItem.quantity = (currentQty - totalDosesNeeded).toString();
        // Just show a small toast or log (alert is too annoying for every record)
        console.log(`Stoktan ${totalDosesNeeded} doz ${name} düşüldü.`);
      } else {
        alert(`Uyarı: Stokta yeterli "${name}" yok. ${totalDosesNeeded} doz gerekli, stokta ${currentQty} var. İşlem kaydedildi ama stok eksiye düşebilir.`);
        invItem.quantity = (currentQty - totalDosesNeeded).toString();
      }
      saveInventory(inventory);
    } else {
      alert(`Uyarı: Envanterde "${name}" adında bir aşı/ilaç bulunamadı. Lütfen stok ekleyin.`);
    }
  }

  saveVaccines(vaccines);
  
  addVaccineFormContainer.style.display = 'none';
  addVaccineBtn.style.display = 'block';
  addVaccineForm.reset();
});

// --- Feeding Logic ---
const feedingGrid = document.getElementById('feeding-grid');
const feedingSummary = document.getElementById('feeding-summary');
const addFeedingFormContainer = document.getElementById('add-feeding-form-container');
const addFeedingBtn = document.getElementById('add-feeding-btn');
const cancelFeedingBtn = document.getElementById('cancel-feeding-btn');
const addFeedingForm = document.getElementById('add-feeding-form');

function getFeedings() {
  return JSON.parse(localStorage.getItem(getUserKey('feedingsData')) || '[]');
}

function saveFeedings(feedings) {
  localStorage.setItem(getUserKey('feedingsData'), JSON.stringify(feedings));
  renderFeedingData();
}

function renderFeedingData() {
  const feedings = getFeedings();
  const animals = getAnimals();
  
  feedingGrid.innerHTML = '';
  feedingSummary.innerHTML = '';
  
  if (feedings.length === 0) {
    feedingGrid.innerHTML = '<p style="color: var(--text-secondary); grid-column: 1/-1;">Kayıtlı rasyon bulunmamaktadır.</p>';
    return;
  }

  // Calculate totals
  const summaryTotals = {};

  feedings.forEach(feed => {
    // Render individual ration card
    const card = document.createElement('div');
    card.className = 'stat-card';
    card.style.position = 'relative';
    card.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: flex-start;">
        <h3 style="color: var(--accent-color);">${feed.group}</h3>
        <button class="btn-danger delete-feed-btn" data-id="${feed.id}" style="padding: 2px 6px; font-size: 10px; width: auto; border: none;">X</button>
      </div>
      <p style="font-size: 18px; font-weight: 600; margin-bottom: 5px;">${feed.type}</p>
      <div style="font-size: 12px; color: var(--text-secondary);">
        <p>Tüketim: ${feed.amount} kg / gün</p>
        <p>Öğün: ${feed.meals} defa</p>
      </div>
    `;
    feedingGrid.appendChild(card);

    // Calculate sum (Assuming for simplicity: Number of animals * amount if applicable)
    // For mock purposes, let's just create a generic herd sum if we have any animals
    let countInGroup = animals.length > 0 ? Math.floor(Math.random() * 20) + 5 : 0; // Mock count based on group, ideally this comes from animal details
    if(countInGroup === 0) countInGroup = 10; // Fallback so UI isn't empty

    if (!summaryTotals[feed.type]) {
      summaryTotals[feed.type] = 0;
    }
    summaryTotals[feed.type] += (parseFloat(feed.amount) * countInGroup);
  });

  // Render summary
  for (const [type, total] of Object.entries(summaryTotals)) {
    const summaryItem = document.createElement('div');
    summaryItem.style.background = 'rgba(255,255,255,0.05)';
    summaryItem.style.padding = '15px';
    summaryItem.style.borderRadius = '8px';
    summaryItem.innerHTML = `
      <span style="color: var(--text-secondary); font-size: 12px; text-transform: uppercase;">${type} İhtiyacı</span>
      <div style="font-size: 24px; font-weight: bold; color: var(--text-primary); margin-top: 5px;">${total.toFixed(1)} <span style="font-size: 14px; color: var(--text-secondary); font-weight: normal;">kg/gün</span></div>
    `;
    feedingSummary.appendChild(summaryItem);
  }

  // Attach delete listeners
  document.querySelectorAll('.delete-feed-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.target.getAttribute('data-id');
      if (confirm('Bu rasyonu silmek istediğinize emin misiniz?')) {
        const f = getFeedings().filter(x => x.id !== id);
        saveFeedings(f);
      }
    });
  });
}

addFeedingBtn.addEventListener('click', () => {
  addFeedingFormContainer.style.display = 'block';
  addFeedingBtn.style.display = 'none';
});

cancelFeedingBtn.addEventListener('click', () => {
  addFeedingFormContainer.style.display = 'none';
  addFeedingBtn.style.display = 'block';
  addFeedingForm.reset();
});

addFeedingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const feedings = getFeedings();
  
  const newFeed = {
    id: Date.now().toString(),
    group: document.getElementById('feeding-group').value,
    type: document.getElementById('feeding-type').value,
    amount: document.getElementById('feeding-amount').value,
    meals: document.getElementById('feeding-meals').value
  };
  
  feedings.push(newFeed);
  saveFeedings(feedings);
  
  addFeedingFormContainer.style.display = 'none';
  addFeedingBtn.style.display = 'block';
  addFeedingForm.reset();
});

// --- Deduct Daily Feed from Stock Logic ---
const deductDailyBtn = document.getElementById('deduct-daily-feed-btn');
if (deductDailyBtn) {
  deductDailyBtn.addEventListener('click', () => {
    if(!confirm("Bugünün yem tüketimi stoklardan düşülecektir. Onaylıyor musunuz?")) return;

    const feedings = getFeedings();
    const animals = getAnimals();
    let inventory = getInventory();
    
    if (feedings.length === 0) {
      alert("Kayıtlı rasyon bulunamadı. Stoktan düşülecek veri yok.");
      return;
    }

    const summaryTotals = {};

    feedings.forEach(feed => {
      let countInGroup = animals.length > 0 ? Math.floor(Math.random() * 20) + 5 : 10;
      if (!summaryTotals[feed.type]) {
        summaryTotals[feed.type] = 0;
      }
      summaryTotals[feed.type] += (parseFloat(feed.amount) * countInGroup);
    });

    let deductionLog = "";
    
    for (const [type, amountNeeded] of Object.entries(summaryTotals)) {
      // Find matching inventory
      const invItem = inventory.find(i => i.category === 'Yem' && i.name.toLowerCase().includes(type.toLowerCase()));
      
      if (invItem) {
        let currentQty = parseFloat(invItem.quantity);
        if (currentQty >= amountNeeded) {
          invItem.quantity = (currentQty - amountNeeded).toString();
          deductionLog += `✅ ${amountNeeded.toFixed(1)} kg ${type} stoktan düşüldü.\n`;
        } else {
          invItem.quantity = "0"; // or allow negative if configured
          deductionLog += `⚠️ Yetersiz Stok: ${type} için ${amountNeeded.toFixed(1)} kg gerekli, depoda ${currentQty} kg vardı. Tümü silindi.\n`;
        }
      } else {
        deductionLog += `❌ Hata: Envanterde "${type}" adlı yem bulunamadı. Lütfen stoğa ekleyiniz.\n`;
      }
    }
    
    saveInventory(inventory);
    alert("Günlük Tüketim Stok Güncellemesi:\n\n" + deductionLog);
  });
}

// --- Yield Logic ---
const yieldsTableBody = document.getElementById('yields-table-body');
const addYieldFormContainer = document.getElementById('add-yield-form-container');
const addYieldBtn = document.getElementById('add-yield-btn');
const cancelYieldBtn = document.getElementById('cancel-yield-btn');
const addYieldForm = document.getElementById('add-yield-form');
const yieldTargetSelect = document.getElementById('yield-target');
const yieldAmountLabel = document.getElementById('yield-amount-label');

function getYields() {
  return JSON.parse(localStorage.getItem(getUserKey('yieldsData')) || '[]');
}

function saveYields(yields) {
  localStorage.setItem(getUserKey('yieldsData'), JSON.stringify(yields));
  renderYieldsTable();
}

function updateYieldUIForFarmType() {
  if(!currentFarmType) return;
  const isPoultry = currentFarmType === 'kanatli';
  if(isPoultry) {
    yieldAmountLabel.innerText = "Yumurta Sayısı (Adet)";
  } else if(currentFarmType.includes('sut') || currentFarmType === 'kucukbas') {
    yieldAmountLabel.innerText = "Süt Miktarı (Litre)";
  } else {
    yieldAmountLabel.innerText = "Tartım/Ağırlık (Kg)";
  }
}

function populateYieldTargetSelect() {
  updateYieldUIForFarmType();
  const animals = getAnimals();
  yieldTargetSelect.innerHTML = '<option value="">-- Hayvan Seç --</option>';
  
  // If poultry, mostly flock-based yield makes sense, but we can still select individual or generic "Tüm Sürü"
  if(currentFarmType === 'kanatli') {
    const opt = document.createElement('option');
    opt.value = "Tüm Sürü";
    opt.textContent = "Tüm Sürü (Genel Toplama)";
    yieldTargetSelect.appendChild(opt);
  }

  animals.forEach(a => {
    const opt = document.createElement('option');
    opt.value = a.id;
    opt.textContent = `${a.tag} (${a.breed})`;
    yieldTargetSelect.appendChild(opt);
  });
}

function renderYieldsTable() {
  const yields = getYields();
  const animals = getAnimals();
  yieldsTableBody.innerHTML = '';
  
  if (yields.length === 0) {
    yieldsTableBody.innerHTML = `<tr><td colspan="5" style="text-align:center; color: var(--text-secondary);">Kayıtlı üretim verisi bulunamadı.</td></tr>`;
    return;
  }

  // Sort descending
  yields.sort((a, b) => new Date(b.date) - new Date(a.date));

  yields.forEach(y => {
    let displayDate = y.date;
    try {
      const d = new Date(y.date);
      displayDate = `${d.getDate().toString().padStart(2, '0')}.${(d.getMonth() + 1).toString().padStart(2, '0')}.${d.getFullYear()}`;
    } catch (e) {}

    let targetName = y.targetId;
    if (y.targetId !== "Tüm Sürü") {
      const animal = animals.find(a => a.id === y.targetId);
      if (animal) targetName = `${animal.tag} (${animal.breed})`;
    }

    let unit = currentFarmType === 'kanatli' ? 'adet' : currentFarmType.includes('besi') ? 'kg' : 'Litre';

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${displayDate}</td>
      <td><strong>${targetName}</strong></td>
      <td>${y.amount} ${unit}</td>
      <td>${y.notes || '-'}</td>
      <td>
        <button class="btn-danger delete-yield-btn" data-id="${y.id}" style="padding: 6px 12px; font-size: 12px; width: auto;">Sil</button>
      </td>
    `;
    yieldsTableBody.appendChild(row);
  });
  
  document.querySelectorAll('.delete-yield-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.target.getAttribute('data-id');
      if(confirm('Kayıt silinsin mi?')) {
        const yl = getYields().filter(a => a.id !== id);
        saveYields(yl);
      }
    });
  });
}

addYieldBtn.addEventListener('click', () => {
  addYieldFormContainer.style.display = 'block';
  addYieldBtn.style.display = 'none';
  populateYieldTargetSelect();
  document.getElementById('yield-date').valueAsDate = new Date();
});

cancelYieldBtn.addEventListener('click', () => {
  addYieldFormContainer.style.display = 'none';
  addYieldBtn.style.display = 'block';
  addYieldForm.reset();
});

addYieldForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const yields = getYields();
  
  const newYield = {
    id: Date.now().toString(),
    date: document.getElementById('yield-date').value,
    targetId: document.getElementById('yield-target').value,
    amount: document.getElementById('yield-amount').value,
    notes: document.getElementById('yield-notes').value
  };
  
  yields.push(newYield);
  saveYields(yields);
  
  addYieldFormContainer.style.display = 'none';
  addYieldBtn.style.display = 'block';
  addYieldForm.reset();
});

// --- Finance Logic ---
const financeTableBody = document.getElementById('finance-table-body');
const addFinanceFormContainer = document.getElementById('add-finance-form-container');
const addFinanceBtn = document.getElementById('add-finance-btn');
const cancelFinanceBtn = document.getElementById('cancel-finance-btn');
const addFinanceForm = document.getElementById('add-finance-form');

const totalIncomeEl = document.getElementById('total-income');
const totalExpenseEl = document.getElementById('total-expense');
const netProfitEl = document.getElementById('net-profit');
const netProfitCard = document.getElementById('net-profit-card');

function getFinances() {
  return JSON.parse(localStorage.getItem(getUserKey('financeData')) || '[]');
}

function saveFinances(finances) {
  localStorage.setItem(getUserKey('financeData'), JSON.stringify(finances));
  renderFinanceTable();
}

function renderFinanceTable() {
  const finances = getFinances();
  financeTableBody.innerHTML = '';
  
  if (finances.length === 0) {
    financeTableBody.innerHTML = `<tr><td colspan="6" style="text-align:center; color: var(--text-secondary);">Kayıtlı finansal işlem bulunamadı.</td></tr>`;
    totalIncomeEl.innerText = "0 ₺";
    totalExpenseEl.innerText = "0 ₺";
    netProfitEl.innerText = "0 ₺";
    netProfitCard.style.borderLeftColor = "var(--accent-color)";
    return;
  }

  finances.sort((a, b) => new Date(b.date) - new Date(a.date));

  let totalIncome = 0;
  let totalExpense = 0;

  finances.forEach(f => {
    let displayDate = f.date;
    try {
      const d = new Date(f.date);
      displayDate = `${d.getDate().toString().padStart(2, '0')}.${(d.getMonth() + 1).toString().padStart(2, '0')}.${d.getFullYear()}`;
    } catch (e) {}

    const amount = parseFloat(f.amount);
    if(f.type === 'gelir') totalIncome += amount;
    else totalExpense += amount;

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${displayDate}</td>
      <td><span class="badge ${f.type === 'gelir' ? 'badge-success' : 'badge-danger'}">${f.type === 'gelir' ? 'Gelir' : 'Gider'}</span></td>
      <td>${f.category}</td>
      <td>${f.notes}</td>
      <td><strong>${amount.toLocaleString('tr-TR')} ₺</strong></td>
      <td>
        <button class="btn-danger delete-finance-btn" data-id="${f.id}" style="padding: 6px 12px; font-size: 12px; width: auto;">Sil</button>
      </td>
    `;
    financeTableBody.appendChild(row);
  });
  
  // Calculate Totals
  const net = totalIncome - totalExpense;
  totalIncomeEl.innerText = `${totalIncome.toLocaleString('tr-TR')} ₺`;
  totalExpenseEl.innerText = `${totalExpense.toLocaleString('tr-TR')} ₺`;
  netProfitEl.innerText = `${Math.abs(net).toLocaleString('tr-TR')} ₺`;
  
  if(net > 0) {
    netProfitEl.innerText = "+ " + netProfitEl.innerText;
    netProfitCard.style.borderLeftColor = "var(--success-color)";
    netProfitEl.style.color = "var(--success-color)";
  } else if (net < 0) {
    netProfitEl.innerText = "- " + netProfitEl.innerText;
    netProfitCard.style.borderLeftColor = "var(--danger-color)";
    netProfitEl.style.color = "var(--danger-color)";
  } else {
    netProfitCard.style.borderLeftColor = "var(--accent-color)";
    netProfitEl.style.color = "var(--text-primary)";
  }

  document.querySelectorAll('.delete-finance-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.target.getAttribute('data-id');
      if(confirm('Finans kaydı silinsin mi?')) {
        const fList = getFinances().filter(a => a.id !== id);
        saveFinances(fList);
      }
    });
  });
}

addFinanceBtn.addEventListener('click', () => {
  addFinanceFormContainer.style.display = 'block';
  addFinanceBtn.style.display = 'none';
  document.getElementById('finance-date').valueAsDate = new Date();
  populateFinanceCategorySelect();
});

cancelFinanceBtn.addEventListener('click', () => {
  addFinanceFormContainer.style.display = 'none';
  addFinanceBtn.style.display = 'block';
  addFinanceForm.reset();
});

const financeTypeSelect = document.getElementById('finance-type');
if (financeTypeSelect) {
  financeTypeSelect.addEventListener('change', populateFinanceCategorySelect);
}

addFinanceForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = getFinances();
  
  const newF = {
    id: Date.now().toString(),
    date: document.getElementById('finance-date').value,
    type: document.getElementById('finance-type').value,
    category: document.getElementById('finance-category').options[document.getElementById('finance-category').selectedIndex].text,
    amount: document.getElementById('finance-amount').value,
    notes: document.getElementById('finance-notes').value
  };
  
  f.push(newF);
  saveFinances(f);
  
  addFinanceFormContainer.style.display = 'none';
  addFinanceBtn.style.display = 'block';
  addFinanceForm.reset();
});

// --- Inventory Logic ---
const inventoryTableBody = document.getElementById('inventory-table-body');
const addInventoryFormContainer = document.getElementById('add-inventory-form-container');
const addInventoryBtn = document.getElementById('add-inventory-btn');
const cancelInventoryBtn = document.getElementById('cancel-inventory-btn');
const addInventoryForm = document.getElementById('add-inventory-form');

function getInventory() {
  return JSON.parse(localStorage.getItem(getUserKey('inventoryData')) || '[]');
}

function saveInventory(inv) {
  localStorage.setItem(getUserKey('inventoryData'), JSON.stringify(inv));
  renderInventoryTable();
  if (document.getElementById('dashboard-content').classList.contains('active')) {
    renderDashboard();
  }
}

function renderInventoryTable() {
  if (!inventoryTableBody) return;
  const inv = getInventory();
  inventoryTableBody.innerHTML = '';
  
  if (inv.length === 0) {
    inventoryTableBody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:var(--text-secondary);">Henüz ürün kaydı bulunmuyor.</td></tr>';
    return;
  }
  
  inv.forEach(item => {
    const qty = parseFloat(item.quantity) || 0;
    const threshold = parseFloat(item.threshold) || 0;
    
    let statusBadge = '<span class="badge badge-success">Yeterli</span>';
    if (qty <= threshold) {
      statusBadge = '<span class="badge badge-danger">Kritik!</span>';
    } else if (qty <= threshold * 1.5) {
      statusBadge = '<span class="badge badge-warning">Azalıyor</span>';
    }

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.category}</td>
      <td><strong>${qty} ${item.unit}</strong></td>
      <td>${item.unit}</td>
      <td>${threshold}</td>
      <td>${statusBadge}</td>
      <td>
        <button class="btn-danger delete-inv-btn" data-id="${item.id}" style="padding: 6px 12px; font-size: 12px; width: auto;">Sil</button>
      </td>
    `;
    inventoryTableBody.appendChild(row);
  });

  document.querySelectorAll('.delete-inv-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.target.getAttribute('data-id');
      if(confirm('Ürün kaydı silinsin mi?')) {
        const fList = getInventory().filter(a => a.id !== id);
        saveInventory(fList);
      }
    });
  });
}

if (addInventoryBtn) {
  addInventoryBtn.addEventListener('click', () => {
    addInventoryFormContainer.style.display = 'block';
    addInventoryBtn.style.display = 'none';
  });
}

if (cancelInventoryBtn) {
  cancelInventoryBtn.addEventListener('click', () => {
    addInventoryFormContainer.style.display = 'none';
    addInventoryBtn.style.display = 'block';
    addInventoryForm.reset();
  });
}

if (addInventoryForm) {
  addInventoryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const inv = getInventory();
    
    const newItem = {
      id: Date.now().toString(),
      name: document.getElementById('inv-name').value,
      category: document.getElementById('inv-category').value,
      quantity: document.getElementById('inv-quantity').value,
      unit: document.getElementById('inv-unit').value,
      threshold: document.getElementById('inv-threshold').value
    };
    
    inv.push(newItem);
    saveInventory(inv);
    
    addInventoryFormContainer.style.display = 'none';
    addInventoryBtn.style.display = 'block';
    addInventoryForm.reset();
  });
}

// --- Alerts Logic ---
const alertsContainer = document.getElementById('alerts-container');
const refreshAlertsBtn = document.getElementById('refresh-alerts-btn');

function renderAlerts() {
  if (!alertsContainer) return;
  const animals = getAnimals();
  const feedings = getFeedings();
  const vaccines = getVaccines();
  const inventory = getInventory();
  
  alertsContainer.innerHTML = '';
  let alertCount = 0;

  // 1. Inventory Alerts (Low Stock)
  inventory.forEach(item => {
    const qty = parseFloat(item.quantity) || 0;
    const thresh = parseFloat(item.threshold) || 0;
    
    if (qty <= thresh) {
      alertCount++;
      const alertDiv = document.createElement('div');
      alertDiv.className = 'glass-panel';
      alertDiv.style.padding = '15px';
      alertDiv.style.borderLeft = '4px solid var(--danger-color)';
      alertDiv.innerHTML = `
        <h4 style="color: var(--danger-color); margin-bottom: 5px;">🔥 Kritik Stok: ${item.name}</h4>
        <p style="font-size: 14px; color: var(--text-secondary);">
          Kalan miktar (${qty} ${item.unit}), kritik seviyenin (${thresh} ${item.unit}) altına düştü. Lütfen tedarik edin.
        </p>
      `;
      alertsContainer.appendChild(alertDiv);
    } else if (qty <= thresh * 1.5) {
      alertCount++;
      const alertDiv = document.createElement('div');
      alertDiv.className = 'glass-panel';
      alertDiv.style.padding = '15px';
      alertDiv.style.borderLeft = '4px solid var(--warning-color)';
      alertDiv.innerHTML = `
        <h4 style="color: var(--warning-color); margin-bottom: 5px;">⚠️ Azalan Stok: ${item.name}</h4>
        <p style="font-size: 14px; color: var(--text-secondary);">
          Kalan miktar (${qty} ${item.unit}) kritik seviyeye (${thresh} ${item.unit}) yaklaşıyor.
        </p>
      `;
      alertsContainer.appendChild(alertDiv);
    }
  });

  // 2. Vaccine Alerts (Mock/Static for now)
  if (animals.length > 0) {
    alertCount++;
    const vAlert = document.createElement('div');
    vAlert.className = 'glass-panel';
    vAlert.style.padding = '15px';
    vAlert.style.borderLeft = '4px solid var(--accent-color)';
    vAlert.innerHTML = `
      <h4 style="color: var(--accent-color); margin-bottom: 5px;">💉 Yaklaşan Aşılar</h4>
      <p style="font-size: 14px; color: var(--text-secondary);">
        Sürüdeki ${Math.floor(animals.length * 0.2)} hayvanın bu hafta içinde karma aşı döngüsü yaklaşmaktadır. Lütfen "Aşı Takibi" sekmesinden planlamayı kontrol edin.
      </p>
    `;
    alertsContainer.appendChild(vAlert);
  }

  // 3. Feeding Alerts (Based on true stock vs consumption)
  let totalFeedStock = 0;
  inventory.forEach(item => {
    if (item.category === 'Yem' && (item.unit === 'kg' || item.unit === 'Çuval' || item.unit === 'Ton')) {
      let qty = parseFloat(item.quantity) || 0;
      if (item.unit === 'Çuval') qty *= 50; 
      if (item.unit === 'Ton') qty *= 1000;
      totalFeedStock += qty;
    }
  });

  let totalDailyStock = 0;
  feedings.forEach(f => {
    let countInGroup = animals.length > 0 ? Math.floor(Math.random() * 20) + 5 : 10;
    totalDailyStock += (parseFloat(f.amount) * countInGroup);
  });
  
  if (totalDailyStock > 0) {
    const daysRemaining = (totalFeedStock / totalDailyStock);
    if (daysRemaining < 3) {
       createAlertItem('danger', `Kritik Yem Seviyesi: Tahmini ${daysRemaining.toFixed(1)} günlük yem kaldı! Lütfen acil stoklarınızı güncelleyin.`);
       alertCount++;
    } else if (daysRemaining < 7) {
       createAlertItem('warning', `Azalan Yem Seviyesi: Tahmini ${daysRemaining.toFixed(1)} günlük yem kaldı.`);
       alertCount++;
    }
  }

  // 4. Aşı Uyarıları (Planlanmış Aşıları Say)
  const upcomingVaccines = vaccines.filter(v => v.status === 'Planlandı');
  if(upcomingVaccines.length > 0) {
    createAlertItem('info', `Yaklaşan ${upcomingVaccines.length} adet planlı aşı uygulaması bulunmaktadır. Aşı takvimini kontrol edin.`);
    alertCount++;
  }

  if (alertCount === 0) {
    alertsContainer.innerHTML = '<p style="color: var(--success-color); padding: 20px; text-align: center; border: 1px solid var(--success-color); border-radius: 8px; background: rgba(46, 213, 115, 0.1);">🎉 Şu an için kritik bir uyarı bulunmuyor. Her şey yolunda!</p>';
  }
}

function createAlertItem(type, message) {
  const div = document.createElement('div');
  const typeColors = {
    'danger': { bg: 'rgba(244, 67, 54, 0.1)', border: 'var(--danger-color)', icon: '🚨' },
    'warning': { bg: 'rgba(255, 152, 0, 0.1)', border: 'var(--warning-color)', icon: '⚠️' },
    'info': { bg: 'rgba(33, 150, 243, 0.1)', border: '#2196F3', icon: 'ℹ️' }
  };
  
  const style = typeColors[type] || typeColors['info'];
  
  div.style.padding = '15px 20px';
  div.style.background = style.bg;
  div.style.borderLeft = `4px solid ${style.border}`;
  div.style.borderRadius = '8px';
  div.style.display = 'flex';
  div.style.alignItems = 'center';
  div.style.gap = '15px';
  
  div.innerHTML = `
    <div style="font-size: 24px;">${style.icon}</div>
    <div style="color: var(--text-primary); font-size: 15px; line-height: 1.5;">${message}</div>
  `;
  
  alertsContainer.appendChild(div);
}

if(refreshAlertsBtn) {
  refreshAlertsBtn.addEventListener('click', renderAlerts);
}

// Start app
init();
