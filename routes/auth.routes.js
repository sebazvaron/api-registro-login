
// Lógica de los endpoints de autenticación: registro e inicio de sesión.
// Importamos el Router de Express, que nos permite definir rutas en un archivo separado
// en vez de meter todo en server.js.
const express = require('express');
const router = express.Router();

// Importamos las funciones y el arreglo de usuarios que creamos en data/usuarios.js
const { buscarUsuario, agregarUsuario } = require('../data/usuarios');

// Endpoint de registro: POST /registro
// Recibe "usuario" y "contrasena" en el body de la petición (en formato JSON).
router.post('/registro', (req, res) => {
    const { usuario, contrasena } = req.body;

    // Validamos que llegaron ambos datos.
    if (!usuario || !contrasena) {
        return res.status(400).json({ mensaje: 'Debe enviar usuario y contraseña.' });
    }

    // Verificamos que el usuario no exista ya.
    const existente = buscarUsuario(usuario);
    if (existente) {
        return res.status(400).json({ mensaje: 'El usuario ya está registrado.' });
    }

    // Si todo está bien, lo agregamos al arreglo de usuarios.
    agregarUsuario(usuario, contrasena);
    res.status(201).json({ mensaje: 'Usuario registrado exitosamente.' });
});

// Endpoint de inicio de sesión: POST /login
// Recibe "usuario" y "contrasena", y valida si coinciden con un usuario registrado.
router.post('/login', (req, res) => {
    const { usuario, contrasena } = req.body;

    if (!usuario || !contrasena) {
        return res.status(400).json({ mensaje: 'Debe enviar usuario y contraseña.' });
    }

    // Buscamos el usuario en el arreglo.
    const encontrado = buscarUsuario(usuario);

    // Si no existe, o la contraseña no coincide, devolvemos error de autenticación.
    if (!encontrado || encontrado.contrasena !== contrasena) {
        return res.status(401).json({ mensaje: 'Error en la autenticación: usuario o contraseña incorrectos.' });
    }

    // Si coincide, devolvemos el mensaje de autenticación satisfactoria.
    res.status(200).json({ mensaje: 'Autenticación satisfactoria.' });
});

// Exportamos el router para poder usarlo en server.js
module.exports = router;