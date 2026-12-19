# Orientações para agentes

## Visão geral

- Repositório: `clone-tabnews-ia` — implementação do https://tabnews.com.br para o https://curso.dev, utilizando agentes de IA.
- Estado atual do código: página inicial “Em Construção” do TabNews, construída com Next.js (App Router). O nome do pacote é `estarelly-site`.

## Stack

- Aplicação web com Next.js (App Router) e React.
- Consulte `package.json` e `README.md` para comandos e detalhes de execução atualizados.

## Estrutura

- Projeto Next.js com App Router no diretório `app/`; assets estáticos ficam em `public/`.
- Consulte a árvore de arquivos atual antes de modificar, pois a estrutura pode evoluir.

## Convenções e decisões observadas

- Idioma principal da interface/conteúdo: português brasileiro (`pt-BR`).
- Priorizar HTML semântico e acessibilidade.
- Usar componentes cliente apenas quando houver interatividade de navegador; caso contrário, manter componentes/server files simples.
- Dados externos exibidos na página devem vir de fontes oficiais quando houver API pública disponível.
- Evitar mudanças não relacionadas ao pedido; o repositório pode conter trabalho em andamento.

## Como trabalhar neste repositório

- Leia os arquivos relevantes antes de modificar e siga os padrões já adotados.
- Mantenha as alterações focadas no pedido.
- Ao concluir, resuma o que mudou e informe verificações realizadas ou pendentes. Se executar comandos, relate o resultado.
- Toda rota criada deve ter um teste E2E que acesse o servidor HTTP e os serviços reais dos quais a rota depende, incluindo o banco de dados quando aplicável. Não substitua essas dependências por mocks nesses testes.
