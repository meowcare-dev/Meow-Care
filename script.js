// ===================== MeowCare — app logic =====================

const NAV_ICONS = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-7 9 7"/><path d="M5 10v9h14v-9"/></svg>',
  booking: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.4 8.4 0 01-8.9 8.4 8.6 8.6 0 01-3.8-.9L3 20l1.1-4A8.4 8.4 0 013 11.5 8.4 8.4 0 0111.5 3a8.4 8.4 0 018.4 8.4"/></svg>',
  profile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>'
};

// Screens that show a bottom nav bar, and which nav tab is active on each.
const NAV_SCREENS = {
  home: 'home',
  vetlist: 'booking',
  grooming: 'booking',
  homegrooming: 'booking',
  hotel: 'booking',
  health: 'profile',
  profile: 'profile'
};

function buildBottomNav(activeKey){
  const items = [
    {key:'home', label:'Home', target:'home'},
    {key:'booking', label:'Booking', target:'vetlist'},
    {key:'chat', label:'Chat', target:null},
    {key:'profile', label:'Profile', target:'profile'}
  ];
  return items.map(it => {
    const isActive = it.key === activeKey;
    const action = it.target ? `goTo('${it.target}')` : `showToast('Fitur Chat segera hadir')`;
    return `<button class="nav-item ${isActive ? 'active' : ''}" onclick="${action}">
      ${NAV_ICONS[it.key]}
      <span>${it.label}</span>
    </button>`;
  }).join('');
}

function renderAllNavs(){
  Object.entries(NAV_SCREENS).forEach(([screenKey, activeKey]) => {
    const el = document.getElementById(`nav-${screenKey}`);
    if(el) el.innerHTML = buildBottomNav(activeKey);
  });
}

function goTo(screenKey){
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(`screen-${screenKey}`);
  if(target){
    target.classList.add('active');
    const scroller = target.querySelector('.screen-scroll');
    if(scroller) scroller.scrollTop = 0;
  }
}

