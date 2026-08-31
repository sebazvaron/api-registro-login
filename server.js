
// Archivo principal: arranca el servidor Express y conecta las rutas.

// Importamos Express, el framework que instalamos con npm.
const express = require('express');

// Importamos las rutas de autenticación que creamos en routes/auth.routes.js
const authRoutes = require('./routes/auth.routes');

// Creamos la aplicación de Express.
const app = express();

// Middleware: le decimos a Express que interprete el body de las peticiones como JSON.
// Sin esta línea, "req.body" llegaría vacío en nuestras rutas de registro/login.
app.use(express.json());

// Ruta raíz, solo para confirmar que el servidor está vivo cuando la visitas desde el navegador.
app.get('/', (req, res) => {
    res.send('API de registro e inicio de sesión funcionando correctamente.');
});

// Conectamos las rutas de autenticación (/registro y /login) a la aplicación.
app.use('/', authRoutes);

// Puerto donde va a escuchar el servidor.
const PORT = 3000;

// Arrancamos el servidor y mostramos un mensaje en consola cuando quede listo.
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});