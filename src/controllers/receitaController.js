import chefModel from "../models/chefModel.js";
import receitaModel from "../models/receitaModel.js";

import path from "path"
import { fileURLToPath } from "url";
import { existsSync,unlinkSync } from "node:fs";

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export const cadastrarReceita = async (req,res) =>{
    const {titulo,descricao,ingredientes,modoPreparo,tempoPreparo,porcoes,dificuldade,chefs} = req.body
    if (!titulo) {
        res.status(400).json({
            erro:"Titulo é Obrigatório"
        })
        return
    }
    if (!descricao) {
        res.status(400).json({
            erro:"Descrição é obrigatória"
        })
        return
    }
    if (!ingredientes) {
        res.status(400).json({
            erro:"Ingredientes é obrigatório"
        })
        return
    }
    if (!modoPreparo) {
        res.status(400).json({
            erro:"Modo de preparo é obrigatório"
        })
        return
    }
    if (!tempoPreparo) {
        res.status(400).json({
            erro:"Tempo de preparo é obrigatório"
        })
        return
    }
    if (!porcoes) {
        res.status(400).json({
            erro:"Porções é obrigatória"
        })
        return
    }
    if (!dificuldade) {
        res.status(400).json({
            erro:"Dificuldade é obrigatória"
        })
        return
    }
    if (!Array.isArray(chefs) || !chefs) {
        res.status(400).json({
            erro:"ID do Chef não pode ser nulo"
        })
        return
    }
    console.log("chefs =>",chefs)
    try {
        const buscarChef = await chefModel.findAll({
            where:{id:chefs}
        })
        console.log(buscarChef)
        if (!buscarChef || buscarChef.length !== chefs.length) {
            res.status(404).json({
                erro:"ID é Inválido",
                mensagem:"ID de Chefs é inválido ou não existe"
            })
            return
        }
        const receita = await receitaModel.create({
            titulo,
            descricao,
            ingredientes,
            modoPreparo,
            tempoPreparo,
            porcoes,
            dificuldade
        })
        await receita.addChefs(buscarChef)
        
        const receitasComChefs = await receitaModel.findByPk(receita.id, {
            attributes:{exclude:["created_at","updated_at"]},
            include:{
                model:chefModel,
                attributes:{exclude:["created_at","updated_at"]},
                through:{attributes:[]}
            }
        })
        res.status(201).json({
            mensagem:"Receita Cadastrada com sucesso",
            receitasComChefs
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensagem:"Erro interno ao cadastrar Receita"
        })
    }
}

export const listarTodasAsReceitas = async (req,res) =>{
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 10
    const offset = (page - 1) * limit
    try {
        const receitas = await receitaModel.findAndCountAll({
        include:{
            model:chefModel,
            through:{attributes:[]}
        },
        offset,
        limit
    })
    console.log(receitas.count)
    console.log(receitas.rows)
    const receitasFormatadas = receitas.rows.map((receita)=>{
        return{
            id:receita.id,
            titulo:receita.titulo,
            descricao:receita.descricao,
            ingredientes:receita.ingredientes,
            modoPreparo:receita.modoPreparo,
            tempoPreparo:receita.tempoPreparo,
            porcoes:receita.porcoes,
            dificuldade:receita.dificuldade,
            chefs:receita.chefs.map(chef=>({
                id:chef.id,
                nome:chef.nome
            }))
        }
    })
    const totalDePaginas = Math.ceil(receitas.count / limit)
    res.status(200).json({
        totalReceitas:receitas.count,
        totalDePaginas,
        receitaPorPagina:limit,
        receitas:receitasFormatadas
    })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensagem:"Erro interno ao buscar todas as receitas"
        })
    }
}

export const atualizarReceita = async (req,res) =>{
    const {titulo,descricao,ingredientes,modoPreparo,tempoPreparo,porcoes,dificuldade,chefs} = req.body
    const {id} = req.params
    if (!id) {
        res.status(400).json({
            erro:"ID é Obrigatório"
        })
        return
    }
    try {
        const receitaSelecionada = await receitaModel.findByPk(id)
        if (!receitaSelecionada) {
            res.status(404).json({
                erro:"Receita não encontrada"
            })
            return
        }
        await receitaSelecionada.update({
            titulo,
            descricao,
            ingredientes,
            modoPreparo,
            tempoPreparo,
            porcoes,
            dificuldade,
            chefs
        })
        res.status(200).json({
            mensagem:"Receita Atualizada com Sucesso!"
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensagem:"Erro interno ao atualizar receita"
        })
    }
}

