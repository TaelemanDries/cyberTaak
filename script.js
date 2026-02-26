const emailPhase = document.getElementById('email-phase');
const passwordPhase = document.getElementById('password-phase');
const breachPhase = document.getElementById('breach-phase');
const timerEl = document.getElementById('timer');
const stepAccount = document.getElementById('step-account');
const stepChange = document.getElementById('step-change');
const passwordForm = document.getElementById('password-form');
const feedback = document.getElementById('form-feedback');
const moneyEl = document.getElementById('money');
const trustEl = document.getElementById('trust');
const outcomeEl = document.getElementById('outcome');

let timer = 27;
let intervalId;
let roundStartedAt = 0;
let money = 100000;
let trust = 100;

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

function formatMoney(value) {
  return `€ ${value.toLocaleString('nl-BE')}`;
}

document.querySelectorAll('.email-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    startIncident();
  });
});

stepAccount.addEventListener('click', () => {
  stepAccount.disabled = true;
  stepAccount.textContent = '1) Account ✅';

  setTimeout(() => {
    stepChange.disabled = false;
  }, 8000);
});

stepChange.addEventListener('click', () => {
  stepChange.disabled = true;
  stepChange.textContent = '2) Wachtwoord veranderen ✅';

  setTimeout(() => {
    passwordForm.classList.remove('hidden');
  }, 7000);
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
