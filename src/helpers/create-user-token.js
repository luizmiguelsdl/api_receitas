import jwt from "jsonwebtoken"

const tokenSenha = "SENHA"


const createUserToken = async (usuario,req,res) =>{
    const token = jwt.sign(
        {
            id:usuario.id,
            nome:usuario.nome,
            email:usuario.email,
            telefone:usuario.telefone,
            endereco:usuario.endereco,
            tipoUsuario:usuario.tipoUsuario,
            ativo:usuario.ativo
        },
        tokenSenha,
        {
            expiresIn:'12h'
        }
    )
    res.status(200).json({
        mensagem:"Você está logado",token,idUsuario:usuario.id
    })
}

export default createUserToken;