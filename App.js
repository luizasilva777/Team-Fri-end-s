
const client = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

const loginArea = document.createElement("section");

loginArea.id = "login-area";
loginArea.style.cssText = `
  max-width: 500px;
  margin: 40px auto;
  padding: 30px 20px;
  background: #211633;
  border: 1px solid #493267;
  border-radius: 15px;
  text-align: center;
`;

loginArea.innerHTML = `
  <h2 style="color:#d6b5ff;margin-bottom:20px">
    Members Area 💜
  </h2>

  <form id="login-form">
    <input id="email" type="email" placeholder="Seu e-mail"
      required style="display:block;width:100%;padding:13px;margin-bottom:12px">

    <input id="password" type="password" placeholder="Sua senha"
      required minlength="8"
      style="display:block;width:100%;padding:13px;margin-bottom:15px">

    <button type="submit">Entrar</button>
    <button type="button" id="signup">Criar conta</button>
  </form>

  <p id="login-message" style="margin-top:15px;color:#d6b5ff"></p>
  <div id="member-info"></div>
`;

document.querySelector("main").appendChild(loginArea);

const message = document.getElementById("login-message");
const form = document.getElementById("login-form");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  message.textContent = "Entrando...";

  const { error } = await client.auth.signInWithPassword({
    email,
    password
  });

  message.textContent = error
    ? error.message
    : "Login realizado! 💜";
});

document.getElementById("signup").addEventListener("click", async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email || password.length < 8) {
    message.textContent =
      "Informe um e-mail e uma senha com pelo menos 8 caracteres.";
    return;
  }

  message.textContent = "Criando sua conta...";

  const { error } = await client.auth.signUp({
    email,
    password
  });

  message.textContent = error
    ? error.message
    : "Cadastro enviado! Confira seu e-mail para confirmar a conta.";
});

async function updateMemberArea() {
  const { data } = await client.auth.getUser();
  const memberInfo = document.getElementById("member-info");

  if (data.user) {
    form.style.display = "none";
    memberInfo.textContent = "Você está conectada! 💜";

    const logout = document.createElement("button");
    logout.textContent = "Sair da conta";
    logout.onclick = async () => {
      await client.auth.signOut();
      location.reload();
    };

    memberInfo.appendChild(logout);
  }
}

updateMemberArea();

client.auth.onAuthStateChange(() => {
  updateMemberArea();
});
