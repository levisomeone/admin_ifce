/* Tela 5: uso do app por aparelho anônimo (sem nome, telefone ou localização). */
const Clientes = {
  dias: 30,
  aberto: null,

  render(raiz) {
    const grupos = new Map();
    eventosDoPeriodo(this.dias).forEach((e) => grupos.set(e.aparelho, [...(grupos.get(e.aparelho) ?? []), e]));

    const quantos = (lista, tipo) => lista.filter((e) => e.tipo === tipo).length;
    const aparelhos = [...grupos].map(([id, evs]) => ({
      id,
      plataforma: evs[0].plataforma,
      ultimo: new Date(Math.max(...evs.map((e) => e.quando))),
      buscas: quantos(evs, 'BUSCA'),
      visitas: quantos(evs, 'VISITA'),
      contatos: quantos(evs, 'CONTATO'),
      eventos: evs,
    })).sort((a, b) => b.ultimo - a.ultimo);

    const VERBOS = { BUSCA: 'Buscou', VISITA: 'Viu o perfil de', CONTATO: 'Chamou no WhatsApp' };
    const jornada = (a) => `
      <tr><td colspan="7"><ol class="linha-tempo jornada">${[...a.eventos].sort((x, y) => y.quando - x.quando).map((e) =>
        `<li class="${e.tipo === 'CONTATO' ? 'destaque' : ''}"><span class="texto-suave">${dataHora(e.quando)}</span>
          ${VERBOS[e.tipo]} <strong>${esc(e.detalhe)}</strong></li>`).join('')}</ol></td></tr>`;

    raiz.innerHTML = `
      ${cabecalho('Clientes', 'Cada linha é um aparelho anônimo.',
        abas('segmentado', 'periodo', [[7, '7 dias'], [30, '30 dias'], [60, '60 dias']], this.dias))}
      <section class="indicadores">
        ${indicador('Aparelhos ativos', aparelhos.length)}
        ${indicador('Chamaram um prestador', aparelhos.filter((a) => a.contatos > 0).length)}
      </section>
      <div class="cartao tabela-rolagem"><table class="tabela">
        <thead><tr><th>Aparelho</th><th>Plataforma</th><th>Último acesso</th><th class="numero">Buscas</th>
          <th class="numero">Perfis vistos</th><th class="numero">Contatos</th><th></th></tr></thead>
        <tbody>${aparelhos.map((a) => `
          <tr class="${a.id === this.aberto ? 'linha-aberta' : ''}">
            <td><code>${a.id}</code></td><td>${a.plataforma}</td><td>${dataHora(a.ultimo)}</td>
            <td class="numero">${a.buscas}</td><td class="numero">${a.visitas}</td><td class="numero">${a.contatos}</td>
            <td><button class="link" data-acao="jornada" data-valor="${a.id}">${a.id === this.aberto ? 'Fechar' : 'Ver jornada'}</button></td>
          </tr>${a.id === this.aberto ? jornada(a) : ''}`).join('')}
        </tbody>
      </table></div>`;

    raiz.onclick = (evento) => {
      const botao = evento.target.closest('[data-acao]');
      if (!botao) return;
      const { acao, valor } = botao.dataset;
      if (acao === 'periodo') this.dias = Number(valor);
      if (acao === 'jornada') this.aberto = this.aberto === valor ? null : valor;
      this.render(raiz);
    };
  },
};
