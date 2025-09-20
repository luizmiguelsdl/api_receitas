import { conn } from "../../conn.js";
import { DataTypes } from "sequelize";

export const usuarioModel =  conn.define(
    "usuarios",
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
        email:{
            type:DataTypes.STRING,
            allowNull:false,
            unique:true,
            validate:{
                isEmail:true
            }
        },
        senha:{
            type:DataTypes.STRING,
            allowNull:false
        },
        telefone:{
            type:DataTypes.STRING,
            allowNull:false
        },
        endereco:{
            type:DataTypes.STRING,
            allowNull:false
        },
        tipoUsuario:{
            type:DataTypes.ENUM("comum","admin"),
            allowNull:false,
            defaultValue:("comum")
        },
        ativo:{
            type:DataTypes.BOOLEAN,
            allowNull:false
        }
    },
    {
        tableName:"usuarios",
        timestamps:true,
        createdAt:"created_at",
        updatedAt:"updated_at"
    }
)

export default usuarioModel;