import { Injectable } from '@angular/core';
import {
  Camera,
  CameraResultType,
  CameraSource,
} from '@capacitor/camera';

/**
 * Servicio que encapsula el uso del plugin de Cámara de Capacitor.
 * Devuelve la fotografía como dataURL (base64) para guardarla directamente
 * en la base de datos y mostrarla con <ion-img>.
 */
@Injectable({
  providedIn: 'root',
})
export class FotoService {
  /**
   * Abre la cámara (o permite elegir desde la galería en web) y devuelve la
   * imagen capturada en formato dataURL. Devuelve cadena vacía si se cancela.
   */
  async tomarFoto(): Promise<string> {
    try {
      const foto = await Camera.getPhoto({
        quality: 70,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Prompt,
        promptLabelHeader: 'Fotografía',
        promptLabelPhoto: 'Elegir de galería',
        promptLabelPicture: 'Tomar foto',
      });
      return foto.dataUrl ?? '';
    } catch {
      // El usuario canceló la captura.
      return '';
    }
  }
}
