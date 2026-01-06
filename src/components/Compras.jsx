import { useEffect, useState } from "react";
import { supabase } from "../supabase";

export default function Compras() {
  const [compras, setCompras] = useState([]);
  const [proveedores, setProveedores] = useState([]);
  const [productos, setProductos] = useState([]);

  const [proveedorId, setProveedorId] = useState("");
  const [productoId, setProductoId] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [precio, setPrecio] = useState("");

  const total = cantidad && precio ? cantidad * precio : 0;

  useEffect(() => {
    cargarCompras();
    cargarProveedores();
    cargarProductos();
  }, []);

  async function cargarCompras() {
    const { data } = await supabase
      .from("compras")
      .select(`
        id,
        cantidad,
        precio,
        total,
        fecha,
        proveedores(nombre),
        productos(nombre)
      `)
      .order("fecha", { ascending: false });

    setCompras(data || []);
  }

  async function cargarProveedores() {
    const { data } = await supabase
      .from("proveedores")
      .select("id, nombre")
      .order("nombre");

    setProveedores(data || []);
  }

  async function cargarProductos() {
    const { data } = await supabase
      .from("productos")
      .select("id, nombre, precio")
      .order("nombre");

    setProductos(data || []);
  }

  // Cargar precio automático al elegir producto
  useEffect(() => {
    if (!productoId) {
      setPrecio("");
      return;
    }

    const prod = productos.find(p => p.id === productoId);
    if (prod) setPrecio(prod.precio);
  }, [productoId, productos]);

  async function registrarCompra(e) {
    e.preventDefault();

    const { error } = await supabase.from("compras").insert([
      {
        proveedor_id: proveedorId,
        producto_id: productoId,
        cantidad: Number(cantidad),
        precio: Number(precio),
        total,
        fecha: new Date()
      }
    ]);

    if (!error) {
      setProveedorId("");
      setProductoId("");
      setCantidad("");
      setPrecio("");
      cargarCompras();
    } else {
      console.error(error);
      alert(error.message);
    }
  }

  return (
    <div className="container-fluid">
      <div className="card shadow-sm">
        <div className="card-body">

          {/* HEADER */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="mb-0">Compras</h4>
          </div>

          {/* FORMULARIO */}
          <form onSubmit={registrarCompra} className="mb-4">
            <div className="d-flex align-items-center" style={{ gap: "10px", flexWrap: "wrap" }}>

              <select
                className="form-control form-control-sm"
                style={{ width: "170px" }}
                value={proveedorId}
                onChange={(e) => setProveedorId(e.target.value)}
              >
                <option value="">Proveedor</option>
                {proveedores.map(p => (
                  <option key={p.id} value={p.id}>{p.nombre}</option>
                ))}
              </select>

              <select
                className="form-control form-control-sm"
                style={{ width: "170px" }}
                value={productoId}
                onChange={(e) => setProductoId(e.target.value)}
              >
                <option value="">Producto</option>
                {productos.map(p => (
                  <option key={p.id} value={p.id}>{p.nombre}</option>
                ))}
              </select>

              <input
                type="number"
                placeholder="Cant."
                className="form-control form-control-sm text-center"
                style={{ width: "80px" }}
                value={cantidad}
                onChange={(e) => setCantidad(e.target.value)}
              />

              <input
                type="number"
                className="form-control form-control-sm text-center"
                style={{ width: "90px" }}
                value={precio}
                disabled
              />

              <input
                className="form-control form-control-sm fw-bold text-success text-center"
                style={{ width: "110px" }}
                value={`$${total}`}
                disabled
              />

              <button
                type="submit"
                className="btn btn-success btn-sm px-4"
                disabled={!proveedorId || !productoId || !cantidad}
              >
                Registrar
              </button>
            </div>
          </form>

          {/* TABLA */}
          <div className="table-responsive">
            <table className="table table-sm table-striped align-middle">
              <thead className="table-light">
                <tr>
                  <th>Proveedor</th>
                  <th>Producto</th>
                  <th className="text-center">Cantidad</th>
                  <th className="text-center">Precio</th>
                  <th className="text-center">Total</th>
                </tr>
              </thead>
              <tbody>
                {compras.map((c) => (
                  <tr key={c.id}>
                    <td>{c.proveedores?.nombre}</td>
                    <td>{c.productos?.nombre}</td>
                    <td className="text-center">{c.cantidad}</td>
                    <td className="text-center">${c.precio}</td>
                    <td className="text-center fw-bold text-success">
                      ${c.total}
                    </td>
                  </tr>
                ))}

                {compras.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center text-muted py-3">
                      No hay compras registradas
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}
