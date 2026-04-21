const API_URL = "http://localhost:3000";

const mensagem = document.getElementById("mensagem");
const userInfo = document.getElementById("user-info");
const listaRecados = document.getElementById("lista-recados");

function setMensagem(texto, isError = false) {
  mensagem.textContent = texto;
  mensagem.style.color = isError ? "#b00020" : "#0a7a2f";
}

function getToken() {
  return localStorage.getItem("token");
}

function setToken(token) {
  localStorage.setItem("token", token);
}

function removeToken() {
  localStorage.removeItem("token");
}

async function registerUser(event) {
  event.preventDefault();
  const name = document.getElementById("register-name").value;
  const email = document.getElementById("register-email").value;
  const password = document.getElementById("register-password").value;

  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.erro || "Erro no cadastro.");
    setMensagem("Usuário cadastrado com sucesso.");
  } catch (error) {
    setMensagem(error.message, true);
  }
}

async function loginUser(event) {
  event.preventDefault();
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.erro || "Erro no login.");

    setToken(data.token);
    setMensagem("Login realizado com sucesso.");
    await carregarUsuario();
    await carregarRecados();
  } catch (error) {
    setMensagem(error.message, true);
  }
}

async function carregarUsuario() {
  const token = getToken();
  if (!token) {
    userInfo.textContent = "Nenhum usuário autenticado.";
    return;
  }

  try {
    const response = await fetch(`${API_URL}/users/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.erro || "Erro ao carregar usuário.");

    userInfo.textContent = `ID: ${data.usuario.id} | Nome: ${data.usuario.name} | Email: ${data.usuario.email}`;
  } catch (error) {
    userInfo.textContent = "Falha ao carregar usuário.";
    setMensagem(error.message, true);
  }
}

async function criarRecado(event) {
  event.preventDefault();
  const token = getToken();
  const texto = document.getElementById("recado-texto").value;

  if (!token) {
    setMensagem("Faça login antes de criar recados.", true);
    return;
  }

  try {
    const response = await fetch(`${API_URL}/recados`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ texto }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.erro || "Erro ao criar recado.");

    document.getElementById("recado-texto").value = "";
    setMensagem("Recado criado com sucesso.");
    await carregarRecados();
  } catch (error) {
    setMensagem(error.message, true);
  }
}

async function carregarRecados() {
  const token = getToken();
  if (!token) {
    listaRecados.innerHTML = "";
    return;
  }

  try {
    const response = await fetch(`${API_URL}/recados`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.erro || "Erro ao carregar recados.");

    listaRecados.innerHTML = "";
    data.forEach((recado) => {
      const li = document.createElement("li");
      li.textContent = `#${recado.id} - ${recado.texto}`;
      listaRecados.appendChild(li);
    });
  } catch (error) {
    setMensagem(error.message, true);
  }
}

function logout() {
  removeToken();
  userInfo.textContent = "Nenhum usuário autenticado.";
  listaRecados.innerHTML = "";
  setMensagem("Logout realizado.");
}

document.getElementById("register-form").addEventListener("submit", registerUser);
document.getElementById("login-form").addEventListener("submit", loginUser);
document.getElementById("recado-form").addEventListener("submit", criarRecado);
document.getElementById("btn-load-recados").addEventListener("click", carregarRecados);
document.getElementById("btn-logout").addEventListener("click", logout);

carregarUsuario();
carregarRecados();
