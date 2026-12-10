/* Dados fictícios do painel. As alterações feitas nas telas ficam salvas no
   localStorage do navegador; "Restaurar dados" volta ao estado inicial. */

const CHAVE_DADOS = 'repara-faculdade-dados';

// Data de N dias atrás, em texto ISO.
function diasAtras(dias) {
  return new Date(Date.now() - dias * 86400000).toISOString();
}

// Gerador de números "aleatórios" com semente: os gráficos saem sempre iguais.
function sorteador(semente) {
  return function () {
    semente = (semente * 1664525 + 1013904223) % 4294967296;
    return semente / 4294967296;
  };
}

function dadosIniciais() {
  const categorias = ['Elétrica', 'Construção', 'Reparos', 'Limpeza e Jardim', 'Beleza e Moda', 'Alimentação', 'Digital']
    .map((nome, i) => ({ id: i + 1, nome, ativo: true }));

  const nomesServicos = [
    [1, 'Instalação de tomadas e interruptores'], [1, 'Troca de disjuntor'], [1, 'Instalação de chuveiro'],
    [2, 'Pedreiro'], [2, 'Pintura'], [2, 'Piso e revestimento'],
    [3, 'Encanamento e vazamentos'], [3, 'Montagem de móveis'],
    [4, 'Faxina residencial'], [4, 'Jardinagem e poda'],
    [5, 'Manicure e pedicure'], [5, 'Cabeleireiro'], [5, 'Costura e ajustes'],
    [6, 'Bolos e confeitaria'], [6, 'Salgados para festas'],
    [7, 'Design gráfico'], [7, 'Manutenção de celular'],
  ];
  const servicos = nomesServicos.map(([categoria, nome], i) => ({ id: i + 1, categoria, nome, ativo: true }));

  // nome, nome comercial, profissão, categoria, situação, verificado
  const pessoas = [
    ['José Ferreira', 'Zé Elétrica', 'Eletricista', 1, 'APROVADO', true],
    ['Antônio Lima', 'Toinho Encanador', 'Encanador', 3, 'APROVADO', true],
    ['Maria Souza', 'Maria Unhas', 'Manicure', 5, 'APROVADO', false],
    ['Francisca Alves', 'Doces da Chica', 'Confeiteira', 6, 'APROVADO', false],
    ['Raimundo Costa', '', 'Pedreiro', 2, 'APROVADO', false],
    ['Ana Rocha', 'AP Design', 'Designer', 7, 'APROVADO', false],
    ['Carlos Mendes', 'Carlinhos Jardins', 'Jardineiro', 4, 'PENDENTE', false],
    ['Luiza Martins', 'Lu Costura', 'Costureira', 5, 'PENDENTE', false],
    ['Francisco Chagas', 'Chico Pinturas', 'Pintor', 2, 'PENDENTE', false],
    ['Pedro Sousa', 'PH Celulares', 'Técnico de celular', 7, 'REJEITADO', false],
    ['Joana Pereira', 'Joana Faxinas', 'Diarista', 4, 'INATIVO', false],
  ];
  const prestadores = pessoas.map(([nome, comercial, profissao, categoria, status, verificado], i) => ({
    id: i + 1,
    nome, comercial, profissao, categoria, status, verificado,
    whatsapp: `(88) 90000-00${String(i + 1).padStart(2, '0')}`,
    cpf: `000.000.000-${String(i + 1).padStart(2, '0')}`,
    bairro: ['Centro', 'Vila Martins', 'Planalto'][i % 3],
    sobre: `Trabalho como ${profissao.toLowerCase()} em Acopiara. Orçamento sem compromisso.`,
    motivo: status === 'REJEITADO' ? 'A foto não mostra o rosto.' : '',
    criadoEm: diasAtras(30 - i * 2),
    historico: [{ texto: 'Cadastro recebido', quando: diasAtras(30 - i * 2) }],
  }));

  // tipo, assunto, situação, prioridade, quem abriu, mensagem
  const base = [
    ['Denúncia', 'Prestador não apareceu', 'ABERTO', 'ALTA', 'Pedro (cliente)', 'Combinei pelo WhatsApp e ele não veio.'],
    ['Cadastro', 'Não consigo trocar a foto', 'EM_ATENDIMENTO', 'NORMAL', 'Maria Unhas (prestadora)', 'Aparece um erro ao enviar a foto.'],
    ['Sugestão', 'Incluir categoria de mecânico', 'ABERTO', 'NORMAL', 'Marcos (cliente)', 'Seria bom ter mecânico de moto.'],
    ['Dúvida', 'Como favoritar um profissional?', 'RESOLVIDO', 'BAIXA', 'Rita (cliente)', 'Não achei onde salvar favoritos.'],
  ];
  const chamados = base.map(([tipo, assunto, status, prioridade, autor, texto], i) => ({
    id: 101 + i,
    tipo, assunto, status, prioridade, autor,
    criadoEm: diasAtras(i * 3 + 1),
    mensagens: [{ equipe: false, texto, quando: diasAtras(i * 3 + 1) }],
  }));

  return { categorias, servicos, prestadores, chamados };
}

// Simula 60 dias de uso do app (buscas, perfis vistos e contatos).
function gerarEventos() {
  const sorteio = sorteador(42);
  const escolher = (lista) => lista[Math.floor(sorteio() * lista.length)];
  const alvos = [[1, 'Zé Elétrica'], [1, 'Zé Elétrica'], [3, 'Toinho Encanador'], [3, 'Toinho Encanador'],
    [5, 'Maria Unhas'], [6, 'Doces da Chica'], [2, 'Raimundo Costa'], [7, 'AP Design']];
  const termos = ['tomada queimada', 'vazamento na pia', 'chuveiro não esquenta', 'disjuntor desarmando',
    'unha em gel', 'bolo de aniversário', 'pedreiro', 'reforma de banheiro'];
  const eventos = [];

  for (let n = 1; n <= 160; n++) {
    const aparelho = 'AP-' + String(n).padStart(4, '0');
    const plataforma = escolher(['Android', 'Android', 'Android', 'iPhone', 'Navegador']);
    const sessoes = 1 + Math.floor(sorteio() * 4);
    for (let s = 0; s < sessoes; s++) {
      const quando = new Date();
      quando.setDate(quando.getDate() - Math.floor(sorteio() * 60));
      quando.setHours(7 + Math.floor(sorteio() * 15), Math.floor(sorteio() * 60), 0, 0);
      if (quando > new Date()) quando.setDate(quando.getDate() - 1);
      const [categoria, prestador] = escolher(alvos);
      const comum = { aparelho, plataforma, categoria, quando };
      eventos.push({ ...comum, tipo: 'BUSCA', detalhe: escolher(termos) });
      eventos.push({ ...comum, tipo: 'VISITA', detalhe: prestador });
      if (sorteio() < 0.45) eventos.push({ ...comum, tipo: 'CONTATO', detalhe: prestador });
    }
  }
  return eventos;
}

function carregarDados() {
  try {
    const salvo = localStorage.getItem(CHAVE_DADOS);
    if (salvo) return JSON.parse(salvo);
  } catch (erro) { /* navegador sem armazenamento: segue só na memória */ }
  return dadosIniciais();
}

let dados = carregarDados();
const eventos = gerarEventos();

function salvarDados() {
  try { localStorage.setItem(CHAVE_DADOS, JSON.stringify(dados)); } catch (erro) { /* ignora */ }
}

function restaurarDados() {
  dados = dadosIniciais();
  salvarDados();
}
