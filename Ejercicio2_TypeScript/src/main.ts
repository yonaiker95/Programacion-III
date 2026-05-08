// Importamos los enums definidos en el archivo enums.ts para usarlos en este archivo principal
import { GeneroPelicula, PaisPelicula } from './enums.js';

// Función principal para mostrar los enums de géneros y países de películas
// Esta función se encarga de iterar sobre los valores de ambos enums y presentarlos de forma legible
function mostrarEnumeraciones(): void {
    // Mostramos un encabezado para la sección de géneros de películas
    console.log('========================================');
    console.log('       ENUMERACIONES DE PELÍCULAS       ');
    console.log('========================================\n');
    
    // Sección 1: Mostrar géneros de películas
    // Object.values() nos permite obtener todos los valores del enum (no las claves)
    // Usamos forEach para iterar sobre cada género y mostrarlo en consola
    console.log('📽️  GÉNEROS DE PELÍCULAS:');
    console.log('---------------------------');
    
    Object.values(GeneroPelicula).forEach((genero, index) => {
        console.log(`${index + 1}. ${genero}`);
    });
    
    // Sección 2: Mostrar países de origen de películas  
    // Utilizamos la misma técnica para iterar sobre el enum de países
    console.log('\n🌍 PAÍSES DE ORIGEN DE PELÍCULAS:');
    console.log('---------------------------');
    
    Object.values(PaisPelicula).forEach((pais, index) => {
        console.log(`${index + 1}. ${pais}`);
    });
    
    // Sección 3: Ejemplo de uso de los enums
    // Demostramos cómo acceder a un valor específico del enum y usarlo en una variable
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
    
    console.log('\n========================================');
    console.log('Enumeraciones mostradas correctamente');
    console.log('========================================');
}

// Ejecutamos la función principal para mostrar los resultados en consola
// Esta es la entrada principal del programa TypeScript
mostrarEnumeraciones();