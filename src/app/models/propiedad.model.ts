/**
 * Modelo de una propiedad publicada por la corredora.
 * Representa una fila de la tabla `propiedades` en SQLite.
 */
export interface Propiedad {
  /** Identificador autoincremental (lo asigna SQLite). */
  id?: number;
  /** Título de la publicación (mínimo 5 caracteres). */
  titulo: string;
  /** Precio en pesos chilenos (CLP). */
  precio: number;
  /** Descripción de la propiedad (mínimo 20 caracteres). */
  descripcion: string;
  /** Fotografía en formato dataURL (base64) capturada con la cámara. */
  foto: string;
  /** Fecha de publicación en formato ISO (yyyy-MM-ddTHH:mm:ss). */
  fecha: string;
}
