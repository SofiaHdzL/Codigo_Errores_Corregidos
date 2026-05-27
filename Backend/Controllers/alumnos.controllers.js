import { TablaAlumnos } from "../Models/alumnos.model.js";

TablaAlumnos.create({
    Nombre: "Panfilo",
    Calificacion: 5,
    Materia: "Matematicas"
})

export const test = (() => console.log("Si se esta llamando al controlador "))