function showToast(msg){
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

// ---------------- Auth: tab switcher ----------------
function setAuthTab(tab){
  const isMasuk = tab === 'masuk';
  document.getElementById('tab-masuk').classList.toggle('active', isMasuk);
  document.getElementById('tab-daftar').classList.toggle('active', !isMasuk);
  document.getElementById('form-masuk').style.display = isMasuk ? 'block' : 'none';
  document.getElementById('form-daftar').style.display = isMasuk ? 'none' : 'block';
  document.getElementById('auth-error').classList.remove('show');

  const switchLine = document.getElementById('switch-line');
  switchLine.innerHTML = isMasuk
    ? 'Belum punya akun? <a onclick="setAuthTab(\'daftar\')">Daftar di sini</a>'
    : 'Sudah punya akun? <a onclick="setAuthTab(\'masuk\')">Masuk di sini</a>';
}

function togglePw(inputId, btn){
  const input = document.getElementById(inputId);
  const showing = input.type === 'text';
  input.type = showing ? 'password' : 'text';
}

function submitAuth(event, mode){
  event.preventDefault();
  const form = event.target;
  const inputs = form.querySelectorAll('input[required]');
  let ok = true;
  inputs.forEach(i => { if(!i.value.trim()) ok = false; });

  const errorBox = document.getElementById('auth-error');
  if(!ok){
    errorBox.classList.add('show');
    return false;
  }
  errorBox.classList.remove('show');

  // Grab a display name / email for the profile screen (demo only — no real auth)
  let name = 'Cat Lover';
  let email = 'catlover@email.com';
  if(mode === 'daftar'){
    const nameInput = form.querySelector('input[type="text"]');
    const emailInput = form.querySelector('input[type="email"]');
    if(nameInput && nameInput.value.trim()) name = nameInput.value.trim();
    if(emailInput && emailInput.value.trim()) email = emailInput.value.trim();
  } else {
    const emailInput = form.querySelector('input[type="email"]');
    if(emailInput && emailInput.value.trim()){
      email = emailInput.value.trim();
      name = email.split('@')[0];
    }
  }
  applyUser(name, email);
  goTo('home');
  showToast(mode === 'masuk' ? `Selamat datang kembali, ${name}!` : `Akun berhasil dibuat. Halo, ${name}!`);
  return false;
}

function continueAsGuest(){
  applyUser('Tamu', 'Mode tamu — beberapa fitur terbatas');
  goTo('home');
  showToast('Masuk sebagai Tamu');
}

function applyUser(name, email){
  document.getElementById('home-greeting').textContent = `Hai, ${name}! 🐾`;
  document.getElementById('profile-name').textContent = name;
  document.getElementById('profile-email').textContent = email;
  document.getElementById('profile-initial').textContent = (name.trim()[0] || 'C').toUpperCase();
}

function logout(){
  applyUser('Cat Lover', 'catlover@email.com');
  setAuthTab('masuk');
  goTo('auth');
  showToast('Kamu telah keluar');
}

// ---------------- Shared catalog for Vet / Grooming / Cat Hotel ----------------
const CATALOG = {
  vet: {
    v1: { name:'Klinik Hewan Bandung', type:'Veterinary Clinic', rating:'4.8', reviews:'120', distance:'1.2 km',
      thumb:'linear-gradient(160deg,#C9BBFF,#8F6BFF)', dateLabel:'Pilih Tanggal',
      info:[['Jam Buka','08.00 - 20.00'],['Alamat','Jl. Pasteur No.123, Bandung'],['Telepon','0812-3456-7890'],['Layanan','Konsultasi, Vaksin, Operasi, Rawat Inap, Laboratorium']] },
    v2: { name:'Happy Paws Clinic', type:'Veterinary Clinic', rating:'4.7', reviews:'89', distance:'2.1 km',
      thumb:'linear-gradient(160deg,#FFC9DC,#FF8FB1)', dateLabel:'Pilih Tanggal',
      info:[['Jam Buka','09.00 - 21.00'],['Alamat','Jl. Cihampelas No.56, Bandung'],['Telepon','0813-2233-4455'],['Layanan','Konsultasi, Vaksin, Grooming Medis']] },
    v3: { name:'Pet Care Veterinary', type:'Veterinary Clinic', rating:'4.6', reviews:'75', distance:'2.5 km',
      thumb:'linear-gradient(160deg,#BEE7D8,#3FB27F)', dateLabel:'Pilih Tanggal',
      info:[['Jam Buka','09.00 - 19.00'],['Alamat','Jl. Dago No.88, Bandung'],['Telepon','0812-9988-7766'],['Layanan','Konsultasi, Operasi, Laboratorium']] }
  },
  grooming: {
    g1: { name:'Meow Grooming Studio', type:'Cat Grooming Salon', rating:'4.7', reviews:'95', distance:'1.5 km',
      thumb:'linear-gradient(160deg,#FFC9DC,#FF8FB1)', dateLabel:'Pilih Tanggal Grooming',
      info:[['Jam Buka','09.00 - 18.00'],['Alamat','Jl. Riau No.12, Bandung'],['Telepon','0811-2345-6789'],['Paket','Mandi & Kering mulai Rp150.000']] },
    g2: { name:'Fluffy Cat Grooming', type:'Cat Grooming Salon', rating:'4.6', reviews:'78', distance:'2.3 km',
      thumb:'linear-gradient(160deg,#C9BBFF,#8F6BFF)', dateLabel:'Pilih Tanggal Grooming',
      info:[['Jam Buka','10.00 - 19.00'],['Alamat','Jl. Setiabudi No.20, Bandung'],['Telepon','0812-3344-5566'],['Paket','Mandi & Kering mulai Rp130.000']] },
    g3: { name:'Kitty Care Salon', type:'Cat Grooming Salon', rating:'4.8', reviews:'110', distance:'3.1 km',
      thumb:'linear-gradient(160deg,#FFE1A8,#F6B93B)', dateLabel:'Pilih Tanggal Grooming',
      info:[['Jam Buka','08.30 - 17.30'],['Alamat','Jl. Braga No.5, Bandung'],['Telepon','0813-7788-9900'],['Paket','Mandi & Kering mulai Rp160.000']] }
  },
  hotel: {
    h1: { name:'Meow Hotel & Care', type:'Cat Hotel', rating:'4.8', reviews:'100', distance:'1.4 km',
      thumb:'linear-gradient(160deg,#C9BBFF,#8F6BFF)', dateLabel:'Pilih Tanggal Check-in',
      info:[['Jam Check-in','12.00 - 20.00'],['Alamat','Jl. Sukajadi No.9, Bandung'],['Telepon','0811-6655-4433'],['Tarif','Rp120.000 / malam']] },
    h2: { name:'Paw Staycation', type:'Cat Hotel', rating:'4.7', reviews:'88', distance:'2.0 km',
      thumb:'linear-gradient(160deg,#FFE1A8,#F6B93B)', dateLabel:'Pilih Tanggal Check-in',
      info:[['Jam Check-in','13.00 - 21.00'],['Alamat','Jl. Ciumbuleuit No.31, Bandung'],['Telepon','0812-1122-3344'],['Tarif','Rp100.000 / malam']] },
    h3: { name:'Catty Rooms', type:'Cat Hotel', rating:'4.6', reviews:'70', distance:'2.8 km',
      thumb:'linear-gradient(160deg,#BEE7D8,#3FB27F)', dateLabel:'Pilih Tanggal Check-in',
      info:[['Jam Check-in','12.00 - 19.00'],['Alamat','Jl. Ir. H. Juanda No.44, Bandung'],['Telepon','0813-5566-7788'],['Tarif','Rp110.000 / malam']] }
  }
};

const CATEGORY_LABEL = { vet:'dokter hewan', grooming:'grooming', hotel:'cat hotel' };

let currentDetail = null; // { category, id, backTarget }

function showDetail(category, id, backTarget){
  const item = CATALOG[category] && CATALOG[category][id];
  if(!item) return;
  currentDetail = { category, id, backTarget };

  document.getElementById('detail-photo').style.background = item.thumb;
  document.getElementById('detail-name').textContent = item.name;
  document.getElementById('detail-type').textContent = item.type;
  document.getElementById('detail-rating').textContent = `★ ${item.rating}`;
  document.getElementById('detail-reviews').textContent = `(${item.reviews} Ulasan)`;
  document.getElementById('detail-distance').textContent = `📍 ${item.distance}`;
  document.getElementById('detail-date-label').textContent = item.dateLabel;

  document.getElementById('detail-info-list').innerHTML = item.info.map(([label, value]) => `
    <div class="info-row"><span class="label">${label}</span><span class="value">${value}</span></div>
  `).join('');

  buildDateChips();
  goTo('detail');
}

function backFromDetail(){
  goTo(currentDetail && currentDetail.backTarget ? currentDetail.backTarget : 'home');
}

function confirmDetailBooking(){
  if(!currentDetail) { goTo('home'); return; }
  const item = CATALOG[currentDetail.category][currentDetail.id];
  const activeChip = document.querySelector('.day-chip.active .n');
  const dateText = activeChip ? activeChip.textContent : '';
  const label = CATEGORY_LABEL[currentDetail.category] || 'layanan';

  document.getElementById('confirm-title').textContent = 'Jadwal Berhasil Dipilih!';
  document.getElementById('confirm-message').textContent =
    `Booking ${label} kamu di ${item.name} untuk ${dateText} sudah tercatat. Sampai jumpa!`;
  goTo('confirm');
}

function backFromConfirm(){
  goTo(currentDetail ? 'detail' : 'home');
}

// ---------------- Date chips (reused inside the shared detail screen) ----------------
function buildDateChips(){
  const days = [
    {d:'Hari Ini', n:'20 Mei'},
    {d:'Sel', n:'21 Mei'},
    {d:'Rab', n:'22 Mei'},
    {d:'Kam', n:'23 Mei'},
    {d:'Jum', n:'24 Mei'},
    {d:'Sab', n:'25 Mei'}
  ];
  const row = document.getElementById('date-row');
  row.innerHTML = days.map((day, idx) => `
    <button class="day-chip ${idx === 0 ? 'active' : ''}" onclick="selectDay(this)">
      <div class="d">${day.d}</div>
      <div class="n">${day.n}</div>
    </button>
  `).join('');
}

function selectDay(btn){
  btn.parentElement.querySelectorAll('.day-chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
}

// ---------------- Filter chips (vet list) ----------------
document.addEventListener('click', (e) => {
  const chip = e.target.closest('.chip-row .filter-chip');
  if(chip){
    chip.parentElement.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
  }
});

// ---------------- Health record tab strip ----------------
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.tab-strip button');
  if(btn){
    btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
});

// ---------------- init ----------------
document.addEventListener('DOMContentLoaded', () => {
  renderAllNavs();
  buildDateChips();

  // Datang dari landing page (mis. tombol "Masuk" / "Mulai Sekarang, Gratis")
  if(window.location.hash === '#auth'){
    goTo('auth');
  }
});
