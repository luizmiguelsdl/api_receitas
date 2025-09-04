import express from "express"
import cors from "cors"
import { conn } from "./conn.js"

const app = express()

app.use(cors({
    origin:"*",
    methods:["GET","POST","PUT","DELETE"],
    credentials:true
}))

conn.sync().then(
    console.log('Banco de dados conectado')
).catch()

app.use(express.json())

export default app;