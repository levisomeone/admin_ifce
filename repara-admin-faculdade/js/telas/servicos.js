/* Tela 4: áreas de atuação e serviços aceitos em cada uma. */
const Servicos = {
  selecionada: 1,
  erro: '',

  render(raiz) {
    const categoria = dados.categorias.find((c) => c.id === this.selecionada) ?? dados.categorias[0];
    this.selecionada = categoria.id;
    const servicos = dados.servicos.filter((s) => s.categoria === categoria.id);
    const totalPrestadores = (id) => dados.prestadores.filter((p) => p.categoria === id).length;

    raiz.innerHTML = `
      ${cabecalho('Serviços', 'Áreas de atuação do app e os serviços aceitos em cada uma.')}
      ${this.erro ? `<div class="aviso aviso-erro">${this.erro}</div>` : ''}
      <div class="mestre-detalhe">
        <div>
          <ul class="lista">${dados.categorias.map((c) => `
            <li><button class="lista-item lista-item-texto ${c.id === categoria.id ? 'ativo' : ''}" data-acao="abrir" data-valor="${c.id}">
              <div><strong>${esc(c.nome)}</strong><span class="texto-suave">${totalPrestadores(c.id)} prestadores</span></div>
              ${c.ativo ? '' : '<span class="selo">Oculta</span>'}
            </button></li>`).join('')}</ul>
          <form class="linha-form" data-tipo="categoria">
            <input name="nome" placeholder="Nova área de atuação" maxlength="40" required>
            <button class="botao">Criar</button>
          </form>
        </div>
        <article class="cartao detalhe">
          <h2>${esc(categoria.nome)}</h2>
          <div class="acoes"><button class="botao" data-acao="ocultar">${categoria.ativo ? 'Ocultar do app' : 'Mostrar no app'}</button></div>
          <ul class="tabela-simples">${servicos.map((s) => `
            <li class="${s.ativo ? '' : 'desativado'}"><span>${esc(s.nome)}</span>
              <div class="acoes">
                <button class="link" data-acao="alternar" data-valor="${s.id}">${s.ativo ? 'Desativar' : 'Ativar'}</button>
                <button class="link link-perigo" data-acao="excluir" data-valor="${s.id}">Excluir</button>
              </div></li>`).join('') || '<li class="texto-suave">Nenhum serviço nesta área.</li>'}</ul>
          <form class="linha-form" data-tipo="servico">
            <input name="nome" placeholder="Novo serviço" maxlength="60" required>
            <button class="botao">Adicionar</button>
          </form>
        </article>
      </div>`;

    raiz.onclick = (evento) => {
      const botao = evento.target.closest('[data-acao]');
      if (!botao) return;
      const { acao, valor } = botao.dataset;
      this.erro = '';
      if (acao === 'abrir') this.selecionada = Number(valor);
      if (acao === 'ocultar') categoria.ativo = !categoria.ativo;
      if (acao === 'alternar') {
        const servico = dados.servicos.find((s) => s.id === Number(valor));
        servico.ativo = !servico.ativo;
      }
      if (acao === 'excluir') {
        if (!confirm('Excluir este serviço?')) return;
        dados.servicos = dados.servicos.filter((s) => s.id !== Number(valor));
      }
      salvarDados();
      this.render(raiz);
    };

    raiz.onsubmit = (evento) => {
      evento.preventDefault();
      const nome = evento.target.elements.nome.value.trim();
      if (!nome) return;
      const ehCategoria = evento.target.dataset.tipo === 'categoria';
      const lista = ehCategoria ? dados.categorias : servicos;
      this.erro = '';
      if (lista.some((x) => x.nome.toLowerCase() === nome.toLowerCase())) {
        this.erro = 'Já existe um registro com esse nome.';
      } else if (ehCategoria) {
        const id = proximoId(dados.categorias);
        dados.categorias.push({ id, nome, ativo: true });
        this.selecionada = id;
      } else {
        dados.servicos.push({ id: proximoId(dados.servicos), categoria: categoria.id, nome, ativo: true });
      }
      salvarDados();
      this.render(raiz);
    };
  },
};
