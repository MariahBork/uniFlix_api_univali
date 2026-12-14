# uniFlix — API REST de filmes

API REST em **Node.js** com **Express** para consultar um catálogo de filmes. Feita como
exercício de back-end na faculdade, o projeto praticou criação de rotas, parâmetros de
URL, filtros sobre uma coleção em memória e respostas HTTP com status adequado.

## O que a API faz

| Rota | O que retorna |
|---|---|
| `GET /api` | Resposta simples para testar se o servidor está no ar |
| `GET /posts` | Lista todos os filmes cadastrados |
| `GET /posts/:id` | Um filme pelo id, ou 404 se não existir |
| `GET /posts/ano/:ano` | Filmes lançados no ano informado |
| `GET /posts/intervalo/:inicio/:fim` | Filmes lançados dentro de um intervalo de anos |
| `GET /posts/genero/:genero` | Filmes de um gênero, sem diferenciar maiúsculas de minúsculas |

Cada filme tem `id`, `titulo`, `ano_lancamento`, `genero`, `imagem` e `resumo`.

## Como executar

Precisa do **Node.js 18 ou superior** (o projeto usa ES Modules e `node --watch`).

```bash
git clone https://github.com/MariahBork/uniFlix_api_univali.git
cd uniFlix_api_univali
npm install
npm start
```

O servidor sobe em `http://localhost:3000`. Para trocar a porta:

```bash
PORT=8080 npm start
```

Em desenvolvimento, `npm run dev` reinicia o servidor a cada alteração.

## Exemplos

```bash
curl http://localhost:3000/posts
curl http://localhost:3000/posts/1
curl http://localhost:3000/posts/ano/2015
curl http://localhost:3000/posts/intervalo/1990/2016
curl http://localhost:3000/posts/genero/Drama
```

Resposta de um filme encontrado:

```json
{
  "id": 2,
  "titulo": "Minions",
  "ano_lancamento": 2015,
  "genero": "Comédia",
  "imagem": "https://...",
  "resumo": "Após a morte de seus últimos mestres..."
}
```

Quando o filtro não encontra nada, a resposta é `404` com uma mensagem explicando qual
critério falhou.

## Decisões de implementação

**Ordem das rotas.** As rotas com caminho fixo (`/posts/ano/:ano`,
`/posts/intervalo/:inicio/:fim` e `/posts/genero/:genero`) são declaradas **antes** de
`/posts/:id`. Em Express, a primeira rota que casa é a que responde, e `/posts/:id`
casaria com `/posts/ano/2015` interpretando `ano` como id, devolvendo 404 indevido. Essa
era a única versão do exercício em que os filtros não funcionavam.

**Gênero com acento.** O parâmetro chega na URL codificado (`A%C3%A7%C3%A3o`), então a
rota passa o valor por `decodeURIComponent` antes de comparar com o campo `genero`.

**Coleção em memória.** Os filmes ficam num array no próprio arquivo. O foco do
exercício era o roteamento, não persistência: não há banco de dados nem escrita.

## Estrutura

```
uniFlix_api_univali/
├── package.json     dependências e scripts
├── server.js        servidor Express com as rotas
└── .gitignore       ignora node_modules
```

## Próximos passos

- Separar rotas, dados e servidor em arquivos próprios
- Validar o formato do ano e do intervalo antes de filtrar
- Adicionar testes com o `node:test` nativo

---

**Autora:** Mariah Bork · Ciência da Computação, Univali
