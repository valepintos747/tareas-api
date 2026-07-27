const express = require('express');
const router = express.Router();
const ModelTarea = require('../models/tareamodel'); // Importar el modelo de tareas

// Obtener todas los tareas (GET)
router.get('/tareas', async (req, res) => {
    try {
        const tareas = await ModelTarea.find(); // Obtener todas los tareas
        res.status(200).send(tareas);
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al obtener las tareas', error });
    }
});

// Obtener una tarea por ID (GET)
router.get('/tareas/:id', async (req, res) => {
    try {
        const tarea = await ModelTarea.findById(req.params.id); // Buscar tarea por ID
        if (!tarea) {
            return res.status(404).send({ mensaje: 'Tarea no encontrada' });
        }
        res.status(200).send(tarea);
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al obtener la tarea', error });
    }
});

// Crear una nueva tarea (POST)
router.post('/tareas', async (req, res) => {
    const body = req.body;
    try {
        const nuevaTarea = await ModelTarea.create(body); // Insertar en la base de datos
        res.status(201).send(nuevaTarea); // 201 indica que se ha creado un recurso
    } catch (error) {
        res.status(400).send(error); // Manejar errores
    }
});

// Actualizar una tarea por ID (PUT)
router.put('/tareas/:id', async (req, res) => {
    try {
        const tareaActualizada = await ModelTarea.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!tareaActualizada) {
            return res.status(404).send({ mensaje: 'Tarea no encontrada' });
        }
        res.status(200).send(tareaActualizada);
    } catch (error) {
        res.status(400).send({ mensaje: 'Error al actualizar la tarea', error });
    }
});

// Eliminar una tarea por ID (DELETE)
router.delete('/tareas/:id', async (req, res) => {
    try {
        const tareaEliminada = await ModelTarea.findByIdAndDelete(req.params.id); // Eliminar tarea por ID
        if (!tareaEliminada) {
            return res.status(404).send({ mensaje: 'Tarea no encontrada' });
        }
        res.status(200).send({ mensaje: 'Tarea eliminada correctamente' });
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al eliminar la tarea', error });
    }
});

module.exports = router;