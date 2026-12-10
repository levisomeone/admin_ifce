/* Funções usadas por várias telas. */

// Protege contra injeção de HTML: todo texto vindo dos dados ou digitado passa por aqui.
function esc(texto) {
  const trocas = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(texto ?? '').replace(/[&<>"']/g, (c) => trocas[c]);
}

const dataHora = (valor) => new Date(valor).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
const dataCurta = (valor) => new Date(valor).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
const nomeCategoria = (id) => dados.categorias.find((c) => c.id === id)?.nome ?? '—';
const proximoId = (lista) => Math.max(0, ...lista.map((x) => x.id)) + 1;

// Agrupa e conta: contarPor(lista, (x) => x.tipo) -> [['A', 3], ['B', 1]]
function contarPor(lista, chave) {
  const mapa = new Map();
  lista.forEach((item) => mapa.set(chave(item), (mapa.get(chave(item)) ?? 0) + 1));
  return [...mapa].sort((a, b) => b[1] - a[1]);
}

// Eventos dos últimos N dias (contando hoje).
function eventosDoPeriodo(dias) {
  const inicio = new Date();
  inicio.setHours(0, 0, 0, 0);
  inicio.setDate(inicio.getDate() - (dias - 1));
  return eventos.filter((e) => e.quando >= inicio);
}

function cabecalho(titulo, descricao, acoes = '') {
  return `<header class="cabecalho"><div><h1>${titulo}</h1><p class="texto-suave">${descricao}</p></div>${acoes}</header>`;
}

// Botões de filtro (abas ou período). Cada botão leva data-acao e data-valor.
function abas(classe, acao, opcoes, atual) {
  const botoes = opcoes.map(([valor, rotulo]) =>
    `<button class="${String(valor) === String(atual) ? 'ativo' : ''}" data-acao="${acao}" data-valor="${valor}">${rotulo}</button>`);
  return `<div class="${classe}">${botoes.join('')}</div>`;
}

function indicador(rotulo, valor) {
  return `<div class="cartao indicador"><span class="indicador-rotulo">${rotulo}</span><strong class="indicador-valor">${valor}</strong></div>`;
}

// Gráfico de barras horizontais: linhas = [[rótulo, valor], ...]
function barras(linhas) {
  if (!linhas.length) return '<p class="texto-suave grafico-vazio">Sem dados no período.</p>';
  const maximo = Math.max(...linhas.map((l) => l[1]), 1);
  return `<ul class="barras">${linhas.map(([rotulo, valor]) => `
    <li>
      <div class="barras-topo"><span>${esc(rotulo)}</span><strong>${valor}</strong></div>
      <div class="barras-trilho"><div class="barras-preenchido" style="width:${(valor / maximo) * 100}%"></div></div>
    </li>`).join('')}</ul>`;
}

// Gráfico de colunas: cada rótulo vira uma coluna.
function colunas(rotulos, valores, rotuloACada = 1) {
  const maximo = Math.max(...valores, 1);
  return `
    <div class="colunas" style="height:160px">${valores.map((v, i) => `
      <div class="coluna" title="${rotulos[i]}: ${v}"><div class="coluna-pilha serie-1" style="height:${(v / maximo) * 100}%"></div></div>`).join('')}
    </div>
    <div class="colunas-eixo">${rotulos.map((r, i) => `<span>${i % rotuloACada === 0 ? r : ''}</span>`).join('')}</div>`;
}

const SELOS = {
  PENDENTE: ['alerta', 'Pendente'], APROVADO: ['sucesso', 'Aprovado'], REJEITADO: ['erro', 'Rejeitado'], INATIVO: ['neutro', 'Inativo'],
  ABERTO: ['alerta', 'Aberto'], EM_ATENDIMENTO: ['info', 'Em atendimento'], RESOLVIDO: ['sucesso', 'Resolvido'],
};
const selo = (chave) => `<span class="selo selo-${SELOS[chave][0]}">${SELOS[chave][1]}</span>`;
