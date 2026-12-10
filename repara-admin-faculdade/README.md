# Repara Aí: painel administrativo (HTML, CSS e JavaScript)

Versão acadêmica do painel, sem framework, sem banco e sem instalação.

## Como abrir

Dê dois cliques em `index.html`. O login é simulado: basta clicar em **Entrar**.

## Telas

| Tela | O que faz |
| --- | --- |
| Dashboard | Indicadores e gráficos de uso por área, termo, dia e horário. |
| Aprovação de perfis | Aprovar, rejeitar com motivo, desativar e verificar prestadores. |
| Suporte | Responder chamados e mudar situação e prioridade. |
| Serviços | Criar áreas de atuação e serviços, ocultar, desativar e excluir. |
| Clientes | Uso por aparelho anônimo e a jornada de cada um. |

## Organização

- `index.html`: estrutura da página, login e menu.
- `css/estilos.css`: visual e adaptação a telas menores.
- `js/dados.js`: dados fictícios e salvamento no `localStorage`.
- `js/util.js`: funções comuns, como gráficos e proteção contra injeção de HTML.
- `js/telas/`: um arquivo para cada tela.
- `js/app.js`: login e navegação entre as telas.

## Limites

Os dados são fictícios e ficam só neste navegador. O login não protege nada:
um sistema real precisa autenticar e validar as permissões no servidor.
**Restaurar dados**, no menu, volta tudo ao início.
