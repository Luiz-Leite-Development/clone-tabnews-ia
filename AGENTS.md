# Orientações para agentes

## Visão geral

- Repositório: `clone-tabnews-ia` — implementação do https://tabnews.com.br para o https://curso.dev, utilizando agentes de IA.
- Estado atual do código: landing page **Estarelly — The Medieval Atelier** construída com Next.js (App Router). O nome do pacote é `estarelly-site`.

## Stack

- Aplicação web com Next.js (App Router) e React.
- Consulte `package.json` e `README.md` para comandos e detalhes de execução atualizados.

## Estrutura

- Projeto Next.js com App Router no diretório `app/`; assets estáticos ficam em `public/`.
- Consulte a árvore de arquivos atual antes de modificar, pois a estrutura pode evoluir.

## Convenções e decisões observadas

- Idioma principal da interface/conteúdo: português brasileiro (`pt-BR`).
- Priorizar HTML semântico e acessibilidade: skip link, rótulos/atributos ARIA, elementos decorativos com `aria-hidden` quando aplicável.
- Usar componentes cliente apenas quando houver interatividade de navegador; caso contrário, manter componentes/server files simples.
- Manter mudanças alinhadas ao estilo visual e estrutural existente em `app/`.
- Evitar mudanças não relacionadas ao pedido; o repositório pode conter trabalho em andamento.

## Pontos de atenção conhecidos

- Há placeholders de conteúdo na landing page: cartões de coleção usam placeholders gráficos e canais de contato aguardam links/endereços oficiais antes de publicação.
- Ao alterar conteúdo ou estrutura, preservar a consistência com a proposta visual “The Medieval Atelier” já estabelecida, salvo pedido explícito.

## Como trabalhar neste repositório

- Leia os arquivos relevantes antes de modificar e siga os padrões já adotados.
- Mantenha as alterações focadas no pedido.
- Ao concluir, resuma o que mudou e informe verificações realizadas ou pendentes. Se executar comandos, relate o resultado.