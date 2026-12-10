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
    // const id = req.params.id
    // const produto = livro.find((produto) => produto.titulo == Number(id))

    // if (produto) {
    //     res.send(produto)

    // } else {
    //     res.status(404).json({ message: 'Produto não encontrado' })

    // }
})

router.post("/", (req: Request, res: Response) => {
    const data = req.body
    livro.push(data)
    res.status(201).json(livro)

})

router.put("/:id", (req: Request, res: Response) => {

})

router.delete("/:id", (req: Request, res: Response) => {

})


export default router