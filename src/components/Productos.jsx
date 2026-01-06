import { useEffect, useState } from "react";
import { supabase } from "../supabase";

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [filtroNombre, setFiltroNombre] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("");

  const [form, setForm] = useState({
    nombre: "",
    marca: "",
    tipo: "",
    precio: "",
    cantidad: "",
  });

  /* =========================
     CARGAR PRODUCTOS
  ==========================*/
  useEffect(() => {
    cargarProductos();
  }, []);

  async function cargarProductos() {
    const { data, error } = await supabase
      .from("productos")
      .select("*")
      .order("nombre");

    if (!error) setProductos(data);
  }

  /* =========================
     FORM
  ==========================*/
  const limpiarForm = () => {
    setForm({
      nombre: "",
      marca: "",
      tipo: "",
      precio: "",
      cantidad: "",
    });
    setEditId(null);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* =========================
     GUARDAR / EDITAR
  ==========================*/
  async function guardarProducto() {
    if (!form.nombre || !form.precio || !form.cantidad) return;

    if (editId) {
      await supabase
        .from("productos")
        .update({
          nombre: form.nombre,
          marca: form.marca,
          tipo: form.tipo,
          precio: Number(form.precio),
          cantidad: Number(form.cantidad),
        })
        .eq("id", editId);
    } else {
      await supabase.from("productos").insert([
        {
          nombre: form.nombre,
          marca: form.marca,
          tipo: form.tipo,
          precio: Number(form.precio),
          cantidad: Number(form.cantidad),
        },
      ]);
    }

    setShowModal(false);
    limpiarForm();
    cargarProductos();
  }

  /* =========================
     ELIMINAR
  ==========================*/
  async function eliminarProducto(id) {
    if (!confirm("¿Eliminar producto?")) return;

    await supabase.from("productos").delete().eq("id", id);
    cargarProductos();
  }

  /* =========================
     EDITAR
  ==========================*/
  function editarProducto(producto) {
    setForm(producto);
    setEditId(producto.id);
    setShowModal(true);
  }

  /* =========================
     UTILIDADES
  ==========================*/
  const colorStock = (cantidad) => {
    if (cantidad < 10) return "danger";
    if (cantidad <= 20) return "warning";
    return "success";
  };

  const productosFiltrados = productos.filter(
    (p) =>
      p.nombre.toLowerCase().includes(filtroNombre.toLowerCase()) &&
      p.tipo.toLowerCase().includes(filtroTipo.toLowerCase())
  );

  /* =========================
     UI
  ==========================*/
  return (
    <div className="container mt-4" style={{ maxWidth: "900px" }}>
      <div className="card shadow-sm">
        <div className="card-body">
          {/* TOOLBAR */}
          <div
            className="mb-4"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "20px",
            }}
          >
            {/* IZQUIERDA → FILTROS */}
            <div
              style={{
                display: "flex",
                gap: "12px",
                alignItems: "center",
                flexWrap: "nowrap",
              }}
            >
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="Buscar por nombre"
                value={filtroNombre}
                onChange={(e) => setFiltroNombre(e.target.value)}
                style={{ width: "200px" }}
              />

              <select
                className="form-select form-select-sm"
                value={filtroTipo}
                onChange={(e) => setFiltroTipo(e.target.value)}
                style={{ width: "160px" }}
              >
                <option value="">Todos los tipos</option>
                <option value="Bebidas">Bebidas</option>
                <option value="Galletas">Galletas</option>
                <option value="Dulces">Dulces</option>
                <option value="Sabritas">Sabritas</option>
              </select>
            </div>

            {/* DERECHA → BOTÓN */}
            <button
              className="btn btn-outline-primary btn-sm px-4"
              style={{
                height: "34px",
                whiteSpace: "nowrap",
                fontWeight: "500",
              }}
              onClick={() => {
                limpiarForm();
                setShowModal(true);
              }}
            >
              + Nuevo producto
            </button>
          </div>

          {/* TABLA */}
          <table className="table table-sm align-middle">
            <thead className="table-light small">
              <tr>
                <th>Producto</th>
                <th className="text-center">Precio</th>
                <th className="text-center">Stock</th>
                <th className="text-center">Acciones</th>
              </tr>
            </thead>

            <tbody className="small">
              {productosFiltrados.map((p) => (
                <tr key={p.id}>
                  <td>
                    <strong>{p.nombre}</strong>
                    <div className="text-muted small">
                      {p.marca} · {p.tipo}
                    </div>
                  </td>

                  <td className="text-center">${p.precio}</td>

                  <td className="text-center">
                    <span className={`badge bg-${colorStock(p.cantidad)}`}>
                      {p.cantidad}
                    </span>
                  </td>

                  <td className="text-center">
                    <button
                      className="btn btn-outline-primary btn-sm me-1"
                      onClick={() => editarProducto(p)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => eliminarProducto(p.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}

              {productosFiltrados.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center text-muted py-3">
                    No hay productos
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <>
          <div className="modal fade show d-block">
            <div className="modal-dialog modal-sm modal-dialog-centered">
              <div className="modal-content shadow-lg bg-white">
                <div className="modal-header">
                  <h6 className="modal-title">
                    {editId ? "Editar producto" : "Nuevo producto"}
                  </h6>
                </div>

                <div className="modal-body">
                  {["nombre", "marca", "tipo", "precio", "cantidad"].map(
                    (campo) => (
                      <input
                        key={campo}
                        name={campo}
                        type={
                          campo === "precio" || campo === "cantidad"
                            ? "number"
                            : "text"
                        }
                        className="form-control form-control-sm mb-2"
                        placeholder={campo}
                        value={form[campo]}
                        onChange={handleChange}
                      />
                    )
                  )}
                </div>

                <div className="modal-footer">
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => setShowModal(false)}
                  >
                    Cancelar
                  </button>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={guardarProducto}
                  >
                    Guardar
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
