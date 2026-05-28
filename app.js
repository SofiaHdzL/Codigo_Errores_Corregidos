import mongoose from "mongoose";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { test } from "./Backend/Controllers/alumnos.controllers.js";
import { test2 } from "./Backend/Controllers/empleados.controllers.js";
import { test3 } from "./Backend/Controllers/papeleria.controllers.js";
import { test4 } from "./Backend/Controllers/metropolitana.controllers.js";

dotenv.config();
mongoose.connect(process.env.url_bd)
/*.then(() => {

    console.log("Funciono la base de datos");

    test();
    test2();
    test3();
    test4();

}) */
.then(()=>console.log("Funciono la base de datos"))
.catch((error) => console.log("No jalo esta madre"));

const app = express();

app.use(cors());

app.listen(4000, () => console.log("Funciona el servidor"));

test();
test2();
test3();
test4();

//Le movi pq por alguna razon mongodb terminada antes de tiempo y no me guardaba los empleados y mas