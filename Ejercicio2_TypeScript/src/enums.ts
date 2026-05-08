// Definimos el enum GeneroPelicula utilizando tipos string para que cada valor sea legible directamente
// Los enums en TypeScript nos permiten definir un conjunto de constantes con nombre, ideales para categorías fijas como géneros
export enum GeneroPelicula {
    Accion = "Acción",
    Comedia = "Comedia", 
    Drama = "Drama",
    Terror = "Terror",
    CienciaFiccion = "Ciencia Ficción"
}

// Definimos el enum PaisPelicula para almacenar los países de origen más comunes en la industria cinematográfica
// Usamos strings para que al mostrarlos se vean con tildes y espacios correctamente
export enum PaisPelicula {
    EstadosUnidos = "Estados Unidos",
    Mexico = "México",
    Espana = "España",
    Francia = "Francia",
    Japon = "Japón"
}