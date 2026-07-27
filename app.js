const express = require('express');
const app = express();
const dbconnect = require('./config/db'); // Importar la conexión a la base de datos

app.use(express.json()); // Middleware para interpretar JSON

// Ruta de prueba
app.get('/', (req, res) => {
    res.send('El servidor está funcionando correctamente');
});

// Probar la conexión a la base de datos y arrancar el servidor
dbconnect().then(() => {
    app.listen(3000, () => {
        console.log('El servidor está corriendo en el puerto 3000');
    });
}).catch(err => {
    console.error('No se pudo iniciar el servidor debido a un error en la base de datos');
});

