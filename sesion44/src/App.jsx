import './App.css'
import { Contador } from './componentes/contador.jsx'
import { Ambiente } from './componentes/ambiente.jsx'

export function App() {
  //Estructuración
  const animales =["perro", "gato", "raton"]
  //Destructuración
  const [animal1, animal2, animal3]= animales

  console.log(animal1)
  console.log(animal2)
  console.log(animal3)


  
  return (
  <>
    <h1>Contador</h1>
    <Contador />
    <Ambiente/>
  </>
)









}