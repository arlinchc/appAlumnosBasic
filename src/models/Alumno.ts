//Declarar la clase Alumno como superclase
export class Alumno{
    //propiedades
    public nombre: string;
    public carrera: string;

    //método constructor
    constructor(nombre: string, carrera: string){
        this.nombre = nombre;
        this.carrera = carrera;
    }
    
    mostrarTipoAlumno(): string{
        return "Alumno regular";
    }
}

