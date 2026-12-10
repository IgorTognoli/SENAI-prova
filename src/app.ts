import express from "express";
import livroRouter from "./routers/livroRouter.js"

const app = express();

app.use(express.json());

app.use("/api/livros", livroRouter);

app.get("/", (req, res) => {
    res.json({
        mensagem: "API funcionando!"
    });
});

app.listen(3000, () => {
    console.log("(http://localhost:3000) - Servidor executando na porta 3000");
});