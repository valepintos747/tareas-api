const mongoose = require('mongoose');

// Definir el esquema de tareas
const TareaSchema = new mongoose.Schema(
    {
        titulo: {
            type: String,
            required: true,
        },
        descripcion: {
            type: String,
            required: true,
        }
    },
    {
        timestamps: true, // Añadir las fechas de creación y modificación automáticamente
    }
);

// Crear el modelo de tarea
const ModelTarea = mongoose.model("tareas", TareaSchema);
module.exports = ModelTarea;