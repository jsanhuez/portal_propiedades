import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { FormularioPage } from './formulario.page';
import { FormularioPageRoutingModule } from './formulario-routing.module';
import { ComponentesModule } from '../components/componentes.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    FormularioPageRoutingModule,
    ComponentesModule,
  ],
  declarations: [FormularioPage],
})
export class FormularioPageModule {}
