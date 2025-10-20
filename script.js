const form = document.getElementById("form");
const fields = {
  name: document.getElementById("name"),
  surname: document.getElementById("surname"),
  email: document.getElementById("email"),
  password: document.getElementById("password"),
};
const submitBtn = document.getElementById("submitBtn");

const toggle = document.getElementById("togglePassword");
toggle.addEventListener("click", function () {
  const type = fields.password.type === "password" ? "text" : "password";
  fields.password.type = type;
  this.textContent = type === "password" ? "👁️" : "🙈";
});

// Регулярки
const nameRegex = /^[A-ZА-ЯІЇЄ][a-zа-яіїє']+$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = {
  length: /.{8,}/,
  upper: /[A-ZА-Я]/,
  lower: /[a-zа-я]/,
  digit: /\d/,
  special: /[!@#$%^&*]/,
};

// Валідація одного поля
function validateField(field) {
  let value = field.value.trim();
  let error = field.nextElementSibling;

  if (field === fields.name) {
    if (!value) error.textContent = "Поле обов'язкове";
    else if (!nameRegex.test(value)) error.textContent = "Початок з великої та тільки букви";
    else { error.textContent = ""; field.className = "valid"; return true; }
  }

  if (field === fields.surname) {
    if (!value) error.textContent = "Поле обов'язкове";
    else if (!nameRegex.test(value)) error.textContent = "Невірний формат прізвища";
    else { error.textContent = ""; field.className = "valid"; return true; }
  }

  if (field === fields.email) {
    if (!value) error.textContent = "Поле обов'язкове";
    else if (!emailRegex.test(value)) error.textContent = "Невірний формат e-mail";
    else { error.textContent = ""; field.className = "valid"; return true; }
  }

  if (field === fields.password) {
    if (!value) error.textContent = "Поле обов'язкове";
    else if (!passwordRegex.length.test(value)) error.textContent = "Мінімум 8 символів";
    else if (!passwordRegex.upper.test(value)) error.textContent = "Хоча б одна велика літера";
    else if (!passwordRegex.lower.test(value)) error.textContent = "Хоча б одна маленька літера";
    else if (!passwordRegex.digit.test(value)) error.textContent = "Має містити цифру";
    else if (!passwordRegex.special.test(value)) error.textContent = "Має містити спецсимвол (!@#$...)";
    else { error.textContent = ""; field.className = "valid"; return true; }
  }

  field.className = "invalid";
  return false;
}

// Жива валідація
Object.values(fields).forEach((field) => {
  field.addEventListener("input", () => {
    validateField(field);
    submitBtn.disabled = !Object.values(fields).every((f) => validateField(f));
  });
});

// Відправка
form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!submitBtn.disabled) {
    console.log({
      name: fields.name.value,
      surname: fields.surname.value,
      email: fields.email.value,
    });
    alert("Успішно відправлено!");
  }
});
