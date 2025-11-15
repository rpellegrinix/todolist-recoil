import React from "react";
import { useRecoilValue } from "recoil";
import { tarefasFiltradasState } from "../selectors/tarefasFiltradasSelector";
import TarefaItem from "./TarefaItem";

function ListaTarefas() {
  const tarefas = useRecoilValue(tarefasFiltradasState);

  return (
    <ul>
      {tarefas.map(tarefa => (
        <TarefaItem key={tarefa.id} tarefa={tarefa} />
      ))}
    </ul>
  );
}

export default ListaTarefas;