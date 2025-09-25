// ListaAnimales.jsx
export function ListaAnimales({ nombre, imagen }) {
  return (
    <div>
      <img src={imagen} alt={nombre} width="200" />
      <p>{nombre}</p>
    </div>
  );
}
