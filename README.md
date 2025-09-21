### Sprint 1 - Módulo Chef

## *Objetivo:* - Implementar CRUD completo para gerenciamento de chefs

### Funcionalidades

[X] - Cadastro de chefs
[X] - Listagem de chefs (com paginação)
[X] - Busca por chef específico
[X] - Atualização de dados do chef
[X] - Remoção de chef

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

## *Objetivo:* - Implementar CRUD de receitas com relacionamento com chefs

### Funcionalidades

[X] - Cadastro de receitas vinculadas a chefs
[X] - Listagem de receitas (com filtros e paginação)
[X] - Busca por receita específica
[X] - Atualização de dados da receita
[X] - Remoção de receita
[X] - Relacionamento Many-to-Many com chefs

GET    /api/receitas            - Listar todas as receitas
GET    /api/receitas/:id        - Buscar receita por ID
GET    /api/receitas?chef=:id   - Filtrar receitas por chef
POST   /api/receitas            - Criar nova receita
PUT    /api/receitas/:id        - Atualizar receita
DELETE /api/receitas/:id        - Deletar receita

{
  "id": "string/number",
  "titulo": "string",
  "descricao": "string",
  "ingredientes": "text",
  "modoPreparo": "text",
  "tempoPreparo": "number",
  "porcoes": "number",
  "dificuldade": "string",
  "chefs": ["array of chef ids"],
  "createdAt": "datetime",
  "updatedAt": "datetime"
}

### Sprint 3 - Upload de Imagens

## **Objetivo:** - Implementar sistema de upload e armazenamento local de imagens

### Funcionalidades

[X] - Upload de fotos de receitas
[X] - Armazenamento em pasta local
[X] - Servir imagens estaticamente
[X] - Validação de tipos de arquivo
[X] - Compressão/redimensionamento de imagens

POST   /api/receitas/:id/imagem - Upload de imagem para receita
GET    /uploads/receitas/:filename - Servir imagem estática
DELETE /api/receitas/:id/imagem - Remover imagem da receita

{
  *// ... campos anteriores*
  "imagemPrato": "string (filename)",
  "imagemUrl": "string (full path)"
}


### Sprint 4 - Módulo de Usuários 

## **Objetivo:** - Implementar sistema de usuários com perfis

### Funcionalidades

[X] - Cadastro de usuários
[X] - Perfil de usuário
[X] - Atualização de dados
[X] - Hash de senhas
[X] - Validações de email único
[X] - Buscar usuário por ID

POST   /api/usuarios/registro  - Registrar novo usuário
GET    /api/usuarios/perfil    - Buscar perfil do usuário logado
PUT    /api/usuarios/perfil    - Atualizar perfil
GET    /api/usuarios/:id       - Buscar usuário por ID (público)

{
  "id": "string/number",
  "nome": "string",
  "email": "string",
  "senha": "string (hashed)",
  "telefone": "string",
  "endereco": "string",
  "tipoUsuario": "enum (comum, admin)",
  "ativo": "boolean",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}

### Sprint 5 - Autenticação JWT

## **Objetivo:** - Implementar sistema completo de autenticação

### Funcionalidades

[] - Login com JWT
[] - Logout (blacklist de tokens)
[] - Middleware de autenticação
[] - Refresh token
[] - Verificação de permissões

POST   /api/auth/login         - Fazer login
POST   /api/auth/logout        - Fazer logout
POST   /api/auth/refresh       - Renovar token
GET    /api/auth/verificar     - Verificar token válido

{
  "success": true,
  "data": {
    "user": {
      "id": "string",
      "nome": "string",
      "email": "string",
      "tipoUsuario": "string"
    },
    "accessToken": "string",
    "refreshToken": "string",
    "expiresIn": "number"
  }
}

### Sprint 6 - Módulo Favoritas 

## **Objetivo:** - Sistema para usuários salvarem receitas favoritas

### Funcionalidades

[X] - Adicionar receita aos favoritos
[X] - Remover receita dos favoritos
[X] - Listar receitas favoritas por usuário
[X] - Controle de receitas únicas por usuário
[X] - Histórico de receitas favoritadas
[X] - Contagem de favoritos por receita

POST   /api/favoritas           - Adicionar receita aos favoritos
DELETE /api/favoritas/:id       - Remover receita dos favoritos
GET    /api/favoritas           - Listar favoritas do usuário
GET    /api/favoritas/:id       - Detalhes da receita favorita
GET    /api/admin/favoritas     - Listar todas (admin)

{
  "id": "string/number",
  "usuarioId": "string/number",
  "receitaId": "string/number",
  "dataAdicionada": "datetime",
  "categoria": "string",
  "observacoes": "string",
  "prioridade": "enum (baixa, media, alta)",
  "tentativasPreparo": "number",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}

