import mongoose from "mongoose";

const esquema = new mongoose.Schema({
    Producto: String,
    Stock: Number,
    Precio: Number
});
export const TablaPapeleria = mongoose.model("PAPELERIA GANDHI", esquema);