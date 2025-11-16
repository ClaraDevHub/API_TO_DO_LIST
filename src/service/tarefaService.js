import Tarefa from "../models/tarefa.js";

class TarefaService {
  async listarTodas() {
    return await Tarefa.findAll();
  }

  async buscarPorId(id) {
    return await Tarefa.findByPk(id);
  }

  async criar(dados) {
    return await Tarefa.create(dados);
  }

  async atualizar(id, dados) {
    const tarefa = await Tarefa.findByPk(id);
    if (!tarefa) return null;

    await tarefa.update(dados);
    return tarefa;
  }

  async atualizarStatus(id, status) {
  const tarefa = await Tarefa.findByPk(id);

  if (!tarefa) return null;

  tarefa.status = status;

  await tarefa.save();

  return tarefa;
}

  async deletar(id) {
    const tarefa = await Tarefa.findByPk(id);
    if (!tarefa) return null;

    await tarefa.destroy();
    return tarefa;
  }
}

export default new TarefaService();