# DOCUMENTACIÓN TÉCNICA - Evaluación 1 Programación III

**Autor:** Yonaiker Peralta (V-22357130)  
**Universidad:** UNETI  
**Fecha:** Mayo 2026  

---

## ÍNDICE

1. [Introducción](#1-introducción)
2. [Ejercicio 1: Node.js - Animal Favorito](#2-ejercicio-1-nodejs---animal-favorito)
3. [Ejercicio 2: TypeScript - Enumeraciones](#3-ejercicio-2-typescript---enumeraciones)
4. [Instrucciones de Instalación](#4-instrucciones-de-instalación)
5. [Guía de Uso](#5-guía-de-uso)
6. [Notas Técnicas](#6-notas-técnicas)

---

## 1. INTRODUCCIÓN

Esta documentación técnica describe detalladamente la implementación de los dos ejercicios correspondientes a la primera evaluación de la asignatura Programación III de la Universidad Nacional Experimental de las Telecomunicaciones e Informática (UNETI).

### Objetivos de Aprendizaje

- Comprender el funcionamiento del módulo `http` nativo de Node.js
- Implementar un servidor web básico sin frameworks externos
- Aplicar conceptos de TypeScript: enumeraciones (enums)
- Documentar código fuente con palabras propias
- Generar documentación académica en formato APA 7ma edición

---

## 2. EJERCICIO 1: NODE.JS - ANIMAL FAVORITO

### 2.1 Enunciado

> Solicitar el nombre de un animal que sea su favorito y mediante NODE, intercepta y recarga otra página HTML que muestra dicho nombre, requiere dos vistas.

### 2.2 Arquitectura de la Solución

```
Cliente (Navegador)
    |
    |-- GET / --> Servidor --> Lee views/index.html --> Envía Vista 1
    |
    |-- POST /submit (animal=León) --> Servidor intercepta datos
                                        |
                                        |--> Lee views/resultado.html
                                        |--> Reemplaza {{animal}} por "León"
                                        |--> Envía Vista 2 modificada
```

### 2.3 Archivos del Ejercicio 1

#### 2.3.1 `server.js` - Servidor Principal

**Módulos utilizados:**

| Módulo | Propósito | Justificación |
|--------|-----------|---------------|
| `http` | Crear servidor HTTP | Módulo nativo requerido por enunciado |
| `fs` | Leer archivos del sistema | Para cargar las vistas HTML |
| `path` | Manejar rutas de archivos | Evitar problemas de rutas relativas |
| `querystring` | Parsear datos POST | Extraer datos del formulario |

**Lógica del servidor documentada:**

```javascript
// Importamos el módulo http nativo de Node.js
// No usamos Express u otros frameworks para cumplir con la recomendación del docente
const http = require('http');

// fs permite leer archivos del sistema de archivos de forma asíncrona
const fs = require('fs');

// path nos ayuda a construir rutas absolutas de forma segura
const path = require('path');

// querystring convierte strings de consulta en objetos JavaScript
const querystring = require('querystring');

// Configuramos el puerto 3001 para evitar conflictos con otros procesos Node
const PORT = 3001;
```

**Manejo de rutas:**

1. **GET `/`** - Muestra la Vista 1:
   - Lee el archivo `views/index.html`
   - Envía el HTML al cliente
   - Muestra el formulario de animal favorito

2. **POST `/submit`** - Intercepta y muestra la Vista 2:
   - Recibe los datos del formulario en fragmentos (chunks)
   - Parsea el cuerpo de la petición con `querystring.parse()`
   - Extrae el valor del campo `animal`
   - Lee `views/resultado.html`
   - Reemplaza el placeholder `{{animal}}` con el valor real
   - Envía la página modificada al cliente

#### 2.3.2 `views/index.html` - Vista 1

Formulario HTML con:
- Campo de texto para ingresar el animal favorito
- Atributo `required` para validación básica
- Método POST que envía datos a `/submit`
- Diseño centrado y responsive básico con CSS inline

#### 2.3.3 `views/resultado.html` - Vista 2

Página de resultado que:
- Contiene un placeholder `{{animal}}` que será reemplazado
- Muestra el animal ingresado por el usuario
- Incluye enlace para volver al formulario

### 2.4 Ejecución del Ejercicio 1

```bash
# Navegar a la carpeta del ejercicio
cd "C:\Users\CodigoDev\Desktop\Project\UNETI\Programacion III\Ejercicio1_Node"

# Iniciar el servidor
node server.js

# Salida esperada:
# Servidor Node.js ejecutándose en http://localhost:3001
# Presiona Ctrl+C para detener el servidor
```

**Pruebas:**
1. Abrir `http://localhost:3001/` en el navegador
2. Ingresar un animal (ej: "León")
3. Presionar "Enviar"
4. Ver resultado en nueva página

---

## 3. EJERCICIO 2: TYPESCRIPT - ENUMERACIONES

### 3.1 Enunciado

> Utilizando TypeScript enumerar: género de películas, país de la película y luego mostrarlos.

### 3.2 Archivos del Ejercicio 2

#### 3.2.1 `tsconfig.json` - Configuración de TypeScript

```json
{
  "compilerOptions": {
    "target": "ES2017",        // Versión de JavaScript destino
    "module": "commonjs",       // Sistema de módulos
    "lib": ["ES2017"],         // Bibliotecas incluidas
    "outDir": "./dist",        // Directorio de salida
    "rootDir": "./src",        // Directorio de código fuente
    "strict": true,            // Modo estricto habilitado
    "esModuleInterop": true,   // Interoperabilidad ES/CommonJS
    "skipLibCheck": true,      // Omitir verificación de tipos
    "types": ["node"]          // Tipos de Node.js
  }
}
```

#### 3.2.2 `src/enums.ts` - Definición de Enumeraciones

**Enum GeneroPelicula:**
```typescript
// Enum para géneros cinematográficos
// Usamos strings para que los valores sean legibles directamente
export enum GeneroPelicula {
    Accion = "Acción",
    Comedia = "Comedia",
    Drama = "Drama",
    Terror = "Terror",
    CienciaFiccion = "Ciencia Ficción"
}
```

**Enum PaisPelicula:**
```typescript
// Enum para países de origen
// Los strings permiten mostrar acentos y espacios correctamente
export enum PaisPelicula {
    EstadosUnidos = "Estados Unidos",
    Mexico = "México",
    Espana = "España",
    Francia = "Francia",
    Japon = "Japón"
}
```

#### 3.2.3 `src/main.ts` - Lógica Principal

```typescript
// Importamos los enums definidos
import { GeneroPelicula, PaisPelicula } from './enums.js';

// Función para mostrar las enumeraciones en consola
function mostrarEnumeraciones(): void {
    console.log('========================================');
    console.log('       ENUMERACIONES DE PELÍCULAS       ');
    console.log('========================================\n');
    
    // Iteramos sobre los valores del enum GeneroPelicula
    // Object.values() obtiene todos los valores (no las claves)
    console.log('📽️  GÉNEROS DE PELÍCULAS:');
    Object.values(GeneroPelicula).forEach((genero, index) => {
        console.log(`${index + 1}. ${genero}`);
    });
    
    // Iteramos sobre los valores del enum PaisPelicula
    console.log('\n🌍 PAÍSES DE ORIGEN DE PELÍCULAS:');
    Object.values(PaisPelicula).forEach((pais, index) => {
        console.log(`${index + 1}. ${pais}`);
    });
    
    // Ejemplo de uso de los enums
    const peliculaEjemplo = {
        titulo: 'El Laberinto del Fauno',
        genero: GeneroPelicula.Drama,
        pais: PaisPelicula.Mexico
    };
    
    console.log('\n🎬 EJEMPLO DE USO:');
    console.log(`Título: ${peliculaEjemplo.titulo}`);
    console.log(`Género: ${peliculaEjemplo.genero}`);
    console.log(`País: ${peliculaEjemplo.pais}`);
}

// Ejecutamos la función principal
mostrarEnumeraciones();
```

### 3.3 Compilación y Ejecución

```bash
# Navegar a la carpeta del ejercicio
cd "C:\Users\CodigoDev\Desktop\Project\UNETI\Programacion III\Ejercicio2_TypeScript"

# Instalar dependencias (primera vez)
npm install

# Compilar TypeScript a JavaScript
npm run compile
# O usar: npx tsc

# Ejecutar el código compilado
npm start
# O usar: node dist/main.js
```

**Salida esperada:**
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

## 4. INSTRUCCIONES DE INSTALACIÓN

### Requisitos Previos

1. **Node.js** (v14 o superior) - [Descargar](https://nodejs.org/)
2. **npm** (incluido con Node.js)
3. **Python** (para generar documento APA) - [Descargar](https://python.org/)
4. **pip** (para instalar python-docx)

### Pasos de Instalación

#### Ejercicio 1 (Node.js)
```bash
# No requiere instalación adicional
# Node.js viene con los módulos nativos necesarios
```

#### Ejercicio 2 (TypeScript)
```bash
cd "C:\Users\CodigoDev\Desktop\Project\UNETI\Programacion III\Ejercicio2_TypeScript"
npm install
```

#### Documentación APA
```bash
pip install python-docx
python generar_documento_apa.py
```

---

## 5. GUÍA DE USO

### Flujo de Trabajo Recomendado

1. **Ejecutar Ejercicio 1:**
   - Iniciar servidor Node.js
   - Probar en navegador
   - Tomar captura de Vista 1 (formulario)
   - Ingresar animal y enviar
   - Tomar captura de Vista 2 (resultado)

2. **Ejecutar Ejercicio 2:**
   - Compilar TypeScript
   - Ejecutar código
   - Tomar captura de la consola

3. **Generar Documentación:**
   - Ejecutar script Python
   - Abrir documento Word generado
   - Insertar capturas de pantalla
   - Revisar formato APA 7ma

4. **Entrega:**
   - Subir documento .docx al canal de Telegram
   - Incluir capturas de pantalla
   - Verificar que el código esté documentado

---

## 6. NOTAS TÉCNICAS

### Decisiones de Diseño

1. **Uso de módulos nativos:** Se prefirió el módulo `http` nativo sobre Express para cumplir con el enunciado y demostrar comprensión de los mecanismos internos de Node.js.

2. **Enums string en TypeScript:** Se utilizaron enums de tipo string en lugar de numéricos para que los valores sean legibles directamente al mostrarlos, facilitando la depuración y presentación.

3. **Reemplazo de placeholders:** Para el Ejercicio 1, se implementó una técnica simple de reemplazo de texto (`string.replace()`) en lugar de un motor de plantillas completo, manteniendo la simplicidad y cumpliendo con el requisito de no usar frameworks.

4. **Configuración ES2017:** Se eligió ES2017 como target para soportar `Object.values()` y otras características modernas de JavaScript que facilitan el trabajo con enums.

### Posibles Mejoras Futuras

- Agregar validación de entrada en el servidor Node.js
- Implementar manejo de errores más robusto
- Agregar más elementos a las enumeraciones de TypeScript
- Crear pruebas unitarias para ambos ejercicios
- Agregar estilos CSS más elaborados a las vistas HTML

---

## APÉNDICE A: CÓDIGO FUENTE COMPLETO

Los archivos completos se encuentran en las siguientes rutas:

- `Ejercicio1_Node/server.js`
- `Ejercicio1_Node/views/index.html`
- `Ejercicio1_Node/views/resultado.html`
- `Ejercicio2_TypeScript/src/enums.ts`
- `Ejercicio2_TypeScript/src/main.ts`
- `generar_documento_apa.py`

---

**Fin de la documentación técnica**
