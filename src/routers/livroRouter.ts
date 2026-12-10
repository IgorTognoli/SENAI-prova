import { Router, type Request, type Response } from "express"
import type { CategoriaLivro } from "../types/LivroTypes.js"
import type { LivroDados } from "../types/LivroTypes.js"
import { Livro } from "../models/Livro.js"

const router = Router()
let livro: LivroDados[] = []

router.get("/api/livros", (req: Request, res: Response) => {
    
})

router.get("/:id", (req: Request, res: Response) => {

})

router.post("/", (req: Request, res: Response) => {
    const data = req.body
    if (Livro)
    livro.push(data)
    res.status(201).json(livro)

})

router.put("/:id", (req: Request, res: Response) => {

})

router.delete("/:id", (req: Request, res: Response) => {

})


export default router