
// === SCRIPT UNIFICADO ===
// Funciona para login, cadastro e lista de tarefas

document.addEventListener("DOMContentLoaded", () => {
  const formLogin = document.querySelector("#formLogin");
  const formCadastro = document.querySelector("#formCadastro");
  const formTarefa = document.querySelector("#form-tarefa");
  const listaTarefas = document.querySelector("#lista-tarefas");
  const mensagemVazia = document.querySelector("#mensagem-vazia");

  // -----------------------------
  // LOGIN
  // -----------------------------
  if (formLogin) {
    formLogin.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.querySelector("#emailLogin").value.trim();
      const senha = document.querySelector("#senhaLogin").value.trim();

      if (!email || !senha) {
        mostrarNotificacao("Preencha todos os campos!", "erro");
      } else {
        mostrarNotificacao("Login realizado com sucesso!", "sucesso");
        setTimeout(() => (window.location.href = "tarefas.html"), 1000);
      }
    });
  }

  // -----------------------------
  // CADASTRO
  // -----------------------------
  if (formCadastro) {
    formCadastro.addEventListener("submit", (e) => {
      e.preventDefault();
      const nome = document.querySelector("#nomeCadastro").value.trim();
      const email = document.querySelector("#emailCadastro").value.trim();
      const senha = document.querySelector("#senhaCadastro").value.trim();

      if (nome.length < 5 || !nome.includes(" ")) {
        mostrarNotificacao("Digite nome e sobrenome válidos.", "erro");
        return;
      }
      if (!/^[\w.-]+@[\w.-]+\.(com|com\.br)$/.test(email)) {
        mostrarNotificacao("Digite um email válido.", "erro");
        return;
      }
      if (senha.length < 8) {
        mostrarNotificacao("A senha deve ter pelo menos 8 caracteres.", "erro");
        return;
      }

      mostrarNotificacao("Cadastro realizado com sucesso!", "sucesso");
      setTimeout(() => (window.location.href = "index.html"), 1000);
    });
  }

  // -----------------------------
  // LISTA DE TAREFAS
  // -----------------------------
  if (formTarefa && listaTarefas) {
    atualizarMensagemVazia();

    formTarefa.addEventListener("submit", (e) => {
      e.preventDefault();

      const input = document.querySelector("#input-tarefa");
      const texto = input.value.trim();
      const btn = document.querySelector("#btn-adicionar");
      const spinner = btn.querySelector(".spinner");
      const textoBtn = btn.querySelector(".texto");

      if (texto.length < 3) {
        mostrarNotificacao("Digite uma tarefa válida!", "erro");
        return;
      }

      // animação spinner
      textoBtn.style.display = "none";
      spinner.style.display = "inline-block";

      setTimeout(() => {
        spinner.style.display = "none";
        textoBtn.style.display = "inline";
        adicionarTarefa(texto);
        input.value = "";
        mostrarNotificacao("Tarefa adicionada com sucesso!", "sucesso");
        atualizarMensagemVazia();
      }, 500);
    });
  }

  // -----------------------------
  // Funções auxiliares
  // -----------------------------

  function adicionarTarefa(texto) {
    const li = document.createElement("li");
    li.classList.add("tarefa");
    li.innerHTML = `
      <span class="tarefa-texto">${texto}</span>
      <div>
        <button class="btn-concluir">Concluir</button>
        <button class="btn-remover">Remover</button>
      </div>
    `;
    listaTarefas.appendChild(li);

    const btnConcluir = li.querySelector(".btn-concluir");
    const btnRemover = li.querySelector(".btn-remover");
    const textoTarefa = li.querySelector(".tarefa-texto");

    btnConcluir.addEventListener("click", () => {
      li.classList.toggle("concluida");
      const concluida = li.classList.contains("concluida");
      textoTarefa.style.textDecoration = concluida ? "line-through" : "none";
      btnConcluir.textContent = concluida ? "Desfazer" : "Concluir";
    });

    btnRemover.addEventListener("click", () => {
      li.remove();
      mostrarNotificacao("Tarefa removida!", "sucesso");
      atualizarMensagemVazia();
    });
  }

  function atualizarMensagemVazia() {
    if (!mensagemVazia) return;
    const temTarefas = listaTarefas.children.length > 0;
    mensagemVazia.classList.toggle("visivel", !temTarefas);
  }
});

// -----------------------------
// NOTIFICAÇÃO
// -----------------------------
function mostrarNotificacao(mensagem, tipo = "sucesso") {
  const container =
    document.querySelector("#notificacoes") ||
    document.querySelector("#notificacao") ||
    document.body;

  const div = document.createElement("div");
  div.className = `notificacao ${tipo}`;
  div.textContent = mensagem;

  container.appendChild(div);

  setTimeout(() => div.remove(), 2500);
}
// -----------------------------
// BOTÃO DE SAIR
// -----------------------------
const btnSair = document.querySelector("#btn-sair");
if (btnSair) {
  btnSair.addEventListener("click", () => {
    mostrarNotificacao("Você saiu!", "sucesso");
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);
  });
}

