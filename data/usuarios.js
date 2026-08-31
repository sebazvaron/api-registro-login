
// Este archivo guarda los usuarios registrados y las funciones para buscarlos o agregarlos.    
// Los usuarios se guardan en un arreglo en memoria (se borran si se reinicia el servidor).

// Arreglo donde se van a guardar los usuarios registrados.
// Cada usuario es un objeto con "usuario" y "contrasena".
const usuarios = [];

// Busca un usuario por su nombre de usuario.
// Recibe el nombre de usuario y devuelve el objeto si lo encuentra, o "undefined" si no existe.
function buscarUsuario(nombreUsuario) {
    return usuarios.find(u => u.usuario === nombreUsuario);
}

// Agrega un nuevo usuario al arreglo.
// Recibe el nombre de usuario y la contraseña, crea un objeto con ellos y lo guarda.
function agregarUsuario(nombreUsuario, contrasena) {
    const nuevoUsuario = { usuario: nombreUsuario, contrasena: contrasena };
    usuarios.push(nuevoUsuario);
    return nuevoUsuario;
}

// Exportamos el arreglo y las funciones para poder usarlos en otros archivos.
module.exports = { usuarios, buscarUsuario, agregarUsuario };