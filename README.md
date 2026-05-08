# Evaluacion 1 - Programacion III (UNETI)

**Autor:** Yonaiker Peralta - V22357130

---

## Ejercicio 1: Node.js - Animal Favorito

Servidor HTTP con modulo nativo http. Tiene un formulario donde ingresas tu animal favorito y al enviarlo muestra el resultado en otra pagina.

### Requisitos

- Node.js (v14 o superior)

### Como ejecutar

```bash
cd Ejercicio1_Node
node server.js
```

El servidor corre en `http://localhost:3002`.

### Rutas

- `GET /` - Muestra el formulario para ingresar el animal
- `POST /submit` - Envia el formulario y muestra el resultado

### Archivos

- `server.js` - Servidor principal
- `views/index.html` - Formulario de entrada
- `views/resultado.html` - Pagina de resultado

---

## Ejercicio 2: TypeScript - Enumeraciones

Define enumeraciones de generos de peliculas y paises de origen usando TypeScript y las muestra en consola.

### Requisitos

- Node.js (v14 o superior)
- npm

### Como ejecutar

```bash
cd Ejercicio2_TypeScript
npm install
npx tsc
node dist/main.js
```

O en un solo paso:

```bash
cd Ejercicio2_TypeScript
npm run build
```

### Archivos

- `src/enums.ts` - Definicion de las enumeraciones
- `src/main.ts` - Logica principal que las muestra
- `tsconfig.json` - Configuracion de TypeScript

---

## Estructura del proyecto

```
Programacion III/
├── Ejercicio1_Node/
│   ├── server.js
│   └── views/
│       ├── index.html
│       └── resultado.html
├── Ejercicio2_TypeScript/
│   ├── src/
│   │   ├── enums.ts
│   │   └── main.ts
│   ├── dist/
│   ├── tsconfig.json
│   └── package.json
└── README.md
```
