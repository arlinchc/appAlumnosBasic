import {Alumno} from "../models/Alumno";

//Declarar una propiedad llamada alumnos para recorrer
//el arreglo con los datos de los alumnos
type Props = {
  alumnos: Alumno[];
};

export default function TablaAlumnos({alumnos}: Props){
  return (
    <table>
        <thead>
          <tr>
            <th>No. </th>
            <th>Nombre</th>
            <th>Carrera</th>
            <th>Tipo</th>
          </tr>
        </thead>
        <tbody>
            {alumnos.map((alumno, index) =>(
              <tr key ={index}>
                 <td>{index + 1}</td>
                 <td>{alumno.nombre}</td>
                 <td>{alumno.carrera}</td>
                 <td>{alumno.mostrarTipoAlumno()}</td>
              </tr>
            ))
          }
        </tbody>
    </table>
    );
}
