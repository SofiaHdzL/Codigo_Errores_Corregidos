import { TablaEmpleados } from "../Models/empleados.models.js";
export const test2 = async () => { //permitir a mongodb terminar su trabajo antes de tiempo
    console.log("Si se esta llamando al controlador");
    try {
        await TablaEmpleados.create([
            {
                NoEmpleado: 1,
                Nombre: "Luis",
                Sueldo: 200000
            },
            {
                NoEmpleado: 2,
                Nombre: "Carlos",
                Sueldo: 180000
            }
        ]);
        console.log("Empleado guardado");
    }   catch (error) {
        console.log(error);
    }
    };