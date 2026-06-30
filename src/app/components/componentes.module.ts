import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

import { PropiedadCardComponent } from './propiedad-card/propiedad-card.component';
import { ConfirmarModalComponent } from './confirmar-modal/confirmar-modal.component';
import { PrecioPipe } from '../pipes/precio.pipe';

/**
 * Módulo compartido que agrupa los componentes reutilizables y el pipe
 * personalizado, para poder usarlos desde cualquier página de la aplicación.
 */
@NgModule({
  declarations: [PropiedadCardComponent, ConfirmarModalComponent, PrecioPipe],
  imports: [CommonModule, IonicModule],
  exports: [PropiedadCardComponent, ConfirmarModalComponent, PrecioPipe],
})
export class ComponentesModule {}
