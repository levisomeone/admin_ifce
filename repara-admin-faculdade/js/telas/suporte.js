/* Tela 3: atendimento de chamados. */
const Suporte = {
  aba: 'abertos',
  selecionado: null,

  render(raiz) {
    const lista = dados.chamados.filter((c) =>
      this.aba === 'todos' || (this.aba === 'abertos' ? c.status !== 'RESOLVIDO' : c.status === 'RESOLVIDO'));
    const atual = lista.find((c) => c.id === this.selecionado) ?? lista[0];
    this.selecionado = atual?.id ?? null;

    const opcoes = (lista_, valorAtual) => lista_.map(([v, r]) =>
      `<option value="${v}" ${valorAtual === v ? 'selected' : ''}>${r}</option>`).join('');

    raiz.innerHTML = `
      ${cabecalho('Suporte', 'Dúvidas, problemas e denúncias enviados pelo app.')}
      <div class="barra-filtros">${abas('abas', 'aba', [['abertos', 'Em aberto'], ['resolvidos', 'Resolvidos'], ['todos', 'Todos']], this.aba)}</div>
      ${!atual ? '<div class="estado texto-suave">Nenhum chamado aqui.</div>' : `
      <div class="mestre-detalhe">
        <ul class="lista">${lista.map((c) => `
          <li><button class="lista-item lista-item-texto ${c.id === atual.id ? 'ativo' : ''}" data-acao="abrir" data-valor="${c.id}">
            <div><strong>#${c.id} · ${esc(c.assunto)}</strong><span class="texto-suave">${esc(c.tipo)} · ${esc(c.autor)}</span>
              <div class="selos">${selo(c.status)}${c.prioridade === 'ALTA' ? '<span class="selo selo-erro">Prioridade alta</span>' : ''}</div></div>
          </button></li>`).join('')}</ul>
        <article class="cartao detalhe">
          <div><h2>#${atual.id} · ${esc(atual.assunto)}</h2>
            <p class="texto-suave">${esc(atual.tipo)} · aberto por ${esc(atual.autor)} em ${dataHora(atual.criadoEm)}</p></div>
          <div class="controles">
            <label>Situação <select data-campo="status">
              ${opcoes([['ABERTO', 'Aberto'], ['EM_ATENDIMENTO', 'Em atendimento'], ['RESOLVIDO', 'Resolvido']], atual.status)}</select></label>
            <label>Prioridade <select data-campo="prioridade">
              ${opcoes([['BAIXA', 'Baixa'], ['NORMAL', 'Normal'], ['ALTA', 'Alta']], atual.prioridade)}</select></label>
          </div>
          <div class="mensagens">${atual.mensagens.map((m) => `
            <div class="mensagem ${m.equipe ? 'mensagem-equipe' : ''}"><p>${esc(m.texto)}</p>
              <small class="texto-suave">${m.equipe ? 'Equipe' : 'Usuário'} · ${dataHora(m.quando)}</small></div>`).join('')}
          </div>
          <form class="formulario">
            <label>Responder <textarea name="resposta" rows="3" maxlength="2000" required></textarea></label>
            <div class="acoes"><button class="botao botao-primario">Enviar resposta</button></div>
          </form>
        </article>
      </div>`}`;

    const chamado = () => dados.chamados.find((c) => c.id === this.selecionado);

    raiz.onclick = (evento) => {
      const botao = evento.target.closest('[data-acao]');
      if (!botao) return;
      if (botao.dataset.acao === 'aba') this.aba = botao.dataset.valor;
      else this.selecionado = Number(botao.dataset.valor);
      this.render(raiz);
    };
    raiz.onchange = (evento) => {
      const campo = evento.target.dataset.campo;
      if (!campo) return;
      chamado()[campo] = evento.target.value;
      salvarDados();
      this.render(raiz);
    };
    raiz.onsubmit = (evento) => {
      evento.preventDefault();
      const texto = evento.target.elements.resposta.value.trim();
      if (!texto) return;
      const c = chamado();
      c.mensagens.push({ equipe: true, texto, quando: new Date().toISOString() });
      if (c.status === 'ABERTO') c.status = 'EM_ATENDIMENTO';
      salvarDados();
      this.render(raiz);
    };
  },
};
