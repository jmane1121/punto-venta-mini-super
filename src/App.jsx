import { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Navbar from './components/layout/Navbar';
import Productos from './components/Productos';
import Proveedores from './components/Proveedores';
import Ventas from './components/Ventas';
import Compras from './components/Compras';
import Graficas from './components/Graficas';

function App() {
  const [vista, setVista] = useState('productos');

  return (
    <div className="layout">
      <Sidebar setVista={setVista} />

      <main className="contenido">
        <Navbar setVista={setVista} />

        {vista === 'productos' && <Productos />}
        {vista === 'proveedores' && <Proveedores />}
        {vista === 'ventas' && <Ventas />}
        {vista === 'compras' && <Compras />}
        {vista === 'graficas' && <Graficas />}
      </main>
    </div>
  );
}


export default App;
