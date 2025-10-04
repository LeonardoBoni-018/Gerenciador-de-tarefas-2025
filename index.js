// MODULES
const express = require('express')
const exphbs = require('express-handlebars')

// INICAR EXPRESS
const app = express()

// IMPORTAR ARQUIVO DE CONEXAO
const conn = require('./db/conn')

// IMPORTAR ARQUIVOS DE ROTAS
const tarefaRoutes = require('./routes/TarefaRoutes')


// CONFIGURAR HANDLEBARS
app.engine('handlebars', exphbs.engine())
app.set('view engine', 'handlebars')

// LER DADOS DO BODY
app.use(
    express.urlencoded({
        extended:true
    })
)

app.use(express.json())

// ARQUIVOS ESTATICOS
app.use(express.static('public'))

app.use('/tarefas', tarefaRoutes)

// INICIAR EXPRESS
app.listen(3000)