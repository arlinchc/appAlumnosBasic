import { useState } from "react";

// Importando los estilo
import "./styles/App.css";

import {Alumno} from "./models/Alumno";
import {AlumnoBecado} from "./models/AlumnoBecado";

import TablaAlumnos from "./components/TablaAlumnos";

//Interfaz de front en React para consumir los objetos de las clases
//Alumno y AlumnoBecado, se renderizara en una tabla HTML la lista de
//alumnos en la base de datos
export default function App() {
  const [nombre, setNombre] = useState("");
  const [carrera, setCarrera] = useState("");
  const [alumnos, setAlumnos] = useState<Alumno[]>([
    new Alumno("Oswaldo Aviles", "LITIID"),
    new AlumnoBecado("Fernanda Ozuna", "LITIID", 30)    
  ]
  );
  function registrarAlumno(){
    const nuevoAlumno = new Alumno(nombre, carrera);
    setAlumnos([
        ...alumnos,
        nuevoAlumno
    ]);
    //Limpiar los campos de texto
    setNombre("");
    setCarrera("");
  }

  return (
    <div className="container">
       <h1> Registro de Alumnos  </h1>
       <div className="formulario">
          <input type = "text" placeholder="Nombre completo"
          value = {nombre} onChange={(e) => setNombre(e.target.value)} />
          <input type = "text" placeholder="Carrera"
          value = {carrera} onChange={(e) => setCarrera(e.target.value)} />
          <button onClick={registrarAlumno}>
            Registrar Alumno
          </button>
       </div>   
       <TablaAlumnos alumnos={alumnos} />
     </div>
  );
}
