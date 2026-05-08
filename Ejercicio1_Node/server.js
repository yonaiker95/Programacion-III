// ============================================================
// DOCUMENTACIÓN TÉCNICA - Evaluación 1 Programación III
// Evaluacion1_Programacion_III_Yonaiker_Peralta_V22357130
// ============================================================
// Autor: Yonaiker Peralta (V-22357130)
// Universidad: UNETI
// Asignatura: Programación III
// Fecha: Mayo 2026
//
// Ejercicio 1: Node.js - Animal Favorito
//   Servidor HTTP con módulo nativo http, dos vistas HTML,
//   formulario POST con reemplazo de placeholder {{animal}}.
//
// Ejercicio 2: TypeScript - Enumeraciones
//   Enums de género y país de películas en src/enums.ts,
//   compilación y ejecución en Ejercicio2_TypeScript/.
//
// ============================================================
// Importamos el módulo http nativo de Node.js para crear el servidor sin usar frameworks externos como Express,
// cumpliendo con la recomendación del docente de no usar código autogenerado por frameworks
const http = require('http');

// Importamos el módulo fs para leer los archivos HTML de las vistas desde el sistema de archivos
const fs = require('fs');

// Importamos el módulo path para manejar rutas de archivos de manera segura y multiplataforma
const path = require('path');

// Importamos querystring para parsear los datos enviados desde el formulario HTML en el cuerpo de la petición POST
const querystring = require('querystring');

// Definimos el puerto donde escuchará nuestro servidor, utilizamos el puerto 3002 para evitar conflictos con otros procesos
const PORT = 3002;

// Creamos el servidor HTTP que manejará las peticiones y respuestas según la ruta solicitada
const server = http.createServer((req, res) => {
    // Obtenemos la URL y el método de la petición para determinar qué acción realizar
    const url = req.url;
    const method = req.method;

    // Ruta principal: GET / - Mostramos la Vista 1 con el formulario para ingresar el animal favorito
    if (url === '/' && method === 'GET') {
        // Construimos la ruta absoluta al archivo index.html usando el módulo path para evitar problemas de rutas relativas
        const filePath = path.join(__dirname, 'views', 'index.html');
        
        // Leemos el archivo HTML de forma asíncrona para no bloquear el event loop de Node.js
        fs.readFile(filePath, 'utf8', (err, data) => {
            if (err) {
                // Si hay un error al leer el archivo, devolvemos un código 500 (Error Interno del Servidor)
                res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end('Error interno del servidor al cargar la página');
                return;
            }
            
            // Configuramos la cabecera de la respuesta indicando que el contenido es HTML con codificación UTF-8
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(data);
        });
    }
    // Ruta para procesar el formulario: POST /submit - Interceptamos los datos y mostramos la Vista 2
    else if (url === '/submit' && method === 'POST') {
        // Variables para almacenar los datos que llegan en fragmentos (chunks) desde el cliente
        let body = '';
        
        // Escuchamos el evento 'data' que se dispara cada vez que llega un fragmento de datos del formulario
        req.on('data', chunk => {
            body += chunk.toString();
        });
        
        // Escuchamos el evento 'end' que se dispara cuando todos los datos han sido recibidos
        req.on('end', () => {
            // Parseamos la cadena de datos del formulario para convertirla en un objeto JavaScript
            const postData = querystring.parse(body);
            
            // Extraemos el valor del campo 'animal' enviado desde el formulario
            const animal = postData.animal || 'No especificado';
            
            // Construimos la ruta al archivo resultado.html que contiene la Vista 2
            const resultPath = path.join(__dirname, 'views', 'resultado.html');
            
            // Leemos el archivo de resultado para inyectar el nombre del animal
            fs.readFile(resultPath, 'utf8', (err, data) => {
                if (err) {
                    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
                    res.end('Error interno del servidor al cargar la página de resultado');
                    return;
                }
                
                // Reemplazamos el placeholder {{animal}} en el HTML con el valor real ingresado por el usuario
                // Esta técnica permite pasar datos dinámicos a una página HTML estática sin usar motores de plantillas
                const htmlResult = data.replace(/\{\{animal\}\}/g, animal);
                
                // Enviamos la respuesta con el HTML modificado mostrando el animal favorito
                res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end(htmlResult);
            });
        });
    }
    // Ruta no encontrada: Devolvemos un error 404 si la URL o método no coinciden con las rutas definidas
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Página no encontrada - Error 404');
    }
});

// Iniciamos el servidor para que escuche las peticiones en el puerto definido
server.listen(PORT, () => {
    console.log(`Servidor Node.js ejecutándose en http://localhost:${PORT}`);
    console.log('Presiona Ctrl+C para detener el servidor');
});