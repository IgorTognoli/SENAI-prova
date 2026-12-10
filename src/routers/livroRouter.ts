import { Router, type Request, type Response } from "express"
import type { CategoriaLivro } from "../types/LivroTypes.js"
import type { LivroDados } from "../types/LivroTypes.js"

const router = Router()
let livro: LivroDados[] = []

router.get("/api/livros", (req: Request, res: Response) => {
        if (livro.length === 0) {
        res.status(404).json({ message: 'Não há produtos cadastrados' })

    } else {
        res.status(200).json(livro)

    }
})

router.get("/:id", (req: Request, res: Response) => {
    const id = req.params.id
    const livros = livro.find((livros) => livros.titulo == String(id))

    if (livros) {
        res.send(livros)

    } else {
        res.status(404).json({ message: 'Livro não encontrado' })

    }
})

router.post("/", (req: Request, res: Response) => {
    const data = req.body
    livro.push(data)
    res.status(201).json(livro)

})

router.put("/:id", (req: Request, res: Response) => {
    const id = Number(req.params.id)
    const produto = livro.find((produto) => produto.titulo == String(id))

    if (produto) {
        const data = req.body
        produto.titulo = data.titulo
        produto.autor = data.autor
        produto.anoPublicacao = data.anoPublicacao
        produto.categoria = data.categoria
        produto.disponivel = data.disponivel
        res.status(200).json(produto)

    } else {
        res.status(404).json({ message: 'Livro não encontrado' })

    }
})

router.delete("/:id", (req: Request, res: Response) => {
    const id = Number(req.params.id)
    const livros = livro.find((livros) => livros.titulo == String(id))

    if (!livros) {
        res.status(404).json({ message: 'Produto não encontrado' })

    } else {
        livro = livro.filter((livros) => livros.titulo != String(id))
        res.status(200).json({ message: 'Livro deletado com sucesso' })

    }
})


export default router