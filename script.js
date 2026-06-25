const screens = {
  splash: document.getElementById('splash'),
  signup: document.getElementById('signup'),
  plans: document.getElementById('plans'),
  payment: document.getElementById('payment'),
  dashboard: document.getElementById('dashboard')
};

const state = {
  name: '',
  cpf: '',
  phone: '',
  plan: null,
  paymentMethod: 'Pix'
};

function showScreen(id) {
  Object.values(screens).forEach((screen) => screen.classList.remove('active'));
  screens[id].classList.add('active');
}

function formatPlanLabel(plan) {
  const map = {
    mensal: 'Plano Mensal',
    semestral: 'Plano Semestral',
    anual: 'Plano Anual'
  };
  return map[plan] || 'Plano';
}

function formatPrice(plan) {
  const map = {
    mensal: 'R$ 130,00 / mês',
    semestral: 'R$ 115,00 a cada 6 meses',
    anual: 'R$ 100,00 / ano'
  };
  return map[plan] || 'Preço a definir';
}

function renderDashboard() {
  const plan = state.plan;
  document.getElementById('dashboardName').textContent = `Olá, ${state.name.split(' ')[0] || 'aluno'}`;
  document.getElementById('dashboardPlan').textContent = formatPlanLabel(plan);

  const usageMap = {
    mensal: '14 dias ativos',
    semestral: '31 dias ativos',
    anual: '48 dias ativos'
  };

  document.getElementById('dashboardDays').textContent = 'Seg, Qua e Sex';
  document.getElementById('dashboardUsage').textContent = usageMap[plan] || 'Em análise';
  document.getElementById('dashboardInstructor').textContent = 'Instrutor de treino funcional e musculação';
}

window.addEventListener('load', () => {
  setTimeout(() => showScreen('signup'), 1800);
});

document.getElementById('signupForm').addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const cpf = document.getElementById('cpf').value.replace(/[^\d]/g, '');
  const phone = document.getElementById('phone').value.replace(/[^\d]/g, '');
  const errorBox = document.getElementById('signupError');

  if (!name || cpf.length !== 11 || phone.length < 10) {
    errorBox.textContent = 'Preencha nome, CPF com 11 dígitos e telefone válido.';
    return;
  }

  state.name = name;
  state.cpf = cpf;
  state.phone = phone;
  errorBox.textContent = '';
  showScreen('plans');
});

document.querySelectorAll('.plan-card').forEach((card) => {
  card.addEventListener('click', () => {
    state.plan = card.dataset.plan;
    document.getElementById('planSummary').textContent = formatPlanLabel(state.plan);
    document.getElementById('planPrice').textContent = formatPrice(state.plan);
    showScreen('payment');
  });
});

document.getElementById('paymentForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const checked = document.querySelector('input[name="payment"]:checked');
  state.paymentMethod = checked ? checked.value : 'Pix';
  renderDashboard();
  showScreen('dashboard');
});
