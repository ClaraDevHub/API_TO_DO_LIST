import TarefaService from "../service/tarefaService.js";

class TarefaController {
  async listar(req, res, next) {
    try {
      const tarefas = await TarefaService.listarTodas();
      res.json(tarefas);
    } catch (err) {
      next(err);
    }
  }

  async buscar(req, res, next) {
    try {
      const tarefa = await TarefaService.buscarPorId(req.params.id);
      if (!tarefa) return res.status(404).json({ mensagem: "Tarefa não encontrada" });
      res.json(tarefa);
    } catch (err) {
      next(err);
    }
  }

  async criar(req, res, next) {
    try {
      const tarefa = await TarefaService.criar(req.body);
      res.status(201).json(tarefa);
    } catch (err) {
      next(err);
    }
  }

  async atualizar(req, res, next) {
    try {
      const tarefa = await TarefaService.atualizar(req.params.id, req.body);
      if (!tarefa) return res.status(404).json({ mensagem: "Tarefa não encontrada" });
      res.json(tarefa);
    } catch (err) {
      next(err);
    }
  }

  async atualizarStatus(req, res, next) {
    try {
      const { status } = req.body;

      if (!status) {
        return res.status(400).json({ mensagem: "O status é obrigatório" });
      }

      // Opcional: validar status permitido
      const statusPermitidos = ["pendente", "andamento", "concluida"];
      if (!statusPermitidos.includes(status)) {
        return res.status(400).json({ mensagem: "Status inválido" });
      }

      const tarefaAtualizada = await TarefaService.atualizarStatus(
        req.params.id,
        status
      );

      if (!tarefaAtualizada) {
        return res.status(404).json({ mensagem: "Tarefa não encontrada" });
      }

      res.json(tarefaAtualizada);

    } catch (err) {
      next(err);
    }
  }

  async deletar(req, res, next) {
    try {
      const tarefa = await TarefaService.deletar(req.params.id);
      if (!tarefa) return res.status(404).json({ mensagem: "Tarefa não encontrada" });
      res.json({ mensagem: "Tarefa deletada com sucesso" });
    } catch (err) {
      next(err);
    }
  }
}

export default new TarefaController();