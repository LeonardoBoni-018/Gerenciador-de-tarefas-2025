// MODELS
const Tarefa = require('../models/Tarefa')

module.exports = class TarefaController {
    static async showTarefas(req,res){
        const tarefas = await Tarefa.find().lean()

        // verificar se tarefas foram adicionadas 
        const feitasExistem = tarefas.some((tarefa) => tarefa.status === true);
        const naoFeitasExistem = tarefas.some((tarefa) => tarefa.status === false);

        // Verificar se não existem tarefas
        const tarefasVazias = tarefas.length === 0;


        res.render('tarefas/all', {tarefas, feitasExistem, naoFeitasExistem, tarefasVazias })
    }

    static async adicionarTarefa(req,res){
        res.render('tarefas/adicionar')
    }

    static async adicionarTarefaPost(req,res){
        const titulo = req.body.titulo
        const descrição = req.body.descrição
        const status = req.body.status;

        // Verificar se o título e a descrição estão preenchidos
        if (!titulo || !descrição) {
            return res.status(400).send("Título e descrição são obrigatórios.");
        }

        const tarefa = new Tarefa({titulo, descrição, status})

        try {
            await tarefa.save();
            res.redirect('/tarefas');
        } catch (error) {
            console.error(error);
            res.status(500).send("Erro ao adicionar tarefa.");
        }
    }

    static async verTarefaDetalhes(req, res) {
        const id = req.params.id;
    
        try {
            const tarefa = await Tarefa.findById(id).lean();
    
            if (!tarefa) {
                return res.status(404).send('Tarefa não encontrada.');
            }
    
            res.render('tarefas/tarefa', { tarefa });
        } catch (error) {
            console.error(error);
            res.status(500).send('Erro ao buscar detalhes da tarefa.');
        }
    }
    

    static async excluirTarefa(req,res){
        const id = req.params.id

        await Tarefa.deleteOne({_id:id})
        res.redirect('/tarefas')
    }

    static async editarTarefa(req,res){
        const id = req.params.id
        const tarefa = await Tarefa.findById(id).lean()
        res.render('tarefas/editar', {tarefa})
    }

    static async editarTarefaPost(req, res) {
        const id = req.body.id;
        const titulo = req.body.titulo;
        const descrição = req.body.descrição;
        const status = req.body.status === 'true';
    
        try {
            await Tarefa.updateOne(
                { _id: id },
                { titulo, descrição, status }
            );
            res.redirect('/tarefas');
        } catch (error) {
            console.error(error);
            res.status(500).send('Erro ao editar a tarefa.');
        }
    }
}