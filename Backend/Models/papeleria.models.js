import { Schema, model } from "mongoose";

const esquemaPapeleria = new Schema({
    Producto: String,
    Stock: Number,
    Precio: Number
})
export const TablaPapeleria = new model("PAPELERIA GANDHI", esquemaPapeleria);
