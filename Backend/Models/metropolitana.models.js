import mongoose from "mongoose";

const esquema = new mongoose.Schema({
    Alumno: String,
    Calificacion: Number,
    Materia: String
});
export const TablaMetropolitana = mongoose.model("Metropolitana", esquema);