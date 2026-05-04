import express from "express";
const app = express();
app.use(express.json());

let posts = [
    { id: 1, titulo: "Missão Impossível", ano_lancamento: 1996, genero: "Ação", imagem: "https://tse4.mm.bing.net/th/id/OIP.1I79WOkvkCbETs6ZxjpRtwHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3", resumo: "Ethan Hunt é acusado injustamente de traição após uma missão em Praga dar errado, resultando na morte de sua equipe. Para provar sua inocência, ele precisa descobrir o verdadeiro traidor e impedir que uma lista com identidades de agentes secretos caia em mãos erradas." },
    { id: 2, titulo: "Minions", ano_lancamento: 2015, genero: "Comédia", imagem: "https://tse2.mm.bing.net/th/id/OIP.huVbQ971X7c5JoNHsZk-YAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3", resumo: "Após a morte de seus últimos mestres, os Minions entram em uma crise existencial e decidem que precisam encontrar um novo vilão. Kevin, Stuart e Bob, três dos Minions mais audaciosos, partem em uma jornada para encontrar um novo mestre." },
    { id: 3, titulo: "Quatro Vidas de um Cachorro", ano_lancamento: 2017, genero: "Drama", imagem: "https://image.tmdb.org/t/p/w600_and_h900_bestv2/3W5jF8z5GkOHEslaIv89Ncp06J4.jpg", resumo: "Quatro Vidas de um Cachorro é um filme dirigido por Lasse Hallström, baseado no bestseller de W. Bruce Cameron. A história segue um cachorro chamado Bailey, que reencarna em diferentes corpos de cães ao longo de várias vidas, buscando seu propósito e tentando reencontrar seu primeiro dono, Ethan, seu melhor amigo. O filme explora temas de amor, lealdade e a conexão entre humanos e animais." },
];

function buscaPostPoriD(id) {
    return posts.find(p => p.id === Number(id));
}

app.listen(3000, () => {
    console.log("Servidor escutando...");
});

// Rota para buscar todos os itens
app.get("/posts", (req, res) => {
    res.status(200).json(posts);
});

// Rota para buscar item por ID
app.get("/posts/:id", (req, res) => {
    const post = buscaPostPoriD(req.params.id);
    if (!post) {
        return res.status(404).json({ error: "Post não encontrado" });
    }
    return res.status(200).json(post);
});

// Rota para buscar itens por ano específico
app.get("/posts/ano/:ano", (req, res) => {
    const { ano } = req.params;
    const resultado = posts.filter(post => post.ano_lancamento === Number(ano));
    if (resultado.length === 0) {
        return res.status(404).json({ error: "Nenhum post encontrado para o ano especificado" });
    }
    return res.status(200).json(resultado);
});

// Rota para buscar itens por intervalo de anos
app.get("/posts/intervalo/:inicio/:fim", (req, res) => {
    const { inicio, fim } = req.params;
    const resultado = posts.filter(post => post.ano_lancamento >= Number(inicio) && post.ano_lancamento <= Number(fim));
    if (resultado.length === 0) {
        return res.status(404).json({ error: "Nenhum post encontrado no intervalo especificado" });
    }
    return res.status(200).json(resultado);
});

// Rota para buscar itens por gênero
app.get("/posts/genero/:genero", (req, res) => {
    const { genero } = req.params;
    const resultado = posts.filter(post => post.genero.toLowerCase() === genero.toLowerCase());
    if (resultado.length === 0) {
        return res.status(404).json({ error: "Nenhum post encontrado para o gênero especificado" });
    }
    return res.status(200).json(resultado);
});