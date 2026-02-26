const emailPhase = document.getElementById('email-phase');
const passwordPhase = document.getElementById('password-phase');
const breachPhase = document.getElementById('breach-phase');
const timerEl = document.getElementById('timer');
const passwordForm = document.getElementById('password-form');
const feedback = document.getElementById('form-feedback');
const moneyEl = document.getElementById('money');
const trustEl = document.getElementById('trust');
const outcomeEl = document.getElementById('outcome');
const passwordChangeBtn = document.getElementById('password-change');
const wrongModal = document.getElementById('wrong-modal');
const previewPage = document.getElementById('preview-page');
const closeModalBtn = document.getElementById('close-modal');

let timer = 27;
let intervalId;
let roundStartedAt = 0;
let money = 100000;
let trust = 100;
let accountVisited = false;

function showPhase(phase) {
  [emailPhase, passwordPhase, breachPhase].forEach((p) => p.classList.remove('active'));
  phase.classList.add('active');
}

function startIncident() {
  showPhase(passwordPhase);
  roundStartedAt = Date.now();

  intervalId = setInterval(() => {
    timer -= 1;
    timerEl.textContent = String(timer);

    if (timer <= 0) {
      clearInterval(intervalId);
      showBreach();
    }
  }, 1000);
}

function showBreach() {
  showPhase(breachPhase);
}

function showWrongModal(pageName) {
  previewPage.textContent = pageName;
  wrongModal.classList.remove('hidden');
}

function hideWrongModal() {
  wrongModal.classList.add('hidden');
}

function formatMoney(value) {
  return `€ ${value.toLocaleString('nl-BE')}`;
}

document.querySelectorAll('.email-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    startIncident();
  });
});

document.querySelectorAll('.portal-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const action = btn.dataset.action;

    if (action === 'account') {
      accountVisited = true;
      btn.textContent = 'Account ✅';
      btn.disabled = true;

      setTimeout(() => {
        passwordChangeBtn.disabled = false;
      }, 5000);

      return;
    }

    if (action === 'password') {
      if (!accountVisited) {
        showWrongModal('Toegang geweigerd');
        return;
      }

      btn.textContent = 'Wachtwoord veranderen ✅';
      btn.disabled = true;

      setTimeout(() => {
        passwordForm.classList.remove('hidden');
      }, 7000);

      return;
    }

    showWrongModal(btn.dataset.preview || 'Onbekende pagina');
  });
});

closeModalBtn.addEventListener('click', hideWrongModal);

wrongModal.addEventListener('click', (event) => {
  if (event.target.classList.contains('wrong-backdrop')) {
    hideWrongModal();
  }
});

passwordForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const pass1 = document.getElementById('pass1').value;
  const pass2 = document.getElementById('pass2').value;
  const elapsed = (Date.now() - roundStartedAt) / 1000;

  if (pass1 !== pass2) {
    feedback.textContent = 'Wachtwoorden komen niet overeen.';
    return;
  }

  if (elapsed < 35) {
    feedback.textContent =
      'Extra beveiligingscontrole bezig... dit duurt langer dan verwacht.';
    return;
  }

  feedback.textContent =
    'Opslaan gelukt, maar jammer genoeg was de hacker al sneller.';
});

document.querySelectorAll('.choice-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const moneyChange = Number(btn.dataset.money);
    const trustChange = Number(btn.dataset.trust);

    money = Math.max(0, money + moneyChange);
    trust = Math.max(0, Math.min(100, trust + trustChange));

    moneyEl.textContent = formatMoney(money);
    const emoji = trust > 70 ? '🙂' : trust > 40 ? '😟' : '😡';
    trustEl.textContent = `${trust}% ${emoji}`;

    const tone = moneyChange < -10000 || trustChange < 0 ? 'Foute zet!' : 'Goede reactie!';
    outcomeEl.textContent = `${tone} Gevolg: ${moneyChange} euro, ${trustChange}% vertrouwen.`;
  });
});
