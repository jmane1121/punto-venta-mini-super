export default function Modal({ texto, onConfirmar, onCerrar }) {
  return (
    <div className="modal">
      <div className="modal-content">
        <p>{texto}</p>
        <button onClick={onConfirmar}>Confirmar</button>
        <button onClick={onCerrar}>Cancelar</button>
      </div>
    </div>
  );
}
