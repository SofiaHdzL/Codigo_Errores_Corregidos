import { Schema, model } from "mongoose";

const esquemaMetropolitana = new Schema({
    Alumno: String,
    Calificacion: Number,
    Materia: String
})
export const TablaMetropolitana = new model("Metropolitana", esquemaMetropolitana);

