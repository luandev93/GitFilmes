# GitFilmes — catálogo e atualização de dados

Aplicação publicada: https://luandev93.github.io/GitFilmes/

## Atualização do catálogo sem TinyFish

O catálogo pode ser reconstruído a partir dos **IMDb Non-Commercial Datasets**, disponibilizados publicamente e atualizados diariamente pelo IMDb:

- https://datasets.imdbws.com/
- Documentação e termos: https://www.imdb.com/interfaces/

Requer Node.js 20 ou superior. Na raiz do repositório:

```bash
node scripts/build-catalog.mjs
```

O script baixa `title.basics.tsv.gz`, `title.ratings.tsv.gz` e `title.akas.tsv.gz`, cruza os arquivos pelo identificador estável IMDb (`tconst`), prioriza títulos localizados no Brasil, seleciona longas-metragens não adultos com pelo menos 1.000 votos e gera `catalogo.local.json` para uso privado. Cada categoria recebe os 100 títulos mais bem avaliados disponíveis no snapshot, ordenados por nota e número de votos. Um mesmo filme pode aparecer em mais de uma categoria.

Categorias: Ação, Animação, Crime / Policial, Documentário, Drama, Ficção científica, Guerra, Suspense / Thriller e Terror.

**Importante:** os datasets IMDb não incluem disponibilidade de streaming no Brasil, nem distinguem plano básico, anúncios, aluguel ou compra. O site mantém o link de consulta JustWatch Brasil e não declara uma plataforma como incluída na assinatura sem verificação específica.

## Publicação manual

1. Execute o script localmente.
2. Confira no terminal se todas as categorias atingiram 100.
3. Revise `catalogo.json` e faça commit de `catalogo.json` junto com as alterações necessárias.
4. O GitHub Pages está configurado para servir a raiz de `main`.

O script não cria commits, não publica sozinho e não altera o repositório remoto. O arquivo `catalogo.local.json` é pessoal e está excluído pelo `.gitignore`; não o publique.

## Licença e uso

Os datasets IMDb são disponibilizados para uso pessoal e não comercial, sujeitos aos termos do IMDb. Verifique os termos antes de redistribuir os dados ou usar o catálogo comercialmente. Este repositório não deve ser tratado como uma licença para redistribuição comercial dos dados IMDb.
