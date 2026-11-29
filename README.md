# GitFilmes

Catálogo pessoal de filmes organizado por categorias, com avaliação IMDb e consulta de disponibilidade de streaming no Brasil.

## Aplicação publicada

- GitHub Pages: https://luandev93.github.io/GitFilmes/
- Repositório: https://github.com/luandev93/GitFilmes
- Deploy: GitHub Pages a partir de `main` / raiz do repositório.

## Funcionalidades

- Listas de Pendentes, Já assisti, Dúvidas e Não.
- A alteração do checkbox transfere imediatamente o cartão para a lista correspondente.
- Classificação exclusiva por filme (um status por título), inclusive quando o filme pertence a vários gêneros.
- Pesquisa, filtro de gênero, ordenação por nota IMDb, ano e título.
- Links convencionais para IMDb, pesquisa de pôsteres e JustWatch Brasil.
- Persistência local via `localStorage`.
- Exportação e importação de backup JSON.
- Tema claro/escuro e layout responsivo.

## Streaming

O atalho JustWatch abre a pesquisa do título no Brasil. A disponibilidade é dinâmica; confirme no JustWatch se o filme está incluído na assinatura do plano contratado. Aluguel e compra são modalidades diferentes e não devem ser confundidas com assinatura.

## Catálogo

A versão inicial contém 35 títulos do catálogo original. As nove categorias estão disponíveis no filtro. A meta editorial é completar 100 títulos por categoria (900 posições, com títulos repetidos entre categorias quando aplicável). O conjunto de dados pesquisado ainda está em validação e não foi incorporado como catálogo definitivo; não apresentar contagens parciais como se fossem 900 títulos verificados.

## Dados locais

As marcações ficam no navegador/dispositivo. Use **Exportar backup** antes de trocar de dispositivo ou limpar os dados do navegador; em seguida use **Importar JSON** para restaurar.
