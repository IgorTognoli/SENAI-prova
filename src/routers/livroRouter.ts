import Router from "express"
import { type Request, type Response } from "express"
import type { CategoriaLivro } from "../types/LivroTypes.js"

const router = Router()

router.get("/api/livros", (req: Request, res: Response) => {
    res.json({
        mensagem: "Livro não encontrado"
    })
})

router.get("/:id", (req: Request, res: Response) => {

})

router.post("/", (req: Request, res: Response) => {

})

router.put("/:id", (req: Request, res: Response) => {

})

router.delete("/:id", (req: Request, res: Response) => {

})


export default router