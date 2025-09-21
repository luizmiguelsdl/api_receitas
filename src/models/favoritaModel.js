import { now } from "sequelize/lib/utils";
import { conn } from "../../conn.js";
import { DataTypes, NOW } from "sequelize";

export const favoritaModel = conn.define(
    "favoritas",
    {
        id:{
            type:DataTypes.INTEGER,
            primaryKey:true,
            autoIncrement:true
        },
        usuarioId:{
            type:DataTypes.INTEGER,
            allowNull:false
        },
        receitaId:{
            type:DataTypes.INTEGER,
            allowNull:false
        },
        dataAdicionada:{
            type:DataTypes.DATE,
            defaultValue:NOW,
            allowNull:false
        },
        categoria:{
            type:DataTypes.STRING,
            allowNull:false
        },
        observacoes:{
            type:DataTypes.STRING,
            allowNull:false
        },
        prioridade:{
            type:DataTypes.ENUM("baixa", "media", "alta"),
            defaultValue:("media"),
            allowNull:false
        },
        tentativasPreparo:{
            type:DataTypes.INTEGER,
            allowNull:false,
            defaultValue:0
        }
    },
    {
        tableName:"favoritas",
        timestamps:true,
        createdAt:"created_at",
        updatedAt:"updated_at"
    }
)

export default favoritaModel;