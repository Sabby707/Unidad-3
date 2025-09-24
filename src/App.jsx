import "./App.css";
import { ListaAnimales } from "./componentes/ListaAnimales";
import { Frutas } from "./componentes/Frutas";
import { Semana } from "./componentes/Semana";

function App() {
  const animales = [
    {
      nombre: "gato",
      imagen:
        "https://i.pinimg.com/1200x/5d/98/e1/5d98e1f50ecd12004269fbfa0ada2a9d.jpg",
    },
    {
      nombre: "perro",
      imagen:
        "https://i.pinimg.com/736x/9c/67/38/9c6738bf74f94adf5ed0f9e4170cbf2d.jpg",
    },
    {
      nombre: "mono",
      imagen:
        "https://i.pinimg.com/736x/e8/63/23/e86323d53a9f7c9a59757947c86f96bc.jpg",
    },
  ];

  const frutas = [
    { nombre: "Manzana" },
    { nombre: "Uva" },
    { nombre: "Platano" },
  ];

  const dias = [
    { nombre: "Lunes" },
    { nombre: "Martes" },
    { nombre: "Miercoles" },
    { nombre: "Jueves" },
    { nombre: "Viernes" },
  ];

  return (
    <>
      <h1>Lista de Animales</h1>

      {animales.map(function (animal) {
        return <ListaAnimales imagen={animal.imagen} nombre={animal.nombre} />;
      })}

      <h2>Lista de Frutas</h2>

      <ul>
        {frutas.map(function (fruta) {
          return <Frutas nombre={fruta.nombre} />;
        })}
      </ul>

      <h2>Días de la Semana</h2>

      <ul>
        {dias.map(function (dia) {
          return <Semana nombre={dia.nombre} />;
        })}
      </ul>
    </>
  );
}

export default App;
