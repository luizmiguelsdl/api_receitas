import { conn } from "../../conn.js";
import { DataTypes } from "sequelize";

export const chefModel = conn.define(
    "chefs",
    {
        id:{
            type:DataTypes.INTEGER,
            primaryKey:true,
            autoIncrement:true
        },
        nome:{
            type:DataTypes.STRING,
            allowNull:false
        },
        biografia:{
            type:DataTypes.STRING,
            allowNull:false
        },
        especialidade:{
            type:DataTypes.STRING,
            allowNull:false
        },
        experiencia:{
            type:DataTypes.INTEGER,
            allowNull:false
        },
        nacionalidade:{
            type:DataTypes.STRING,
            allowNull:false
        }
    },
    {
        timestamps:true,
        tableName:'chefs',
        createdAt:'created_at',
        updatedAt:'updated_at'
    }
)

export default chefModel;