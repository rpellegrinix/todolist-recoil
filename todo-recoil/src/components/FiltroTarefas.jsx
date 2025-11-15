import { useRecoilState } from "recoil";
import { filtroState } from "../atoms/filtroAtom";

function FiltroTarefas() {
  const [filtro, setFiltro] = useRecoilState(filtroState);

  return (
    <div className="botoes">
    <button onClick={() => setFiltro("todas")}>Todas</button>
    <button onClick={() => setFiltro("concluídas")}>Concluídas</button>
    <button onClick={() => setFiltro("pendentes")}>Pendentes</button>
    </div>
  )
}

export default FiltroTarefas;