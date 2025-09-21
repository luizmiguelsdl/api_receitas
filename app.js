import express from "express"
import cors from "cors"
import { conn } from "./conn.js"
import dotenv from "dotenv"

dotenv.config()

import path from "node:path"
import { fileURLToPath } from "node:url"

const app = express()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.use(cors({
    origin:"*",
    methods:["GET","POST","PUT","DELETE"],
    credentials:true
}))

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use("/public",express.static(path.join(__dirname, '../public')))

//Tabelas
import "../api_controle_receitas/src/models/associations.js"
//rotas
import chefRoutes from "./src/routes/chefRoutes.js"
import receitaRoutes from "./src/routes/receitaRoutes.js"
import usuarioRoutes from "./src/routes/usuarioRoutes.js"
import autenticacaoRoutes from "./src/routes/autenticacaoRoutes.js"
import favoritasRoutes from "./src/routes/favoritasRoutes.js"

//{force:true}
conn.sync().then(
    console.log('Banco de dados conectado')
).catch()

app.use("/api/chefs",chefRoutes)
app.use("/api/receitas",receitaRoutes)
app.use("/api/usuarios",usuarioRoutes)
app.use("/api/auth",autenticacaoRoutes)
app.use("/api/favoritas",favoritasRoutes)

export default app;