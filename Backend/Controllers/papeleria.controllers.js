import { TablaPapeleria } from "../Models/papeleria.models.js";
export const test3 = async () => {
    console.log("Si se esta llamando al controlador");
    try {
        await TablaPapeleria.create([
            {
                Producto: "Lapiz",
                Stock: 40,
                Precio: 20
            },
            {
                Producto: "Pluma",
                Stock: 4,
                Precio: 110
            },
            {
                Producto: "Plumilla",
                Stock: 5,
                Precio: 100
            }
        ]);
        console.log("Productos guardados");
    } catch (error) {
        console.log(error);
    }
};