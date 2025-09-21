import receitaModel from "./receitaModel.js";
import chefModel from "./chefModel.js";
import usuarioModel from "./usuarioModel.js"
import favoritaModel from "./favoritaModel.js";

//Relacionamentos N:M

chefModel.belongsToMany(receitaModel,{
    through:'chefs_receitas',
    foreignKey:'chef_id',
    otherKey:'receita_id'
})

receitaModel.belongsToMany(chefModel,{
    through:'chefs_receitas',
    foreignKey:'receita_id',
    otherKey:'chef_id'
})

export {chefModel,receitaModel,usuarioModel,favoritaModel}