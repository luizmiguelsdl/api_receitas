import express from "express"
import cors from "cors"
import { conn } from "./conn.js"

const app = express()

app.use(express.json())

app.use(cors({
    origin:"*",
    methods:["GET","POST","PUT","DELETE"],
    credentials:true
}))

//Tabelas
import "../api_controle_receitas/src/models/associations.js"
//rotas
import chefRoutes from "./src/routes/chefRoutes.js"
import receitaRoutes from "./src/routes/receitaRoutes.js"

//{force:true}
conn.sync().then(
    console.log('Banco de dados conectado')
).catch()

app.use("/api/chefs",chefRoutes)
app.use("/api/receitas",receitaRoutes)

export default app;