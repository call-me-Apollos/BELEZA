
const VALID_CREDENTIALS = [
  { phone: '0781234567', password: 'beleza1' },
  { phone: '0791234567', password: 'hello123' },
  { phone: '+250796476125', password: 'admin123' }
];

const phoneInput = document.getElementById('phone');
const pwInput = document.getElementById('password');
const loginBtn = document.getElementById('loginBtn');
const overlay = document.getElementById('successOverlay');
const togglePw = document.getElementById('togglePw');

let phoneOk = false;
let pwOk = false;

phoneInput.addEventListener('input', () => {
  phoneOk = phoneInput.value.trim().length >= 9;
  updateBtn();
});

pwInput.addEventListener('input', () => {
  pwOk = pwInput.value.length >= 6;
  updateBtn();
});

function updateBtn() {
  loginBtn.disabled = !(phoneOk && pwOk);
}

togglePw.addEventListener('click', () => {
  pwInput.type = pwInput.type === 'password' ? 'text' : 'password';
});

loginBtn.addEventListener('click', () => {
  const phone = phoneInput.value.trim();
  const password = pwInput.value;

  const user = VALID_CREDENTIALS.find(
    u => u.phone === phone && u.password === password
  );

  if (user) {
    overlay.classList.add('show');

    setTimeout(() => {
      window.location.href = "home.html";
    }, 1500);
  } else {
    alert("Invalid phone number or password");
  }
});
