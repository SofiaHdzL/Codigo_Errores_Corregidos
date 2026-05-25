import mongoose from "mongoose";

const esquema = new mongoose.Schema({
    NoEmpleado: Number,
    Nombre: String,
    Sueldo: Number
});
export const TablaEmpleados = mongoose.model("NISSAN", esquema);