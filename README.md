# uniFlix — Movie REST API

A REST API in **Node.js** with **Express** for querying a movie catalog. Built as a back-end
exercise, it practises route creation, URL parameters, filtering over an in-memory
collection and returning the right HTTP status for each case.

## Routes

| Route | Returns |
|---|---|
| `GET /api` | A plain response to check the server is up |
| `GET /posts` | Every movie in the catalog |
| `GET /posts/:id` | One movie by id, or 404 if it does not exist |
| `GET /posts/ano/:ano` | Movies released in that year |
| `GET /posts/intervalo/:inicio/:fim` | Movies released within a range of years |
| `GET /posts/genero/:genero` | Movies of a genre, case-insensitive |

Each movie has `id`, `titulo`, `ano_lancamento`, `genero`, `imagem` and `resumo`.

## How to run

Needs **Node.js 18 or above** (the project uses ES Modules and `node --watch`).

```bash
git clone https://github.com/MariahBork/uniFlix_api_univali.git
cd uniFlix_api_univali
npm install
npm start
```

The server listens on `http://localhost:3000`. To change the port:

```bash
PORT=8080 npm start
```

For development, `npm run dev` restarts the server on every change.

## Examples

```bash
curl http://localhost:3000/posts
curl http://localhost:3000/posts/1
curl http://localhost:3000/posts/ano/2015
curl http://localhost:3000/posts/intervalo/1990/2016
curl http://localhost:3000/posts/genero/Drama
```

A single movie:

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

When a filter matches nothing, the response is `404` with a message naming the criterion
that failed.

## Implementation decisions

**Route order.** The fixed-path routes (`/posts/ano/:ano`, `/posts/intervalo/:inicio/:fim`
and `/posts/genero/:genero`) are declared **before** `/posts/:id`. In Express the first
route that matches is the one that responds, and `/posts/:id` would match
`/posts/ano/2015` by reading `ano` as an id, returning a 404. This was the reason the
filters never worked in the earlier version of the exercise.

**Accented genres.** The parameter arrives URL-encoded (`A%C3%A7%C3%A3o`), so the route runs
it through `decodeURIComponent` before comparing with the `genero` field.

**In-memory collection.** The movies live in an array inside the file. The exercise was
about routing, not persistence: there is no database and no write endpoint.

## Structure

```
uniFlix_api_univali/
├── package.json     dependencies and scripts
├── server.js        Express server with all routes
└── .gitignore       ignores node_modules
```

## Next steps

- Split routes, data and server into separate files
- Validate the year and the range format before filtering
- Add tests with the native `node:test` runner

---

**Author:** Mariah Bork · Computer Science, Univali
