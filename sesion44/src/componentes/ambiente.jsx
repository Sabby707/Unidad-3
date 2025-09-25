import { useState } from "react";

// Cambiamos el entorno de oscuro a claro
export function Ambiente() {
  const [oscuro, setOscuro] = useState(false);

  return (
    <div>
      <h1
        style={{
          backgroundColor: oscuro ? "black" : "white",
          color: oscuro ? "white" : "black",
          padding: "10px",
        }}
      >
        Ambiente {oscuro ? "Oscuro" : "Claro"}
        
      </h1>

      <button onClick={() => setOscuro(!oscuro)}>
        Cambiar ambiente
      </button>
    </div>
  );
}
