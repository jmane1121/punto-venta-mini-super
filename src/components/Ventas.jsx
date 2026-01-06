import { useEffect, useState } from "react";
import { supabase } from "../supabase";

export default function Ventas() {
  const [ventas, setVentas] = useState([]);
  const [productos, setProductos] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [productoId, setProductoId] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [precio, setPrecio] = useState("");

  const total = cantidad && precio ? cantidad * precio : 0;

  /* =========================
     CARGAR PRODUCTOS
  ========================= */
  const cargarProductos = async () => {
    const { data, error } = await supabase
      .from("productos")
      .select("id, nombre")
      .order("nombre");

    if (!error) setProductos(data);
  };

  /* =========================
     CARGAR VENTAS
  ========================= */
  const cargarVentas = async () => {
    const { data, error } = await supabase
      .from("ventas")
      .select(`
        id,
        cantidad,
        precio,
        total,
        fecha,
        producto:productos(nombre)
      `)
      .order("fecha", { ascending: false });

    if (!error) setVentas(data);
  };

  useEffect(() => {
    cargarVentas();
    cargarProductos();
  }, []);

  /* =========================
     REGISTRAR VENTA
  ========================= */
  const registrarVenta = async () => {
    await supabase.from("ventas").insert([
      {
        producto_id: productoId,
        cantidad: Number(cantidad),
        precio: Number(precio),
        total,
        fecha: new Date()
      }
    ]);

    setProductoId("");
    setCantidad("");
    setPrecio("");
    setShowModal(false);
    cargarVentas();
  };

  return (
    <div className="container-fluid">
      <div className="card shadow-sm">
        <div className="card-body">

          {/* HEADER */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4>Ventas</h4>
            <button
              className="btn btn-add-venta"
              onClick={() => setShowModal(true)}
            >
              + Nueva venta
            </button>
          </div>

          {/* TABLA */}
          <div className="table-responsive">
            <table className="table table-bordered align-middle table-sm">
              <thead className="table-light">
                <tr>
                  <th>Producto</th>
                  <th className="text-center">Cantidad</th>
                  <th className="text-center">Precio</th>
                  <th className="text-center">Total</th>
                </tr>
              </thead>
              <tbody>
                {ventas.map((v) => (
                  <tr key={v.id}>
                    <td>{v.producto?.nombre}</td>
                    <td className="text-center">{v.cantidad}</td>
                    <td className="text-center">${v.precio}</td>
                    <td className="fw-bold text-success text-center">
                      ${v.total}
                    </td>
                  </tr>
                ))}

                {ventas.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center text-muted">
                      No hay ventas registradas
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <>
          <div className="modal fade show d-block">
            <div className="modal-dialog">
              <div className="modal-content bg-white rounded shadow">

                <div className="modal-header">
                  <h5>Nueva venta</h5>
                </div>

                <div className="modal-body">
                  {/* PRODUCTO */}
                  <select
                    className="form-select mb-3"
                    value={productoId}
                    onChange={(e) => setProductoId(e.target.value)}
                  >
                    <option value="">Selecciona producto</option>
                    {productos.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.nombre}
                      </option>
                    ))}
                  </select>

                  <input
                    type="number"
                    className="form-control mb-3"
                    placeholder="Cantidad"
                    value={cantidad}
                    onChange={(e) => setCantidad(e.target.value)}
                  />

                  <input
                    type="number"
                    className="form-control mb-3"
                    placeholder="Precio unitario"
                    value={precio}
                    onChange={(e) => setPrecio(e.target.value)}
                  />

                  <input
                    className="form-control fw-bold text-success"
                    value={`Total: $${total}`}
                    disabled
                  />
                </div>

                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Cancelar
                  </button>
                  <button
                    className="btn btn-primary"
                    onClick={registrarVenta}
                    disabled={!productoId || !cantidad || !precio}
                  >
                    Registrar venta
                  </button>
                </div>

              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </>
      )}
    </div>
  );
}
