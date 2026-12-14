import express from "express";
const app = express();
app.use(express.json());

const posts = [
    {
        id: 1,
        titulo: "Missão Impossível",
        ano_lancamento: 1996,
        genero: "Ação",
        imagem: "https://tse4.mm.bing.net/th/id/OIP.1I79WOkvkCbETs6ZxjpRtwHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3",
        resumo: "Ethan Hunt é acusado injustamente de traição após uma missão em Praga dar errado, resultando na morte de sua equipe. Para provar sua inocência, ele precisa descobrir o verdadeiro traidor e impedir que uma lista com identidades de agentes secretos caia em mãos erradas.",
    },
    {
        id: 2,
        titulo: "Minions",
        ano_lancamento: 2015,
        genero: "Comédia",
        imagem: "https://tse2.mm.bing.net/th/id/OIP.huVbQ971X7c5JoNHsZk-YAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3",
        resumo: "Após a morte de seus últimos mestres, os Minions entram em uma crise existencial e decidem que precisam encontrar um novo vilão. Kevin, Stuart e Bob, três dos Minions mais audaciosos, partem em uma jornada para encontrar um novo mestre.",
    },
    {
        id: 3,
        titulo: "Quatro Vidas de um Cachorro",
        ano_lancamento: 2017,
        genero: "Drama",
        imagem: "https://image.tmdb.org/t/p/w600_and_h900_bestv2/3W5jF8z5GkOHEslaIv89Ncp06J4.jpg",
        resumo: "Quatro Vidas de um Cachorro é um filme dirigido por Lasse Hallström, baseado no bestseller de W. Bruce Cameron. A história segue um cachorro chamado Bailey, que reencarna em diferentes corpos de cães ao longo de várias vidas, buscando seu propósito e tentando reencontrar seu primeiro dono, Ethan. O filme explora temas de amor, lealdade e a conexão entre humanos e animais.",
    },
];

function buscaPostPorId(id) {
    return posts.find((p) => p.id === Number(id));
}

app.get("/api", (req, res) => {
    res.status(200).send("Uma resposta a requisição GET HTTP...");
});

// As rotas mais específicas vêm antes de "/posts/:id".
// Se "/posts/:id" viesse primeiro, "/posts/ano/2015" casaria com ela
// interpretando "ano" como id e responderia 404.
app.get("/posts/ano/:ano", (req, res) => {
    const resultado = posts.filter((p) => p.ano_lancamento === Number(req.params.ano));
    if (resultado.length === 0) {
        return res.status(404).json({ error: "Nenhum post encontrado para o ano especificado" });
    }
    return res.status(200).json(resultado);
});

app.get("/posts/intervalo/:inicio/:fim", (req, res) => {
    const inicio = Number(req.params.inicio);
    const fim = Number(req.params.fim);
    const resultado = posts.filter((p) => p.ano_lancamento >= inicio && p.ano_lancamento <= fim);
    if (resultado.length === 0) {
        return res.status(404).json({ error: "Nenhum post encontrado no intervalo especificado" });
    }
    return res.status(200).json(resultado);
});

app.get("/posts/genero/:genero", (req, res) => {
    const genero = decodeURIComponent(req.params.genero);
    const resultado = posts.filter((p) => p.genero.toLowerCase() === genero.toLowerCase());
    if (resultado.length === 0) {
        return res.status(404).json({ error: "Nenhum post encontrado para o gênero especificado" });
    }
    return res.status(200).json(resultado);
});

app.get("/posts", (req, res) => {
    res.status(200).json(posts);
});

app.get("/posts/:id", (req, res) => {
    const post = buscaPostPorId(req.params.id);
    if (!post) {
        return res.status(404).json({ error: "Post não encontrado" });
    }
    return res.status(200).json(post);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor escutando na porta ${PORT}...`);
});
