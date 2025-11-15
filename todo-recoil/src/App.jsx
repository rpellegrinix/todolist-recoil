import { useState } from 'react';
import FiltroTarefas from './components/FiltroTarefas';
import ListaTarefas from './components/ListaTarefas';
import FormularioTarefas from './components/FormularioTarefas';
import './App.css';

function App() {
  return (
    <div className='app'>
      <FormularioTarefas />
      <FiltroTarefas />
      <ListaTarefas />
    </div>
  )
}

export default App;

