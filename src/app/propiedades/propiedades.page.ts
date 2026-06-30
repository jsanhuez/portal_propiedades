import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController, ToastController } from '@ionic/angular';
import { Subscription } from 'rxjs';

import { Propiedad } from '../models/propiedad.model';
import { DatabaseService } from '../services/database.service';
import { ConfirmarModalComponent } from '../components/confirmar-modal/confirmar-modal.component';

/**
 * Pantalla principal: muestra el listado de propiedades publicadas.
 * Permite navegar al formulario de creación y eliminar propiedades
 * (previa confirmación mediante una ventana modal).
 */
@Component({
  selector: 'app-propiedades',
  templateUrl: './propiedades.page.html',
  styleUrls: ['./propiedades.page.scss'],
  standalone: false,
})
export class PropiedadesPage implements OnInit, OnDestroy {
  propiedades: Propiedad[] = [];
  cargando = true;

  private suscripcion?: Subscription;

  constructor(
    private db: DatabaseService,
    private modalCtrl: ModalController,
    private toastCtrl: ToastController,
    private router: Router
  ) {}

  async ngOnInit(): Promise<void> {
    await this.db.init();
    // Nos suscribimos al Observable: la lista se actualiza sola al cambiar los datos.
    this.suscripcion = this.db.getPropiedades().subscribe((lista) => {
      this.propiedades = lista;
      this.cargando = false;
    });
  }

  ngOnDestroy(): void {
    this.suscripcion?.unsubscribe();
  }

  /** Navega a la pantalla de creación de propiedades. */
  irACrear(): void {
    this.router.navigate(['/formulario']);
  }

  /**
   * Abre la ventana modal de confirmación y, si el usuario confirma,
   * elimina la propiedad de la base de datos.
   * Se ejecuta cuando la tarjeta emite el evento (eliminar).
   */
  async confirmarEliminacion(propiedad: Propiedad): Promise<void> {
    const modal = await this.modalCtrl.create({
      component: ConfirmarModalComponent,
      componentProps: { tituloPropiedad: propiedad.titulo },
      cssClass: 'modal-confirmar',
    });
    await modal.present();

    const { role } = await modal.onWillDismiss();
    if (role === 'confirmar' && propiedad.id != null) {
      await this.db.eliminarPropiedad(propiedad.id);
      await this.mostrarToast('Propiedad eliminada correctamente');
    }
  }

  private async mostrarToast(mensaje: string): Promise<void> {
    const toast = await this.toastCtrl.create({
      message: mensaje,
      duration: 1600,
      color: 'medium',
      position: 'bottom',
    });
    await toast.present();
  }
}
