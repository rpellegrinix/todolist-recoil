import { selector } from "recoil";
import { tarefasState } from "../atoms/tarefasAtom";
import { filtroState } from "../atoms/filtroAtom";

const tarefasFiltradasState = selector ({
  key: "tarefasFiltradasState",
  get: ({ get }) => {
    const filtroAtual = get(filtroState);
    const tarefas = get(tarefasState);

    switch (filtroAtual) {
      case "concluídas":
        return tarefas.filter(tarefa => tarefa.concluida);
      case "pendentes":
        return tarefas.filter(tarefa => !tarefa.concluida);
      default:
        return tarefas;    
    }
  }
});

export { tarefasFiltradasState };