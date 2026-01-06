import { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import { useNavigate } from 'react-router-dom';

export default function Informes() {
  const [totalVentas, setTotalVentas] = useState(0);
  const [totalProductos, setTotalProductos] = useState(0);
  const [totalStock, setTotalStock] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    cargarInformes();
  }, []);

  async function cargarInformes() {
    const { data: ventas } = await supabase.from('ventas').select('total');
    const sumaVentas = ventas?.reduce((acc, v) => acc + v.total, 0) || 0;
    setTotalVentas(sumaVentas);

    const { data: productos } = await supabase.from('productos').select('cantidad');
    setTotalProductos(productos.length);

    const stock = productos.reduce((acc, p) => acc + p.cantidad, 0);
    setTotalStock(stock);
  }

  return (
    <section>
      <h2>Informes</h2>

      <div className="dashboard">
        <div className="card">
          <h3>Total en Ventas</h3>
          <p>${totalVentas.toFixed(2)}</p>
        </div>

        <div className="card">
          <h3>Productos Registrados</h3>
          <p>{totalProductos}</p>
        </div>

        <div className="card">
          <h3>Stock Total</h3>
          <p>{totalStock}</p>
        </div>
      </div>

      {/* BOTÓN NUEVO */}
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <button
          className="btn btn-primary btn-sm px-4"
          onClick={() => navigate('/graficas')}
        >
          Ver gráficas 📊
        </button>
      </div>
    </section>
  );
}
