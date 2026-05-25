import { TablaMetropolitana } from "../Models/metropolitana.models.js";
export const test4 = async () => {
    console.log("Si se esta llamando al controlador");
    try {
        await TablaMetropolitana.create([
            {
                Alumno: "Luis",
                Calificacion: 10,
                Materia: "Calculo"
            },
            {
                Alumno: "Abigail",
                Calificacion: 1,
                Materia: "Ingles"
            },
            {
                Alumno: "Pepe",
                Calificacion: -10,
                Materia: "EN TODAS"
            },
            {
                Alumno: "Carlos",
                Calificacion: 0,
                Materia: "Español"
            }
        ]);
        console.log("Metropolitanos guardados");
    } catch (error) {
        console.log(error);
    }
};