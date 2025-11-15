import { useState } from "react";
import { useRecoilState } from "recoil";
import { tarefasState } from "../atoms/tarefasAtom";

function FormularioTarefas() {
  const [novoTexto, setNovoTexto] = useState("");
  const [tarefas, setTarefas] = useRecoilState(tarefasState);

  function handleAdicionar(e) {
    e.preventDefault();

    if (novoTexto.trim() === "") return;

    const novaTarefa = {
      id: Date.now(),
      texto: novoTexto,
      concluida: false
    };

    setTarefas([...tarefas, novaTarefa]);
    setNovoTexto("");
  }

  return (
    <form className="input" onSubmit={handleAdicionar}>
      <input value={novoTexto}
      onChange={e => setNovoTexto(e.target.value)}
      placeholder="Digite uma nova tarefa"
      />
      <button type="submit">Adicionar</button>
    </form>
  );
}

export default FormularioTarefas;