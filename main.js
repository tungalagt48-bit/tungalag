/* ========================
   НББ Систем — JavaScript
   ======================== */

// ── FORMAT ──
function fmt(n) {
  if (isNaN(n) || n === '') return '₮0';
  return '₮' + Math.round(n).toLocaleString('mn-MN');
}
function fmtPct(n) {
  if (isNaN(n)) return '0%';
  return n.toFixed(2) + '%';
}

// ── TABS ──
function switchCalc(id) {
  document.querySelectorAll('.calc-panel').forEach(p => p.classList.add('hidden'));
  document.querySelectorAll('.calc-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('calc-' + id).classList.remove('hidden');
  event.target.classList.add('active');
}

// ── SALARY CALCULATOR ──
function calcSalary() {
  const gross = parseFloat(document.getElementById('gross-salary').value) || 0;
  const empNDS = gross * 0.10;
  const haot = (gross - empNDS) * 0.10;
  const net = gross - empNDS - haot;
  const emplCost = gross * 0.125;
  const totalCost = gross + emplCost;

  document.getElementById('r-gross').textContent = fmt(gross);
  document.getElementById('r-emp-nds').textContent = '-' + fmt(empNDS);
  document.getElementById('r-haot').textContent = '-' + fmt(haot);
  document.getElementById('r-net').textContent = fmt(net);
  document.getElementById('r-emp-cost').textContent = fmt(emplCost);
  document.getElementById('r-total-cost').textContent = fmt(totalCost);
}

// ── VAT CALCULATOR ──
function calcVAT() {
  const amount = parseFloat(document.getElementById('vat-amount').value) || 0;
  const type = document.getElementById('vat-type').value;
  let base, tax, total;

  if (type === 'add') {
    base = amount;
    tax = amount * 0.10;
    total = amount + tax;
  } else {
    total = amount;
    base = amount / 1.10;
    tax = amount - base;
  }

  document.getElementById('vat-base').textContent = fmt(base);
  document.getElementById('vat-tax').textContent = fmt(tax);
  document.getElementById('vat-total').textContent = fmt(total);
}

// ── INCOME TAX ──
function calcIncome() {
  const income = parseFloat(document.getElementById('income-amount').value) || 0;
  const expense = parseFloat(document.getElementById('income-expense').value) || 0;
  const taxable = Math.max(0, income - expense);
  // Mongolia: 10% up to 3B, 25% above
  const threshold = 3000000000;
  let rate, tax;
  if (taxable <= threshold) {
    rate = 0.10; tax = taxable * rate;
  } else {
    rate = 0.25; tax = taxable * rate;
  }
  const net = taxable - tax;

  document.getElementById('inc-gross').textContent = fmt(income);
  document.getElementById('inc-expense').textContent = '-' + fmt(expense);
  document.getElementById('inc-taxable').textContent = fmt(taxable);
  document.getElementById('inc-rate').textContent = (rate * 100) + '%';
  document.getElementById('inc-tax').textContent = fmt(tax);
  document.getElementById('inc-net').textContent = fmt(net);
}

// ── PERCENT CALCULATOR ──
function calcPercent() {
  const base = parseFloat(document.getElementById('pct-base').value) || 0;
  const rate = parseFloat(document.getElementById('pct-rate').value) || 0;
  const type = document.getElementById('pct-type').value;
  const secondWrap = document.getElementById('pct-second-wrap');

  if (type === 'what') {
    secondWrap.style.display = 'block';
  } else {
    secondWrap.style.display = 'none';
  }

  let r1text = '₮0', r2text = '₮0', r3text = '₮0';
  let l1 = 'Үндсэн дүн', l2 = 'Хувийн дүн', l3 = 'Үр дүн';

  if (type === 'of') {
    const pctAmt = base * rate / 100;
    r1text = fmt(base); r2text = rate + '%'; r3text = fmt(pctAmt);
    l2 = 'Хувь'; l3 = base + ' дүнгийн ' + rate + '% = ';
  } else if (type === 'add') {
    const added = base * rate / 100;
    const total = base + added;
    r1text = fmt(base); r2text = '+' + fmt(added) + ' (' + rate + '%)'; r3text = fmt(total);
    l2 = 'Нэмэгдэх дүн'; l3 = 'Нийт дүн';
  } else if (type === 'sub') {
    const subbed = base * rate / 100;
    const total = base - subbed;
    r1text = fmt(base); r2text = '-' + fmt(subbed) + ' (' + rate + '%)'; r3text = fmt(total);
    l2 = 'Хасагдах дүн'; l3 = 'Үлдэх дүн';
  } else if (type === 'what') {
    const second = parseFloat(document.getElementById('pct-second').value) || 0;
    const pct = base !== 0 ? (second / base * 100) : 0;
    r1text = fmt(base); r2text = fmt(second); r3text = pct.toFixed(4) + '%';
    l1 = 'Нийт дүн'; l2 = 'Харьцуулах дүн'; l3 = 'Хувь';
  }

  document.getElementById('pct-label-1').textContent = l1;
  document.getElementById('pct-label-2').textContent = l2;
  document.getElementById('pct-label-3').textContent = l3;
  document.getElementById('pct-r1').textContent = r1text;
  document.getElementById('pct-r2').textContent = r2text;
  document.getElementById('pct-r3').textContent = r3text;
}

// ── ACCOUNTS DATA ──
const accounts = [
  { num: '1110', name: 'Мөнгөн хөрөнгө', cat: 'asset', catLabel: 'Хөрөнгө', type: 'Эргэлтийн' },
  { num: '1120', name: 'Банкны данс', cat: 'asset', catLabel: 'Хөрөнгө', type: 'Эргэлтийн' },
  { num: '1130', name: 'Богино хугацааны хөрөнгө оруулалт', cat: 'asset', catLabel: 'Хөрөнгө', type: 'Эргэлтийн' },
  { num: '1210', name: 'Авлага', cat: 'asset', catLabel: 'Хөрөнгө', type: 'Эргэлтийн' },
  { num: '1220', name: 'Татварын авлага', cat: 'asset', catLabel: 'Хөрөнгө', type: 'Эргэлтийн' },
  { num: '1310', name: 'Бараа материал', cat: 'asset', catLabel: 'Хөрөнгө', type: 'Эргэлтийн' },
  { num: '1410', name: 'Урьдчилж төлсөн зардал', cat: 'asset', catLabel: 'Хөрөнгө', type: 'Эргэлтийн' },
  { num: '2110', name: 'Үндсэн хөрөнгө', cat: 'asset', catLabel: 'Хөрөнгө', type: 'Эргэлтийн бус' },
  { num: '2120', name: 'Биет бус хөрөнгө', cat: 'asset', catLabel: 'Хөрөнгө', type: 'Эргэлтийн бус' },
  { num: '2130', name: 'Хөрөнгө оруулалтын үл хөдлөх хөрөнгө', cat: 'asset', catLabel: 'Хөрөнгө', type: 'Эргэлтийн бус' },
  { num: '3110', name: 'Нийлүүлэгчийн өглөг', cat: 'liability', catLabel: 'Өр төлбөр', type: 'Богино хугацааны' },
  { num: '3120', name: 'Татварын өглөг', cat: 'liability', catLabel: 'Өр төлбөр', type: 'Богино хугацааны' },
  { num: '3130', name: 'Цалингийн өглөг', cat: 'liability', catLabel: 'Өр төлбөр', type: 'Богино хугацааны' },
  { num: '3140', name: 'НДШ өглөг', cat: 'liability', catLabel: 'Өр төлбөр', type: 'Богино хугацааны' },
  { num: '3150', name: 'НӨАТ өглөг', cat: 'liability', catLabel: 'Өр төлбөр', type: 'Богино хугацааны' },
  { num: '3210', name: 'Урт хугацааны зээл', cat: 'liability', catLabel: 'Өр төлбөр', type: 'Урт хугацааны' },
  { num: '4110', name: 'Өөрийн хөрөнгө', cat: 'equity', catLabel: 'Өмч', type: 'Өмч' },
  { num: '4120', name: 'Хуримтлагдсан ашиг', cat: 'equity', catLabel: 'Өмч', type: 'Өмч' },
  { num: '4130', name: 'Нэмж төлөгдсөн капитал', cat: 'equity', catLabel: 'Өмч', type: 'Өмч' },
  { num: '5110', name: 'Борлуулалтын орлого', cat: 'income', catLabel: 'Орлого', type: 'Үйл ажиллагааны' },
  { num: '5120', name: 'Үйлчилгээний орлого', cat: 'income', catLabel: 'Орлого', type: 'Үйл ажиллагааны' },
  { num: '5130', name: 'Хүүний орлого', cat: 'income', catLabel: 'Орлого', type: 'Бусад' },
  { num: '6110', name: 'Борлуулалтын өртөг', cat: 'expense', catLabel: 'Зардал', type: 'Өртөг' },
  { num: '6120', name: 'Цалин хөлс', cat: 'expense', catLabel: 'Зардал', type: 'Үйл ажиллагааны' },
  { num: '6130', name: 'Элэгдэл, хорогдол', cat: 'expense', catLabel: 'Зардал', type: 'Үйл ажиллагааны' },
  { num: '6140', name: 'Түрээсийн зардал', cat: 'expense', catLabel: 'Зардал', type: 'Үйл ажиллагааны' },
  { num: '6150', name: 'Маркетингийн зардал', cat: 'expense', catLabel: 'Зардал', type: 'Үйл ажиллагааны' },
  { num: '6160', name: 'Захиргааны зардал', cat: 'expense', catLabel: 'Зардал', type: 'Үйл ажиллагааны' },
  { num: '6170', name: 'Хүүний зардал', cat: 'expense', catLabel: 'Зардал', type: 'Санхүүгийн' },
  { num: '6180', name: 'Татварын зардал', cat: 'expense', catLabel: 'Зардал', type: 'Татвар' },
];

let currentFilter = 'all';
let currentSearch = '';

function renderAccounts() {
  const list = document.getElementById('account-list');
  const filtered = accounts.filter(a => {
    const matchFilter = currentFilter === 'all' || a.cat === currentFilter;
    const q = currentSearch.toLowerCase();
    const matchSearch = !q || a.num.includes(q) || a.name.toLowerCase().includes(q) || a.catLabel.toLowerCase().includes(q);
    return matchFilter && matchSearch;
  });

  if (filtered.length === 0) {
    list.innerHTML = '<div style="padding:32px;text-align:center;color:var(--text3)">Илэрц олдсонгүй</div>';
    return;
  }

  list.innerHTML = filtered.map(a => `
    <div class="account-row">
      <span class="account-num">${a.num}</span>
      <span class="account-name">${a.name}</span>
      <span><span class="account-cat cat-${a.cat}">${a.catLabel}</span></span>
      <span class="account-type">${a.type}</span>
    </div>
  `).join('');
}

function searchAccounts() {
  currentSearch = document.getElementById('account-search').value;
  renderAccounts();
}

function filterAccounts(cat, btn) {
  currentFilter = cat;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderAccounts();
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  renderAccounts();
  calcSalary();

  // Animate stats on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.feature-card, .report-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
});
