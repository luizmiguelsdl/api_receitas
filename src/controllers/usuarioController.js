import usuarioModel from "../models/usuarioModel.js";
import bcrypt from "bcryptjs";

export const registrarUsuario = async (req,res) =>{
    const {nome,email,senha,telefone,endereco,tipoUsuario,ativo} = req.body

    if (!nome) {
        res.status(400).json({
            mensagem:"Nome é Obrigatório"
        })
        return
    }

    if (!email) {
        res.status(400).json({
            mensagem:"Email é Obrigatório"
        })
        return
    }

    if (!senha) {
        res.status(400).json({
            mensagem:"Senha é Obrigatória"
        })
        return
    }

    if (!telefone) {
        res.status(400).json({
            mensagem:"Telefone é Obrigatório"
        })
        return
    }

    if (!endereco) {
        res.status(400).json({
            mensagem:"Email é Obrigatório"
        })
        return
    }

    if (!tipoUsuario) {
        res.status(400).json({
            mensagem:"Tipo do usuário é Obrigatório"
        })
        return
    }

    if (!ativo) {
        res.status(400).json({
            mensagem:"Situação do usuário é Obrigatória"
        })
        return
    }

    if (email === usuarioModel.email) {
        res.status(400).json({
            mensagem:"Já existe um usuário com esse email"
        })
        return
    }

    const salt = bcrypt.genSaltSync(12)
    const senhaCriptografada = bcrypt.hashSync(senha,salt)

    const usuario = {
        nome,
        email,
        senha:senhaCriptografada,
        telefone,
        endereco,
        tipoUsuario,
        ativo
    }

    try {
        const usuarioCadastrado = await usuarioModel.create(usuario)

        res.status(201).json({
            mensagem:"Usuário cadastrado",
            usuarioCadastrado
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensagem:"Erro interno ao cadastrar Usuário"
        })
    }
}

export const atualizarUsuario = async (req,res) =>{
    const {id} = req.params
    const {nome,email,senha,telefone,endereco,tipoUsuario,ativo} = req.body

    if (!id) {
        res.status(400).json({
            mensagem:"ID é Obrigatório"
        })
        return
    }

    try {
        const usuarioSelecionado = await usuarioModel.findByPk(id)

        if (!usuarioSelecionado) {
            res.status(404).json({
                mensagem:"Usuário não encontrado!"
            })
            return
        }

        const salt = bcrypt.genSaltSync(12)
        const senhaCriptografada = bcrypt.hashSync(senha,salt)

        await usuarioSelecionado.update({
            nome,
            email,
            senha:senhaCriptografada,
            telefone,
            endereco,
            tipoUsuario,
            ativo
        })

        res.status(200).json({
            mensagem:"Usuário atualizado com sucesso!"
        })
    } catch (error) {
        
    }
}

export const buscarUsuarioEspecifico = async (req,res) =>{
    const {id} = req.params

    if (!id) {
        res.status(400).json({
            mensagem:"ID é Obrigatório"
        })
        return
    }

    try {
        const usuarioSelecionado = await usuarioModel.findByPk(id,{
            attributes:{exclude:["senha"]}
        })

        if (!usuarioSelecionado) {
            res.status(404).json({
                mensagem:"Usuário não encontrado"
            })
        }

        res.status(200).json(usuarioSelecionado)
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensagem:"Erro interno ao buscar usuário por ID"
        })
    }
}

//rota extra
export const listarUsuarios = async (req,res) =>{
    try {
        const usuarios = await usuarioModel.findAll()
        res.status(200).json(usuarios)
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensagem:"Erro interno ao buscar todos os usuários"
        })
    }
}