export const buscarReceitaEspecifica = async (req,res) =>{
    const {id} = req.params
    if (!id) {
        res.status(400).json({
            erro:"ID é Obrigatório"
        })
        return
    }
    try {
        const receitaSelecionada = await receitaModel.findByPk(id)
        if (!receitaSelecionada) {
            res.status(404).json({
                erro:"Receita não encontrada"
            })
            return
        }
        res.status(200).json(receitaSelecionada)
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensagem:"Erro interno ao buscar receita especifica"
        })
    }
}

export const deletarReceita = async (req,res) =>{
    const {id} = req.params
    if (!id) {
        res.status(400).json({
            erro:"ID é Obrigatório"
        })
        return
    }
    try {
        const receitaSelecionada = await receitaModel.findByPk(id)
        if (!receitaSelecionada) {
            res.status(404).json({
                erro:"Receita não encontrada!"
            })
            return
        }
        await receitaModel.destroy({
            where:{
                id:receitaSelecionada.id
            }
        })
        res.status(200).send()
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensagem:"Erro interno ao deletar receita"
        })
    }
}

// Controladores de imagens 

//POST   /api/receitas/:id/imagem - Upload de imagem para receita
//GET    /uploads/receitas/:filename - Servir imagem estática
//DELETE /api/receitas/:id/imagem - Remover imagem da receita

export const cadastrarCapaReceita = async (req,res) =>{
    const {id} = req.params
    const {filename,path} = req.file

    if (!id) {
        res.status(400).json({
            mensagem:"ID é Obrigatório"
        })
        return
    }

    try {
        const receitaSelecionada = await receitaModel.findByPk(id)

        if (!receitaSelecionada) {
            res.status(404).json({
                mensagem:"Receita não encontrada"
            })
            return
        }

        receitaSelecionada.imagemPrato = filename
        receitaSelecionada.imagemUrl = path

        await receitaSelecionada.save()

        res.status(201).json({
            mensagem:"Capa da receita cadastrada com sucesso"
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensagem:"Erro interno ao cadastrar capa da receita"
        })
    }
}

export const buscarCapaReceita = async (req,res) =>{
    const {filename} = req.params

    if (!filename) {
        res.status(400).json({
            mensagem:"Nome do arquivo é Obrigatório"
        })
        return
    }

    try {
        const imagemSelecionada = await receitaModel.findOne({
            where:{
                imagemPrato:filename
            }
        })

        if (!imagemSelecionada) {
            res.status(404).json({
                mensagem:"Imagem não encontrada"
            })
            return
        }

        const caminhoImagem = path.join(__dirname,"../../public/receita",filename)

        res.status(200).sendFile(caminhoImagem)
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensagem:"Erro interno ao servir imagem estática"
        })
    }
}

export const deletarCapaReceita = async (req,res) =>{
    const {id} = req.params

    if (!id) {
        res.status(400).json({
            mensagem:"ID é Obrigatório"
        })
        return
    }

    try {
        const imagemSelecionada = await receitaModel.findByPk(id)
        const imagemReceita = await imagemSelecionada.imagemUrl
        console.log(imagemReceita)

        if (!imagemSelecionada) {
            res.status(404).json({
                mensagem:"Capa da imagem não encontrada"
            })
            return
        }

       if (!imagemSelecionada.imagemPrato === "filename") {
        res.status(500).json({
            mensagem:"Este livro não possui capa"
        })
        return
       } 

       if (imagemReceita === "caminhoImagem") {
        res.status(404).json({
            mensagem:"Não é possivel deletar imagem da capa"
        })
       }

       const caminhoImagemPublic = path.join(__dirname,"../../public/receita",imagemSelecionada.imagemPrato)

       if (existsSync(caminhoImagemPublic)) {
        unlinkSync(caminhoImagemPublic)
       }

       imagemSelecionada.imagemPrato = "filename"
       imagemSelecionada.imagemUrl = "caminhoDaImagem"

       await imagemSelecionada.save()

       res.status(200).json({
        mensagem:"Capa da receita removida com sucesso!"
       })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensagem:"Erro interno ao remover imagem"
        })
    }
}