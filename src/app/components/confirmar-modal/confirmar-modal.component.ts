import { Component, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';

/**
 * Ventana modal para confirmar la eliminación de una propiedad.
 *
 * Recibe por @Input el título de la propiedad a eliminar y devuelve, al
 * cerrarse, un "role" indicando si el usuario confirmó o canceló la acción.
 */
@Component({
  selector: 'app-confirmar-modal',
  templateUrl: './confirmar-modal.component.html',
  styleUrls: ['./confirmar-modal.component.scss'],
  standalone: false,
})
export class ConfirmarModalComponent {
  /** Título de la propiedad que se mostrará en el mensaje de confirmación. */
  @Input() tituloPropiedad = '';

  constructor(private modalCtrl: ModalController) {}

  /** Cierra el modal indicando que se canceló la eliminación. */
  cancelar(): void {
    this.modalCtrl.dismiss(null, 'cancelar');
  }

  /** Cierra el modal indicando que se confirmó la eliminación. */
  confirmar(): void {
    this.modalCtrl.dismiss(null, 'confirmar');
  }
}
