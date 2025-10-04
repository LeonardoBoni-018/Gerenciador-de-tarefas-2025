// CHAMAR MONGOOSE
const mongoose = require('mongoose')

// METODO SCHEMA
const {Schema} = mongoose

// CRIAR MODEL
const Tarefa = mongoose.model(
    'Tarefa',
    new Schema({
        titulo: {type: String, required:true},
        descrição: {type: String, required:true},
        createdAt: {type: Date, default: Date.now}, // A data de criação será automaticamente preenchida com a data atual
        status : {type: Boolean, required:true},
    })
)

module.exports = Tarefa