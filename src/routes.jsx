import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Cabecalho from './componentes/Cabecalho';
import Inicio from './paginas/Inicio';
import Ler from './paginas/Ler';
import Criar from './paginas/Criar';
import Alterar from './paginas/Alterar';
import Apagar from './paginas/Apagar';
import 'bootstrap/dist/css/bootstrap.min.css';

function AppRoutes() {
  return (
    <BrowserRouter>
      <Cabecalho />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/ler/:id" element={<Ler />} />
        <Route path="/criar" element={<Criar />} />
        <Route path="/alterar" element={<Alterar />} />
        <Route path="/apagar" element={<Apagar />} />
        <Route path="*" element={<h1 style={{ textAlign: 'center', marginTop: '2rem' }}>Página não encontrada</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
