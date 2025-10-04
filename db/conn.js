// IMPORTAR MONGOOSE
const mongoose = require('mongoose')

// FUNÇÃO DE CONEXÃO
async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/projetotarefas')
    console.log('Conectou ao banco de dados')
}

main().catch((erro) => console.log(`houve um erro : ${erro}`))

module.exports = mongoose