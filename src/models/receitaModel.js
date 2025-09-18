import { conn } from "../../conn.js";
import { DataTypes } from "sequelize";

export const receitaModel = conn.define(
    "receitas",
    {
        id:{
            type:DataTypes.INTEGER,
            primaryKey:true,
            autoIncrement:true
        },
        titulo:{
            type:DataTypes.STRING,
            allowNull:false
        },
        descricao:{
            type:DataTypes.STRING,
            allowNull:false
        },
        ingredientes:{
            type:DataTypes.STRING,
            allowNull:false
        },
        modoPreparo:{
            type:DataTypes.STRING,
            allowNull:false
        },
        tempoPreparo:{
            type:DataTypes.INTEGER,
            allowNull:false
        },
        porcoes:{
            type:DataTypes.INTEGER,
            allowNull:false
        },
        dificuldade:{
            type:DataTypes.STRING,
            allowNull:false
        },
        imagemPrato:{
            type:DataTypes.STRING,
            defaultValue:'fileName.png'
        },
        imagemUrl:{
            type:DataTypes.STRING,
            defaultValue:'caminhoImagem'
        }
    },
    {
        timestamps:true,
        createdAt: 'created_at',
        updatedAt:'updated_at',
        tableName:'receitas'
    }
)

export default receitaModel;