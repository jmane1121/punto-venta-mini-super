import { useEffect, useState } from "react";
import { supabase } from "../supabase";

export default function Proveedores() {
  const [proveedores, setProveedores] = useState([]);
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  /* ==========================
     OBTENER PROVEEDORES
  ========================== */
  const obtenerProveedores = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("proveedores")
      .select("*")
      .order("nombre", { ascending: true });

    if (error) {
      console.error(error);
    } else {
      setProveedores(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    obtenerProveedores();
  }, []);

  /* ==========================
     INSERTAR / EDITAR
  ========================== */
  const guardarProveedor = async () => {
    if (!nombre.trim()) return;

    if (editId) {
      // EDITAR
      await supabase
        .from("proveedores")
        .update({ nombre, telefono, email })
        .eq("id", editId);
    } else {
      // INSERTAR
      await supabase.from("proveedores").insert([
        { nombre, telefono, email }
      ]);
    }

    limpiarFormulario();
    obtenerProveedores();
  };

  /* ==========================
     ELIMINAR
  ========================== */
  const eliminarProveedor = async (id) => {
    if (!confirm("¿Deseas eliminar este proveedor?")) return;

    await supabase.from("proveedores").delete().eq("id", id);
    obtenerProveedores();
  };

  /* ==========================
     EDITAR
  ========================== */
  const editarProveedor = (proveedor) => {
    setNombre(proveedor.nombre);
    setTelefono(proveedor.telefono || "");
    setEmail(proveedor.email || "");
    setEditId(proveedor.id);
  };

  const limpiarFormulario = () => {
    setNombre("");
    setTelefono("");
    setEmail("");
    setEditId(null);
  };

  const botonHabilitado = nombre.trim() !== "";

  return (
    <div className="container mt-4" style={{ maxWidth: "950px" }}>
      <div className="card shadow-sm">
        <div className="card-body">

          <h4 className="mb-4">Proveedores</h4>

          {/* FORMULARIO */}
          <div className="providers-toolbar mb-4">
            <div className="providers-inputs">
              <input
                className="form-control"
                placeholder="Nombre del proveedor"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />

              <input
                className="form-control"
                placeholder="Teléfono"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
              />

              <input
                className="form-control"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button
              className="btn btn-add-provider"
              onClick={guardarProveedor}
              disabled={!botonHabilitado}
            >
              {editId ? "Guardar cambios" : "+ Nuevo proveedor"}
            </button>
          </div>

          {/* TABLA */}
          <table className="table table-sm align-middle">
            <thead className="table-light small">
              <tr>
                <th>Nombre</th>
                <th>Teléfono</th>
                <th>Email</th>
                <th className="text-center">Acciones</th>
              </tr>
            </thead>

            <tbody className="small">
              {loading && (
                <tr>
                  <td colSpan="4" className="text-center py-3">
                    Cargando...
                  </td>
                </tr>
              )}

              {!loading &&
                proveedores.map((p) => (
                  <tr key={p.id}>
                    <td>{p.nombre}</td>
                    <td>{p.telefono || "-"}</td>
                    <td>{p.email || "-"}</td>
                    <td className="text-center">
                      <button
                        className="btn btn-action-edit me-2"
                        onClick={() => editarProveedor(p)}
                      >
                        Editar
                      </button>

                      <button
                        className="btn btn-action-delete"
                        onClick={() => eliminarProveedor(p.id)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}

              {!loading && proveedores.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center text-muted py-3">
                    No hay proveedores registrados
                  </td>
                </tr>
              )}
            </tbody>
          </table>

        </div>
      </div>
    </div>
  );
}
