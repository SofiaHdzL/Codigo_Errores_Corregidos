import { Schema, model } from "mongoose";


const esquemaEmpleados = new Schema({
    NoEmpleado: Number,
    Nombre: String,
    Sueldo: Number
})
export const TablaEmpleados = new model("NISSAN", esquemaEmpleados);
