import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Propiedad } from '../../models/propiedad.model';

/**
 * Tarjeta que muestra una propiedad en el listado.
 *
 * - Recibe la propiedad a mostrar mediante @Input.
 * - Avisa al componente padre cuando se pulsa "eliminar" mediante @Output.
 */
@Component({
  selector: 'app-propiedad-card',
  templateUrl: './propiedad-card.component.html',
  styleUrls: ['./propiedad-card.component.scss'],
  standalone: false,
})
export class PropiedadCardComponent {
  /** Propiedad que se va a renderizar (datos de entrada). */
  @Input() propiedad!: Propiedad;

  /** Evento que emite la propiedad cuando el usuario quiere eliminarla. */
  @Output() eliminar = new EventEmitter<Propiedad>();

  /** Maneja el click del botón borrar y propaga el evento al padre. */
  onEliminar(): void {
    this.eliminar.emit(this.propiedad);
  }
}
