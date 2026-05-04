import express from "express";
const app = express();
app.use(express.json());

let posts = [
    { id: 1, descricao: "Neo um garo muito sério", imagem: "https://placecats.com/neo_2/500/500" },
    { id: 2, descricao: "Millie & Neo dois gatos folgados", imagem: "https://placecats.com/millie_neo/500/500" },
    { id: 3, descricao: "Millie um gato manhoso", imagem: "https://placecats.com/millie/500/500" },
];

function buscaPostPoriD(id){  
  return posts.find( p => p.id === Number(id));
}

app.listen(3000, () => {
    console.log("Servidor escutando...");
});

app.get("/api", (req, res) => {
    res.status(200).send("Uma resposta a requisição GET HTTP...");
});

app.get("/posts", (req, res) => {
    res.status(200).json(posts);
});

app.get("/posts/:id", (req, res) => {
    const post = buscaPostPoriD(req.params.id);
    if(!post){
        return res.status(404).json({error: "Post não encontrado" });
    }
    return res.status(200).json(post);
});

