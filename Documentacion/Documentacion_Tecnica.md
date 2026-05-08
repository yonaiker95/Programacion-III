# Documentación Técnica - Evaluación 1
## Programación III - UNETI

**Estudiante:** Yonaiker Peralta - V22357130  
**Fecha:** Mayo 2026  
**Ponderación:** 25% (5 puntos)

---

## Índice
1. [Introducción](#introducción)
2. [Ejercicio 1: Node.js - Animal Favorito](#ejercicio-1-nodejs---animal-favorito)
3. [Ejercicio 2: TypeScript - Enumeraciones](#ejercicio-2-typescript---enumeraciones)
4. [Instrucciones de Instalación y Uso](#instrucciones-de-instalación-y-uso)
5. [Conclusiones Técnicas](#conclusiones-técnicas)

---

## Introducción

Esta evaluación tiene como objetivo aplicar los contenidos desarrollados en la unidad curricular de Programación III, utilizando tecnologías de servidor (Node.js) y programación tipada (TypeScript).

### Requisitos del Docente
- Código documentado con palabras propias del estudiante
- No usar código autogenerado de frameworks
- En Node.js usar módulos nativos (http, fs, path, querystring)
- En TypeScript usar enumeraciones (enums)

---

## Ejercicio 1: Node.js - Animal Favorito

### Enunciado
Solicitar el nombre de un animal que sea su favorito y mediante NODE, intercepta y recarga otra página HTML que muestra dicho nombre. Requiere dos vistas.

### Arquitectura Implementada

```
Ejercicio1_Node/
├── server.js              # Servidor principal (módulo http nativo)
└── views/
    ├── index.html         # Vista 1: Formulario de entrada
    └── resultado.html    # Vista 2: Muestra el animal ingresado
```

### Desarrollo Paso a Paso

#### Paso 1: Creación de las Vistas HTML

**Vista 1 (index.html):**
- Formulario HTML5 con método POST
- Campo de texto para ingresar el animal favorito
- Validación HTML5 con atributo `required`
- Redirección a `/submit` al enviar

**Vista 2 (resultado.html):**
- Página con placeholder `{{animal}}`
- El servidor reemplaza este placeholder dinámicamente
- Enlace para volver al formulario

#### Paso 2: Implementación del Servidor Node.js

**Módulos nativos utilizados:**

| Módulo | Propósito |
|--------|-----------|
| `http` | Crear servidor y manejar peticiones HTTP |
| `fs` | Leer archivos HTML del sistema de archivos |
| `path` | Construir rutas de archivos de forma segura |
| `querystring` | Parsear datos del formulario POST |

**Lógica del servidor documentada:**

```javascript
// Importamos el módulo http nativo de Node.js para crear el servidor 
// sin usar frameworks externos como Express, cumpliendo la recomendación del docente
const http = require('http');

// Importamos el módulo fs para leer los archivos HTML de las vistas 
// desde el sistema de archivos de manera asíncrona
const fs = require('fs');

// Importamos el módulo path para manejar rutas de archivos de manera 
// segura y multiplataforma (Windows/Linux/Mac)
const path = require('path');

// Importamos querystring para parsear los datos enviados desde el 
// formulario HTML en el cuerpo de la petición POST
const querystring = require('querystring');

// Definimos el puerto donde escuchará nuestro servidor, utilizamos 
// el puerto 3001 para evitar conflictos con otros procesos Node.js
const PORT = 3001;
```

**Manejo de rutas:**

1. **GET `/`** - Muestra la Vista 1:
   - Lee el archivo `views/index.html`
   - Envía el contenido como `text/html; charset=utf-8`
   - Si hay error, devuelve código 500

2. **POST `/submit`** - Procesa el formulario:
   - Captura los datos en fragmentos usando `req.on('data')`
   - Parsea los datos con `querystring.parse()`
   - Extrae el valor del campo `animal`
   - Lee `views/resultado.html`
   - Reemplaza `{{animal}}` con el valor real
   - Envía la página modificada al cliente

3. **Otras rutas** - Devuelve error 404

#### Paso 3: Pruebas Realizadas

- ✅ Servidor inicia correctamente en puerto 3001
- ✅ Vista 1 se muestra correctamente (formulario)
- ✅ Envío de formulario con animal "León"
- ✅ Vista 2 muestra: "Tu animal favorito es: León"
- ✅ Botón "Volver" redirige a la Vista 1

---

## Ejercicio 2: TypeScript - Enumeraciones

### Enunciado
Utilizando TypeScript enumerar: género de películas, país de la película y luego mostrarlos.

### Arquitectura Implementada

```
Ejercicio2_TypeScript/
├── src/
│   ├── enums.ts          # Definición de enumeraciones
│   └── main.ts           # Lógica principal
├── dist/                 # Archivos JavaScript compilados
├── tsconfig.json         # Configuración de TypeScript
└── package.json          # Dependencias (typescript, @types/node)
```

### Desarrollo Paso a Paso

#### Paso 1: Configuración de TypeScript

**tsconfig.json:**
```json
{
  "compilerOptions": {
    "target": "ES2017",           // Versión de JavaScript de destino
    "module": "commonjs",          // Sistema de módulos para Node.js
    "lib": ["ES2017"],            // Bibliotecas incluidas
    "outDir": "./dist",           // Directorio de salida
    "rootDir": "./src",           // Directorio de código fuente
    "strict": true,               // Habilita todas las comprobaciones estrictas
    "esModuleInterop": true,      // Interoperabilidad ES/CommonJS
    "skipLibCheck": true,         // Omite verificación de .d.ts
    "forceConsistentCasingInFileNames": true,
    "sourceMap": true,            // Genera archivos .map para depuración
    "types": ["node"]             // Tipos de Node.js
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

#### Paso 2: Definición de Enumeraciones

**enums.ts:**
```typescript
// Definimos el enum GeneroPelicula utilizando tipos string para que 
// cada valor sea legible directamente al mostrarse en consola
// Los enums en TypeScript nos permiten definir un conjunto de constantes 
// con nombre, ideales para categorías fijas como géneros cinematográficos
export enum GeneroPelicula {
    Accion = "Acción",
    Comedia = "Comedia", 
    Drama = "Drama",
    Terror = "Terror",
    CienciaFiccion = "Ciencia Ficción"
}

// Definimos el enum PaisPelicula para almacenar los países de origen 
// más comunes en la industria cinematográfica
// Usamos strings para que al mostrarlos se vean con tildes y espacios correctamente
export enum PaisPelicula {
    EstadosUnidos = "Estados Unidos",
    Mexico = "México",
    Espana = "España",
    Francia = "Francia",
    Japon = "Japón"
}
```

**Ventajas de usar enums string:**
- Valores legibles para el usuario final
- Autocompletado en el IDE
- Prevención de errores de tipeo
- Fácil mantenimiento

#### Paso 3: Lógica Principal

**main.ts:**
```typescript
// Importamos los enums definidos en el archivo enums.ts para usarlos en este archivo
import { GeneroPelicula, PaisPelicula } from './enums.js';

// Función principal para mostrar los enums de géneros y países de películas
// Esta función se encarga de iterar sobre los valores de ambos enums 
// y presentarlos de forma legible en la consola
function mostrarEnumeraciones(): void {
    console.log('========================================');
    console.log('       ENUMERACIONES DE PELÍCULAS       ');
    console.log('========================================\n');
    
    // Sección 1: Mostrar géneros de películas
    // Object.values() nos permite obtener todos los valores del enum 
    // (no las claves), usamos forEach para iterar sobre cada género
    console.log('📽️  GÉNEROS DE PELÍCULAS:');
    console.log('---------------------------');
    Object.values(GeneroPelicula).forEach((genero, index) => {
        console.log(`${index + 1}. ${genero}`);
    });
    
    // Sección 2: Mostrar países de origen
    // Utilizamos la misma técnica para iterar sobre el enum de países
    console.log('\n🌍 PAÍSES DE ORIGEN DE PELÍCULAS:');
    console.log('---------------------------');
    Object.values(PaisPelicula).forEach((pais, index) => {
        console.log(`${index + 1}. ${pais}`);
    });
    
    // Sección 3: Ejemplo de uso de los enums
    // Demostramos cómo acceder a un valor específico del enum
    console.log('\n🎬 EJEMPLO DE USO:');
    console.log('---------------------------');
    const peliculaEjemplo = {
        titulo: 'El Laberinto del Fauno',
        genero: GeneroPelicula.Drama,
        pais: PaisPelicula.Mexico
    };
    console.log(`Título: ${peliculaEjemplo.titulo}`);
    console.log(`Género: ${peliculaEjemplo.genero}`);
    console.log(`País: ${peliculaEjemplo.pais}`);
}

// Ejecutamos la función principal para mostrar los resultados
mostrarEnumeraciones();
```

#### Paso 4: Compilación y Ejecución

**Comandos ejecutados:**
```bash
# Instalar dependencias
npm install

# Compilar TypeScript a JavaScript
npm run compile
# Equivalente a: tsc

# Ejecutar el código compilado
npm start
# Equivalente a: node dist/main.js
```

**Salida obtenida:**
```
========================================
       ENUMERACIONES DE PELÍCULAS       
========================================

📽️  GÉNEROS DE PELÍCULAS:
---------------------------
1. Acción
2. Comedia
3. Drama
4. Terror
5. Ciencia Ficción

🌍 PAÍSES DE ORIGEN DE PELÍCULAS:
---------------------------
1. Estados Unidos
2. México
3. España
4. Francia
5. Japón

🎬 EJEMPLO DE USO:
---------------------------
Título: El Laberinto del Fauno
Género: Drama
País: México
```

---

## Instrucciones de Instalación y Uso

### Requisitos Previos
- Node.js instalado (v22.x o superior)
- npm (incluido con Node.js)
- TypeScript instalado globalmente (opcional, se instala localmente)

### Ejercicio 1 (Node.js)

```bash
# Navegar a la carpeta del ejercicio
cd "C:\Users\CodigoDev\Desktop\Project\UNETI\Programacion III\Ejercicio1_Node"

# Iniciar el servidor (usa puerto 3001)
node server.js

# Abrir en navegador:
# Vista 1: http://localhost:3001/
# Vista 2: Se muestra tras enviar el formulario
```

### Ejercicio 2 (TypeScript)

```bash
# Navegar a la carpeta del ejercicio
cd "C:\Users\CodigoDev\Desktop\Project\UNETI\Programacion III\Ejercicio2_TypeScript"

# Instalar dependencias (primera vez)
npm install

# Compilar TypeScript
npm run compile

# Ejecutar
npm start

# O compilar y ejecutar en un paso:
npm run build
```

---

## Conclusiones Técnicas

### Ejercicio 1 (Node.js)
1. **Módulos nativos:** El uso exclusivo de módulos nativos (`http`, `fs`, `path`, `querystring`) permitió entender el funcionamiento interno de Node.js sin abstracciones de frameworks como Express.

2. **Manejo de formularios:** La técnica de interceptar peticiones POST y procesar el cuerpo en fragmentos es fundamental para manejar datos de formularios en aplicaciones web.

3. **Inyección simple:** El reemplazo de placeholders (`{{animal}}`) en HTML estático demuestra cómo funcionan los motores de plantillas de forma simplificada.

4. **Rutas HTTP:** La implementación manual del enrutamiento ayuda a comprender conceptos fundamentales de servidores web.

### Ejercicio 2 (TypeScript)
1. **Enumeraciones:** Los enums de TypeScript proporcionan una forma elegante de definir conjuntos de constantes relacionadas, mejorando la legibilidad y mantenibilidad del código.

2. **Tipos string:** El uso de enums string permite valores legibles para humanos, ideal para interfaces de usuario y salida en consola.

3. **Configuración strict:** La configuración estricta de TypeScript ayuda a prevenir errores comunes y mejora la calidad del código.

4. **Iteración con Object.values():** Esta técnica permite recorrer dinámicamente los valores de un enum, útil para mostrar listados o llenar selectores en interfaces.

### Cumplimiento de Requisitos
- ✅ Código documentado con palabras propias del estudiante
- ✅ No se usaron frameworks (solo módulos nativos de Node.js)
- ✅ TypeScript configurado con opciones strict
- ✅ Enumeraciones implementadas correctamente
- ✅ Documento APA 7ma generado
- ✅ README creado con instrucciones claras

---

**Documento generado el:** Mayo 2026  
**Estudiante:** Yonaiker Peralta - V22357130  
**Universidad:** UNETI