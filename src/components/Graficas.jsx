import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

export default function Graficas() {
  const [ventas, setVentas] = useState([]);
  const [compras, setCompras] = useState([]);
  const [filtro, setFiltro] = useState("dia");

  useEffect(() => {
    cargarDatos();
  }, [filtro]);

  async function cargarDatos() {
    const { data: ventasData } = await supabase
      .from("ventas")
      .select("total, fecha");

    const { data: comprasData } = await supabase
      .from("compras")
      .select("total, fecha");

    setVentas(agruparPorTiempo(ventasData || []));
    setCompras(agruparPorTiempo(comprasData || []));
  }

  function agruparPorTiempo(data) {
    const grupos = {};

    data.forEach(item => {
      const fecha = new Date(item.fecha);
      let clave = "";

      if (filtro === "dia") {
        clave = fecha.toLocaleDateString();
      }
      if (filtro === "semana") {
        const semana = Math.ceil(fecha.getDate() / 7);
        clave = `Semana ${semana}`;
      }
      if (filtro === "mes") {
        clave = fecha.toLocaleString("default", { month: "short" });
      }

      grupos[clave] = (grupos[clave] || 0) + item.total;
    });

    return Object.keys(grupos).map(k => ({
      periodo: k,
      total: grupos[k]
    }));
  }

  return (
    <div className="container mt-4">
      <h4>Gráficas</h4>

      {/* FILTRO */}
      <div className="mb-3">
        <select
          className="form-select form-select-sm"
          style={{ maxWidth: "200px" }}
          value={filtro}
          onChange={e => setFiltro(e.target.value)}
        >
          <option value="dia">Por día</option>
          <option value="semana">Por semana</option>
          <option value="mes">Por mes</option>
        </select>
      </div>

      {/* VENTAS */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h6>Ventas</h6>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={ventas}>
              <XAxis dataKey="periodo" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="total" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* COMPRAS */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h6>Compras</h6>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={compras}>
              <XAxis dataKey="periodo" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="total" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
