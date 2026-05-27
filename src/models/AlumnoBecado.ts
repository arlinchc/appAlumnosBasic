//Subclase Alumno becado, usa herencia, super() y polimorfismo
import {Alumno} from "./Alumno";

export class AlumnoBecado extends Alumno {
    public porcentajeBeca: number;

    constructor(
        nombre: string,
        carrera: string,
        porcentajeBeca: number
    ){
        super(nombre, carrera);
        this.porcentajeBeca = porcentajeBeca;
    }

    //Uso del polimorfismo
    mostrarTipoAlumno(): string {
        return `Alumno Becado (${this.porcentajeBeca}%)`
        
    }

}
