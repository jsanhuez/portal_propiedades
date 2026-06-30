import { Pipe, PipeTransform } from '@angular/core';

/**
 * Pipe personalizado para formatear el precio como moneda chilena.
 * Ejemplo: 500000  ->  "CLP500,000"
 *
 * Cumple el requisito de "aplicar un Pipe de Angular para formatear el precio".
 * Se usa en la plantilla así:  {{ propiedad.precio | precio }}
 */
@Pipe({
  name: 'precio',
  standalone: false,
})
export class PrecioPipe implements PipeTransform {
  transform(valor: number | null | undefined): string {
    if (valor === null || valor === undefined || isNaN(Number(valor))) {
      return 'CLP0';
    }
    // Separador de miles con coma, sin decimales (formato de las figuras: CLP500,000)
    const formateado = new Intl.NumberFormat('en-US', {
      maximumFractionDigits: 0,
    }).format(Number(valor));
    return `CLP${formateado}`;
  }
}
