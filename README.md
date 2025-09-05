### Sprint 1 - Módulo Chef

## *Objetivo:* -Implementar CRUD completo para gerenciamento de chefs

### Funcionalidades

[X] - Cadastro de chefs
[X] - Listagem de chefs (com paginação)
[X] - Busca por chef específico
[X] - Atualização de dados do chef
[] - Remoção de chef

GET    /api/chefs           - Listar todos os chefs
GET    /api/chefs/:id       - Buscar chef por ID
POST   /api/chefs           - Criar novo chef
PUT    /api/chefs/:id       - Atualizar chef
DELETE /api/chefs/:id       - Deletar chef

{
  "id": "string/number",
  "nome": "string",
  "biografia": "string",
  "especialidade": "string",
  "experiencia": "number",
  "nacionalidade": "string",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}

### Sprint 2 