import React from "react";
import { useRecoilState } from "recoil";
import { tarefasState } from "../atoms/tarefasAtom";
import { filtroState } from "../atoms/filtroAtom";

function TarefaItem ({ tarefa }) {
  const [tarefas, setTarefas] = useRecoilState(tarefasState);

  function alternarConclusao(id) {
    const novasTarefas = tarefas.map(tarefaItem =>
      tarefaItem.id === id
      ? { ...tarefaItem, concluida: !tarefaItem.concluida }
      : tarefaItem
    );

    setTarefas(novasTarefas)
  }

  function removerTarefa(id) {
    const tarefasAtualizadas = tarefas.filter(tarefaItem => tarefaItem.id !== id);
    setTarefas(tarefasAtualizadas);
  }

  return (
    <li className="tarefa-item">
      <span className={tarefa.concluida ? "texto-concluido" : ""}>
        {tarefa.texto}
      </span>

      <button onClick={() => alternarConclusao(tarefa.id)}>
        {tarefa.concluida ? "Concluída" : "Concluir"}
      </button>
      <button onClick={() => removerTarefa(tarefa.id)}>Remover</button>
    </li>
  );
}

export default TarefaItem;