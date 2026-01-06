export default function Navbar({ setVista }) {
  return (
    <nav className="navbar">
      <button onClick={() => setVista('productos')}>Productos</button>
      <button onClick={() => setVista('proveedores')}>Proveedores</button>
      <button onClick={() => setVista('ventas')}>Ventas</button>
      <button onClick={() => setVista('compras')}>Compras</button>
    </nav>
  );
}
