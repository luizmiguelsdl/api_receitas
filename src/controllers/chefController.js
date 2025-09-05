import { where } from "sequelize";
import chefModel from "../models/chefModel.js";

export const cadastrarChef = async (req,res) =>{
    const {nome,biografia,especialidade,experiencia,nacionalidade} = req.body
    if (!nome) {
        res.status(400).json({
            erro:"Nome é Obrigatório"
        })
        return
    }
    if (!biografia) {
        res.status(400).json({
            erro:"Biografia é Obrigatória"
        })
        return
    }
    if (!especialidade) {
        res.status(400).json({
            erro:"Especialidade é Obrigatória"
        })
        return
    }
    if (!experiencia) {
        res.status(400).json({
            erro:"Experiência é Obrigatória"
        })
        return
    }
    if (!nacionalidade) {
        res.status(400).json({
            erro:"Nacionalidade é Obrigatória"
        })
        return
    }
    const chef ={
        nome,
        biografia,
        especialidade,
        experiencia,
        nacionalidade
    }
    try {
        const chefCadastrado = await chefModel.create(chef)
        res.status(201).json({
            mensagem:"Chef cadastrado com sucesso!",
            chefCadastrado
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensagem:"Erro interno ao cadastrar Chef"
        })
    }
}

export const buscarTodosOsChefs = async (req,res) =>{
    const limit = parseInt(req.query.limit) || 10
    const page = parseInt(req.query.page) || 1
    const offset = (page -1) * limit
    try {
        const chefs = await chefModel.findAndCountAll({
        offset,
        limit,
    })
    const paginas = Math.ceil(chefs.count / limit)
    res.status(200).json({
        totalChefs:chefs.count,
        paginas,
        paginaAtual:page,
        chefsPorPagina:limit,
        chefs:chefs.rows
    })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensagem:"Erro interno ao buscar chefs por paginação"
        })
    }
}

export const buscarChefEspecifico = async (req,res) =>{
    const {id} = req.params
    if (!id) {
        res.status(400).json({
            erro:"ID é Obrigatório"
        })
        return
    }
    try {
        const chefEspecifico = await chefModel.findByPk(id)
        if (!chefEspecifico) {
            res.status(404).json({
                erro:"Chef não encontrado!"
            })
            return
        }
        res.status(200).json(chefEspecifico)
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensagem:"Erro interno ao buscar chef Especifico"
        })
    }
}

export const atualizarChef = async (req,res) =>{
    const {nome,biografia,especialidade,experiencia,nacionalidade} = req.body
    const {id} = req.params
    if (!id) {
        res.status(400).json({
            erro:"ID é Obrigatório!"
        })
        return
    }
    try {
        const chefEspecifico = await chefModel.findByPk(id)
        if (!chefEspecifico) {
            res.status(404).json({
                erro:"Chef não encontrado"
            })
            return
        }
        await chefEspecifico.update({
            nome,
            biografia,
            especialidade,
            experiencia,
            nacionalidade
        })
        res.status(200).json({
            mensagem:"Chef atualizado com sucesso!"
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensagem:"Erro interno ao atualizar Chef"
        })
    }
}

export const deletarChef = async (req,res) =>{
    const {id} = req.params
    if (!id) {
        res.status(400).json({
            erro:"ID é Obrigatório"
        })
        return
    }
    try {
        const chefEspecifico = await chefModel.findByPk(id)
        if (!chefEspecifico) {
            res.status(404).json({
                erro:"Chef não encontrado!"
            })
            return
        }
        await chefModel.destroy({
            where:{id:chefEspecifico.id}
        })
        res.status(204).send()
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensagem:"Erro inetrno a deletar Chef"
        })
    }
}