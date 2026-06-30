import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';

import { Propiedad } from '../models/propiedad.model';
import { DatabaseService } from '../services/database.service';
import { FotoService } from '../services/foto.service';

/**
 * Pantalla para crear (publicar) una nueva propiedad.
 * Usa un formulario reactivo con validaciones y permite capturar una
 * fotografía con la cámara del dispositivo.
 */
@Component({
  selector: 'app-formulario',
  templateUrl: './formulario.page.html',
  styleUrls: ['./formulario.page.scss'],
  standalone: false,
})
export class FormularioPage {
  formulario: FormGroup;
  /** Fotografía capturada en formato dataURL (base64). */
  foto = '';
  /** Indica si ya se intentó enviar el formulario (para mostrar errores). */
  enviado = false;

  constructor(
    private fb: FormBuilder,
    private db: DatabaseService,
    private fotoService: FotoService,
    private toastCtrl: ToastController,
    private router: Router
  ) {
    // Definición del formulario y sus reglas de validación.
    this.formulario = this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(5)]],
      precio: [null, [Validators.required, Validators.min(1)]],
      descripcion: [
        '',
        [Validators.required, Validators.minLength(20), Validators.maxLength(2000)],
      ],
      foto: ['', [Validators.required]],
    });
  }

  // Getters para acceder a los controles de forma cómoda desde la plantilla.
  get titulo() {
    return this.formulario.get('titulo');
  }
  get precio() {
    return this.formulario.get('precio');
  }
  get descripcion() {
    return this.formulario.get('descripcion');
  }
  get fotoControl() {
    return this.formulario.get('foto');
  }

  /** Captura una fotografía usando el plugin de la cámara. */
  async tomarFoto(): Promise<void> {
    const dataUrl = await this.fotoService.tomarFoto();
    if (dataUrl) {
      this.foto = dataUrl;
      this.formulario.patchValue({ foto: dataUrl });
      this.fotoControl?.markAsTouched();
    }
  }

  /** Valida el formulario y, si es correcto, guarda la propiedad. */
  async guardar(): Promise<void> {
    this.enviado = true;

    if (this.formulario.invalid) {
      // Marca todos los campos como tocados para que se muestren los errores.
      this.formulario.markAllAsTouched();
      await this.mostrarToast('Revise los campos marcados en rojo', 'danger');
      return;
    }

    await this.db.init();

    const valores = this.formulario.value;
    const nueva: Propiedad = {
      titulo: (valores.titulo as string).trim(),
      precio: Number(valores.precio),
      descripcion: (valores.descripcion as string).trim(),
      foto: this.foto,
      fecha: new Date().toISOString(),
    };

    await this.db.agregarPropiedad(nueva);
    await this.mostrarToast('Propiedad publicada correctamente', 'success');

    // Limpia el formulario y vuelve al listado.
    this.formulario.reset();
    this.foto = '';
    this.enviado = false;
    this.router.navigate(['/propiedades']);
  }

  private async mostrarToast(mensaje: string, color: string): Promise<void> {
    const toast = await this.toastCtrl.create({
      message: mensaje,
      duration: 1800,
      color,
      position: 'bottom',
    });
    await toast.present();
  }
}
