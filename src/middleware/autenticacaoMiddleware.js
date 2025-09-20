import jwt from "jsonwebtoken"
import { verifyListBlack } from "../../token.js"

export const autenticar = (req,res,next) =>{
    const token = req.headers["authorization"]?.split(" ")[1]

    if (!token) {
        res.status(401).json({
            mensage:"Token é Obrigatório"
        })
        return
    }

    if (verifyListBlack(token)) {
        res.status(401).json({
            mensagem:"Token inválido (logout realizado)"
        })
        return
    }

    try {
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        req.user = decoded
        next()
    } catch (error) {
        res.status(401).json({
            mensagem:"Token inválido ou expirado"
        })
        return
    }
}