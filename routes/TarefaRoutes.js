// MODULES
const express = require('express')
const router = express.Router()

//CHAMAR CONTROLLER
const tarefaController = require('../controllers/TarefaController')
const TarefaController = require('../controllers/TarefaController')

// ROTAS

// ROTA PARA CRIAR TAREFA
router.get('/adicionar', TarefaController.adicionarTarefa)
router.post('/adicionar', TarefaController.adicionarTarefaPost)

// ROTA PARA EXCLUIR TAREFA
router.post('/excluir/:id', TarefaController.excluirTarefa)

// ROTA PARA VER DETALHES DA TAREFA
router.get('/tarefa/:id', TarefaController.verTarefaDetalhes)

// ROTA PARA EDITAR TAREFA
router.get('/editar/:id', TarefaController.editarTarefa)
router.post('/editar', TarefaController.editarTarefaPost)


// ROTA PRINCIPAL
router.get('/', tarefaController.showTarefas)

module.exports = router