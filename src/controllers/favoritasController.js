import favoritaModel from "../models/favoritaModel.js";
import receitaModel from "../models/receitaModel.js";
import usuarioModel from "../models/usuarioModel.js";

export const adicionarFavorita = async (req,res) =>{
    const {usuarioId, receitaId,dataAdicionada, categoria, observacoes, prioridade, tentativasPreparo} = req.body

    if (!usuarioId) {
        res.status(400).json({
            mensagem:"ID do usuário é Obrigatório"
        })
        return
    }

    if (!receitaId) {
        res.status(400).json({
            mensagem:"ID da receita é Obrigatória"
        })
        return
    }

    if (!dataAdicionada) {
        res.status(400).json({
            mensagem:"Data é Obrigatória"
        })
        return
    }

    if (!categoria) {
        res.status(400).json({
            mensagem:"Categoria é Obrigatória"
        })
        return
    }

    if (!observacoes) {
        res.status(400).json({
            mensagem:"Observacoes é Obrigatória"
        })
        return
    }

    if (!prioridade) {
        res.status(400).json({
            mensagem:"Prioridade é Obrigatória"
        })
        return
    }

    if (!tentativasPreparo) {
        res.status(400).json({
            mensagem:"Tentativas de preparo é Obrigatória"
        })
        return
    }

    try {
        const existe = await favoritaModel.findOne({ where: { usuarioId, receitaId } });

        if (!existe) {
            res.status(400).json({
                mensagem:"Receita ja está nas favoritas"
            })
            return
        }

        const existe2 = await receitaModel.findOne({where:{receitaId:id}})

        if (!existe2) {
            res.status(404).json({
                mensagem:"Receita não encontrada"
            })
            return
        }

        const existe3 = await usuarioModel.findOne({where:{usuarioId:id}})

        if (!existe3) {
            res.status(404).json({
                mensagem:"Usuário não encontrado"
            })
            return
        }

        const favorita = await favoritaModel.create(
            usuarioId,
            receitaId,
            dataAdicionada,
            categoria, 
            observacoes, 
            prioridade, 
            tentativasPreparo
        )

        res.status(201).json({
            mensagem:"Receita adicionada as favoritas",
            favorita
        })
    } catch (error) {
        
    }
}

export const removerFavorita = async (req,res) =>{
    const {id} = req.params

    if (!id) {
        res.status(400).json({
            mensagem:"ID é Obrigatório"
        })
        return
    }

    try {
        const favoritaSelecionada = await favoritaModel.findByPk(id)

        if (!favoritaSelecionada) {
            res.status(404).json({
                mensagem:"Receita Favorita não encontrada"
            })
            return
        }

        await favoritaModel.destroy({
            where:{
                id:favoritaSelecionada.id
            }
        })

        res.status(204).send()
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensagem:"Erro interno ao deletar receita favorita"
        })
    }
}

export const buscarReceitasFavoritas = async (req,res) =>{
    try {
        const favoritas = await favoritaModel.findAll()
        res.status(200).json(favoritas)
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensagem:"Erro interno ao buscar todas as receitas favoritas"
        })
    }
}

export const favoritaEspecifica = async (req,res) =>{
    const {id} = req.params

    if (!id) {
        res.status(400).json({
            mensagem:"ID é Obrigatório"
        })
        return
    }

    try {
        const favoritaSelecionada = await favoritaModel.findByPk(id)

        if (!favoritaSelecionada) {
            res.status(404).json({
                mensagem:"Receita favorita não encontrada"
            })
            return
        }

        res.status(200).json(favoritaSelecionada)
    } catch (error) {
        console.log(error)
        res.status(500).json({
            mensagem:"Erro interno ao buscar receita favorita especifica"
        })
    }
}