import usuarioModel from "../models/usuarioModel.js";
import jwt from "jsonwebtoken"
import { addListBlack } from "../../token.js";
import { json } from "sequelize";

const ACCESS_TOKEN_EXPIRES = 15 * 60
const REFRESH_TOKEN_EXPIRES = 7 * 24 * 60 * 60

export const login = async (req,res) =>{
    const {email,senha} = req.body

    if (!email) {
        res.status(400).json({
            mensagem:"Email é Obrigatório!"
        })
        return
    }

    if (!senha) {
        res.status(400).json({
            mensagem:"Senha é Obrigatória"
        })
        return 
    }

    try {
        const usuario = await usuarioModel.findOne({
            where:{
                email
            }
        })

        if (!usuario) {
            res.status(404).json({
                mensagem:"Usuário não encontrado"
            })
            return
        }

        const senhaValida = await usuario.validarSenha(senha)

        if (!senhaValida) {
            res.status(401).json({
                mensagem:"Senha inválida"
            })
            return
        }

        if (!process.env.JWT_SECRET || !process.env.JWT_REFRESH_SECRET) {
            console.error("JWT_SECRET ou JWT_REFRESH_SECRET não definidos no .env");
            return res.status(500).json({
                mensagem: "Erro de configuração no servidor"
            });
        }

        const tokenAcesso = jwt.sign(
            {id:usuario.id, email:usuario.email,tipoUsuario:usuario.tipoUsuario},
            process.env.JWT_SECRET,
            {expiresIn:ACCESS_TOKEN_EXPIRES}
        )

        const tokenRefresh = jwt.sign(
            {id:usuario.id},
            process.env.JWT_REFRESH_SECRET,
            {expiresIn:REFRESH_TOKEN_EXPIRES}
        )

        res.status(200).json({
            success:true,
            data:{
                user:{
                    id:usuario.id,
                    nome:usuario.nome,
                    email:usuario.email,
                    tipoUsuario:usuario.tipoUsuario
                },
                tokenAcesso,
                tokenRefresh,
                expiresIn:ACCESS_TOKEN_EXPIRES
            }
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensagem:"Erro interno ao fazer login"
        })
    }
}

export const logout =(req,res) =>{
    const token = req.headers["authorization"]?.split(" ")[1]

    if (token) addListBlack(token)
    res.status(200).json({mensagem:"Logout realizado!"})
}

export const refreshToken = async (req,res) =>{
    const {refreshToken} = req.body

    if (!refreshToken) {
        res.status(400).json({
            mensagem:"Refresh Token Obrigatório"
        })
        return
    }

    try {
        const decoded = jwt.verify(refreshToken,process.env.JWT_REFRESH_SECRET)
        const accessToken = jwt.sign(
            {id:decoded.id},
            process.env.JWT_SECRET,
            {expiresIn:15*60}
        )

        res.status(200).json({accessToken})
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensagem:"Refresh Tokken Inválido"
        })
    }
}

export const verificarToken = (req,res) =>{
    const token = req.headers["authorization"]?.split(" ")[1]

    if (!token) {
        res.status(400).json({
            mensagem:"Token é Obrigatório"
        })
        return
    }

    try {
        jwt.verify(token,process.env.JWT_SECRET)
        res.status(200).json({
            valido:true
        })
    } catch (error) {
        res.status(401).json({
            valido:false,
            mensagem:"Token Inválido ou expirado"
        })
    }
}