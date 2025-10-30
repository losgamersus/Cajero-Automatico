// Base de datos simulada de cuentas
const accounts = [
  { cardNumber: "1111", pin: "1234", name: "Juan Pérez", balance: 1200, history: [] },
  { cardNumber: "2222", pin: "4321", name: "María López", balance: 800, history: [] }
];

let currentUser = null;

// Iniciar sesión
function login() {
  const card = document.getElementById("card-number").value.trim();
  const pin = document.getElementById("pin").value.trim();
  const msg = document.getElementById("login-message");

  const user = accounts.find(acc => acc.cardNumber === card && acc.pin === pin);

  if (user) {
    currentUser = user;
    msg.textContent = "";
    document.getElementById("login-screen").classList.remove("active");
    document.getElementById("menu-screen").classList.add("active");
    document.getElementById("user-name").textContent = user.name;
  } else {
    msg.textContent = "Tarjeta o PIN incorrectos.";
  }
}

// Mostrar saldo
function checkBalance() {
  const balanceText = document.getElementById("balance");
  balanceText.textContent = `Saldo actual: S/. ${currentUser.balance.toFixed(2)}`;
}

// Mostrar pantalla de retiro
function showWithdraw() {
  switchScreen("withdraw-screen");
}

// Mostrar pantalla de depósito
function showDeposit() {
  switchScreen("deposit-screen");
}

// Volver al menú
function goMenu() {
  switchScreen("menu-screen");
}

// Función de retiro
function withdraw() {
  const amount = Number(document.getElementById("withdraw-amount").value);
  const msg = document.getElementById("withdraw-message");

  // Validaciones con lógica matemática
  if (isNaN(amount) || amount <= 0) {
    msg.textContent = "Ingrese un monto válido.";
    return;
  }

  if (amount % 10 !== 0) {
    msg.textContent = "Solo se permiten múltiplos de 10.";
    return;
  }

  if (amount > currentUser.balance) {
    msg.textContent = "Saldo insuficiente.";
    return;
  }

  currentUser.balance -= amount;
  currentUser.history.push({ type: "Retiro", amount, date: new Date().toLocaleString() });
  msg.textContent = `Retiro exitoso de S/. ${amount.toFixed(2)}.`;
  document.getElementById("withdraw-amount").value = "";
}

// Función de depósito
function deposit() {
  const amount = Number(document.getElementById("deposit-amount").value);
  const msg = document.getElementById("deposit-message");

  if (isNaN(amount) || amount <= 0) {
    msg.textContent = "Ingrese un monto válido.";
    return;
  }

  currentUser.balance += amount;
  currentUser.history.push({ type: "Depósito", amount, date: new Date().toLocaleString() });
  msg.textContent = `Depósito exitoso de S/. ${amount.toFixed(2)}.`;
  document.getElementById("deposit-amount").value = "";
}

// Mostrar historial de transacciones
function showHistory() {
  const div = document.getElementById("transactions");
  if (currentUser.history.length === 0) {
    div.innerHTML = "<p>No hay transacciones registradas.</p>";
  } else {
    div.innerHTML = "<h3>Historial de transacciones:</h3>" + 
      currentUser.history.map(h => `<p>${h.date} - ${h.type}: S/. ${h.amount.toFixed(2)}</p>`).join("");
  }
}

// Cerrar sesión
function logout() {
  currentUser = null;
  document.getElementById("menu-screen").classList.remove("active");
  document.getElementById("withdraw-screen").classList.remove("active");
  document.getElementById("deposit-screen").classList.remove("active");
  document.getElementById("login-screen").classList.add("active");
  document.getElementById("card-number").value = "";
  document.getElementById("pin").value = "";
}

// Cambiar entre pantallas
function switchScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}
