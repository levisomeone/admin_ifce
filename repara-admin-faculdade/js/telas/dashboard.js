/* Tela 1: visão geral do uso do app. */
const Dashboard = {
  dias: 30,

  render(raiz) {
    const lista = eventosDoPeriodo(this.dias);
    const doTipo = (tipo) => lista.filter((e) => e.tipo === tipo);
    const contatos = doTipo('CONTATO');

    const porDia = [];
    for (let i = this.dias - 1; i >= 0; i--) {
      const dia = new Date();
      dia.setDate(dia.getDate() - i);
      porDia.push([dataCurta(dia), contatos.filter((e) => e.quando.toDateString() === dia.toDateString()).length]);
    }
    const semana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const horas = Array.from({ length: 24 }, (_, h) => h);

    raiz.innerHTML = `
      ${cabecalho('Dashboard', 'Visão geral do uso do app.',
        abas('segmentado', 'periodo', [[7, '7 dias'], [30, '30 dias'], [60, '60 dias']], this.dias))}
      <section class="indicadores">
        ${indicador('Aparelhos ativos', new Set(lista.map((e) => e.aparelho)).size)}
        ${indicador('Buscas', doTipo('BUSCA').length)}
        ${indicador('Perfis visualizados', doTipo('VISITA').length)}
        ${indicador('Contatos pelo WhatsApp', contatos.length)}
        ${indicador('Aguardando aprovação', dados.prestadores.filter((p) => p.status === 'PENDENTE').length)}
        ${indicador('Chamados em aberto', dados.chamados.filter((c) => c.status !== 'RESOLVIDO').length)}
      </section>
      <section class="grade-2">
        <div class="cartao"><h2>Profissionais mais procurados</h2><p class="texto-suave">Contatos por área.</p>
          ${barras(contarPor(contatos, (e) => nomeCategoria(e.categoria)))}</div>
        <div class="cartao"><h2>O que as pessoas procuram</h2><p class="texto-suave">Termos mais buscados.</p>
          ${barras(contarPor(doTipo('BUSCA'), (e) => e.detalhe).slice(0, 8))}</div>
      </section>
      <section class="cartao"><h2>Contatos por dia</h2>
        ${colunas(porDia.map((d) => d[0]), porDia.map((d) => d[1]), Math.ceil(this.dias / 12))}</section>
      <section class="grade-2">
        <div class="cartao"><h2>Dias da semana</h2>
          ${colunas(semana, semana.map((_, d) => lista.filter((e) => e.quando.getDay() === d).length))}</div>
        <div class="cartao"><h2>Horários</h2>
          ${colunas(horas.map((h) => h + 'h'), horas.map((h) => lista.filter((e) => e.quando.getHours() === h).length), 3)}</div>
      </section>`;

    raiz.onclick = (evento) => {
      const botao = evento.target.closest('[data-acao="periodo"]');
      if (!botao) return;
      this.dias = Number(botao.dataset.valor);
      this.render(raiz);
    };
  },
};
