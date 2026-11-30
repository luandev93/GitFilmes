# GitFilmes — catálogo e atualização local

Aplicação: https://luandev93.github.io/GitFilmes/
Repositório: https://github.com/luandev93/GitFilmes

## Catálogo e atualização sem TinyFish

O projeto oferece um gerador local que cruza os datasets oficiais do IMDb:
- https://datasets.imdbws.com/
- Documentação: https://www.imdb.com/interfaces/
- Termos de uso: https://help.imdb.com/article/imdb/general-information/can-i-use-imdb-data-in-my-software/G5JTRESSHJBBHTGX

Requer Node.js 20 ou superior. Na raiz do repositório, execute manualmente:

```bash
node scripts/build-catalog.mjs
```

O script baixa `title.basics.tsv.gz`, `title.ratings.tsv.gz` e `title.akas.tsv.gz`, cruza os dados pelo identificador IMDb, prioriza o título localizado para o Brasil e seleciona longas não adultos com pelo menos 1.000 votos. Gera `catalogo.local.json`, com até 100 títulos por categoria, ordenados por nota e quantidade de votos. Categorias: Ação, Animação, Crime / Policial, Documentário, Drama, Ficção científica, Guerra, Suspense / Thriller e Terror. Um filme pode aparecer em mais de uma categoria.

### Importante: uso pessoal e não redistribuição

Os datasets IMDb são limitados a uso pessoal e não comercial. Os termos do IMDb proíbem alterar, republicar, revender ou reaproveitar os dados para criar uma base de informações de filmes online/offline, exceto para uso individual pessoal. Portanto:
- **NÃO** faça commit de `catalogo.local.json`.
- **NÃO** publique o arquivo no GitHub Pages, em releases, CDN ou outro serviço.
- O arquivo é gerado e mantido localmente para uso individual.
- No site, clique em **Importar JSON**, selecione `catalogo.local.json` e confirme. O catálogo fica no armazenamento local do navegador.
- O `.gitignore` exclui o dataset local do controle de versão.

Atribuição exigida pelo IMDb para uso dos datasets: “Information courtesy of IMDb (https://www.imdb.com). Used with permission.” Verifique os termos completos antes de qualquer uso além do pessoal.

## Streaming

Os datasets IMDb não contêm disponibilidade de streaming no Brasil. O atalho JustWatch abre uma busca pelo título. Confirme se está incluído na assinatura básica; aluguel, compra e opções gratuitas com anúncios são modalidades diferentes. Não declaramos disponibilidade como confirmada sem fonte específica.

## Funcionalidades

- Listas Pendentes, Já assisti, Dúvidas e Não.
- Um estado por filme, mesmo quando aparece em mais de uma categoria.
- Busca, filtro de gênero e ordenação por nota IMDb, ano e título.
- Links para IMDb e consulta JustWatch Brasil.
- Persistência local via `localStorage`.
- Importação de catálogo JSON e exportação de backup.
- Tema claro/escuro e layout responsivo.

## Publicação

GitHub Pages permanece configurado a partir de `main` / raiz. Não há CI, GitHub Actions, workflows, runners ou deploy automático adicional. O Pages serve o branch `main` conforme a configuração existente.
