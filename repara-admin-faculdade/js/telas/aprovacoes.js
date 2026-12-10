/* Tela 2: aprovar, rejeitar e desativar perfis de prestadores. */
const Aprovacoes = {
  aba: 'PENDENTE',
  selecionado: null,
  erro: '',

  render(raiz) {
    const lista = dados.prestadores.filter((p) => p.status === this.aba);
    const atual = lista.find((p) => p.id === this.selecionado) ?? lista[0];
    this.selecionado = atual?.id ?? null;
    const total = (s) => dados.prestadores.filter((p) => p.status === s).length;

    raiz.innerHTML = `
      ${cabecalho('Aprovação de perfis', 'Perfis só aparecem no app depois de aprovados.')}
      <div class="barra-filtros">${abas('abas', 'aba', [
        ['PENDENTE', `Pendentes (${total('PENDENTE')})`], ['APROVADO', `Aprovados (${total('APROVADO')})`],
        ['REJEITADO', `Rejeitados (${total('REJEITADO')})`], ['INATIVO', `Inativos (${total('INATIVO')})`]], this.aba)}
      </div>
      ${!atual ? '<div class="estado texto-suave">Nenhum perfil aqui.</div>' : `
      <div class="mestre-detalhe">
        <ul class="lista">${lista.map((p) => `
          <li><button class="lista-item ${p.id === atual.id ? 'ativo' : ''}" data-acao="abrir" data-valor="${p.id}">
            <span class="avatar avatar-vazio">${esc((p.comercial || p.nome)[0])}</span>
            <div><strong>${esc(p.comercial || p.nome)}</strong><span class="texto-suave">${esc(p.profissao)}</span></div>
          </button></li>`).join('')}</ul>
        ${this.detalhe(atual)}
      </div>`}`;

    raiz.onclick = (evento) => this.clicar(evento, raiz);
  },

  detalhe(p) {
    return `
      <article class="cartao detalhe">
        <div class="detalhe-topo">
          <span class="avatar avatar-vazio avatar-grande">${esc((p.comercial || p.nome)[0])}</span>
          <div><h2>${esc(p.comercial || p.nome)}</h2>
            <p class="texto-suave">${esc(p.profissao)} · ${esc(nomeCategoria(p.categoria))}</p>
            <div class="selos">${selo(p.status)}${p.verificado ? '<span class="selo selo-info">Verificado</span>' : ''}</div></div>
        </div>
        ${p.motivo ? `<div class="aviso aviso-erro">Motivo da rejeição: ${esc(p.motivo)}</div>` : ''}
        <div class="acoes">
          ${p.status !== 'APROVADO' ? '<button class="botao botao-primario" data-acao="aprovar">Aprovar</button>' : ''}
          ${p.status === 'APROVADO' ? '<button class="botao" data-acao="desativar">Desativar</button>' : ''}
          <button class="botao" data-acao="verificar">${p.verificado ? 'Remover selo' : 'Marcar como verificado'}</button>
        </div>
        ${p.status === 'REJEITADO' ? '' : `
        <div class="formulario caixa">
          <label>Motivo da rejeição <textarea id="motivo" rows="2" placeholder="Explique o que precisa ser corrigido"></textarea></label>
          <div class="acoes"><button class="botao botao-perigo" data-acao="rejeitar">Rejeitar perfil</button></div>
        </div>`}
        ${this.erro ? `<div class="aviso aviso-erro">${this.erro}</div>` : ''}
        <dl class="dados">
          <dt>Nome completo</dt><dd>${esc(p.nome)}</dd>
          <dt>CPF (fictício)</dt><dd>${esc(p.cpf)}</dd>
          <dt>WhatsApp</dt><dd>${esc(p.whatsapp)}</dd>
          <dt>Bairro</dt><dd>${esc(p.bairro)}</dd>
          <dt>Sobre</dt><dd>${esc(p.sobre)}</dd>
          <dt>Cadastrado em</dt><dd>${dataHora(p.criadoEm)}</dd>
        </dl>
        <h3>Histórico</h3>
        <ol class="linha-tempo">${[...p.historico].reverse().map((h) =>
          `<li><strong>${esc(h.texto)}</strong> <span class="texto-suave">· ${dataHora(h.quando)}</span></li>`).join('')}</ol>
      </article>`;
  },

  clicar(evento, raiz) {
    const botao = evento.target.closest('[data-acao]');
    if (!botao) return;
    const { acao, valor } = botao.dataset;
    const p = dados.prestadores.find((x) => x.id === this.selecionado);
    this.erro = '';

    const mudar = (status, texto, motivo = '') => {
      p.status = status;
      p.motivo = motivo;
      p.historico.push({ texto, quando: new Date().toISOString() });
    };

    if (acao === 'aba') this.aba = valor;
    if (acao === 'abrir') this.selecionado = Number(valor);
    if (acao === 'aprovar') mudar('APROVADO', 'Perfil aprovado');
    if (acao === 'desativar') mudar('INATIVO', 'Perfil desativado');
    if (acao === 'verificar') p.verificado = !p.verificado;
    if (acao === 'rejeitar') {
      const motivo = raiz.querySelector('#motivo').value.trim();
      if (!motivo) this.erro = 'Informe o motivo da rejeição.';
      else mudar('REJEITADO', 'Perfil rejeitado: ' + motivo, motivo);
    }
    salvarDados();
    this.render(raiz);
  },
};
