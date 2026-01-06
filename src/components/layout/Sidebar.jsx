import Informes from '../Informes';

export default function Sidebar({ setVista }) {
  return (
    <aside className="sidebar">
      <Informes />

      {/* BOTÓN GRÁFICAS */}
      <button
        className="btn btn-dark mt-3"
        onClick={() => setVista('graficas')}
      >
        📊 Gráficas
      </button>
    </aside>
  );
}
