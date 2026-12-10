/* Liga tudo: login simulado e troca de telas pelo endereço (#/tela). */
const TELAS = { dashboard: Dashboard, aprovacoes: Aprovacoes, suporte: Suporte, servicos: Servicos, clientes: Clientes };
const CHAVE_SESSAO = 'repara-faculdade-logado';

const elemento = (id) => document.getElementById(id);
let logado = false;
try { logado = sessionStorage.getItem(CHAVE_SESSAO) === 'sim'; } catch (erro) { /* ignora */ }

function definirLogin(valor) {
  logado = valor;
  try { sessionStorage.setItem(CHAVE_SESSAO, valor ? 'sim' : 'nao'); } catch (erro) { /* ignora */ }
  mostrar();
}

function mostrar() {
  elemento('tela-login').hidden = logado;
  elemento('painel').hidden = !logado;
  if (!logado) return;

  const nome = location.hash.replace('#/', '');
  const rota = Object.hasOwn(TELAS, nome) ? nome : 'dashboard';

  document.querySelectorAll('#menu a').forEach((link) =>
    link.classList.toggle('active', link.getAttribute('href') === '#/' + rota));

  // Remove os eventos da tela anterior antes de desenhar a nova.
  const conteudo = elemento('conteudo');
  conteudo.onclick = conteudo.onchange = conteudo.onsubmit = null;
  TELAS[rota].render(conteudo);
}

elemento('form-login').addEventListener('submit', (evento) => {
  evento.preventDefault();
  definirLogin(true);
});
elemento('botao-sair').addEventListener('click', () => definirLogin(false));
elemento('botao-restaurar').addEventListener('click', () => {
  if (!confirm('Voltar todos os dados ao estado inicial?')) return;
  restaurarDados();
  mostrar();
});
window.addEventListener('hashchange', mostrar);
mostrar();
