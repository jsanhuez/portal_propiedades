import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { Capacitor } from '@capacitor/core';
import { CapacitorSQLite, SQLiteConnection } from '@capacitor-community/sqlite';
import { defineCustomElements as defineJeepSqlite } from 'jeep-sqlite/loader';
import { defineCustomElements as definePwaElements } from '@ionic/pwa-elements/loader';

import { AppModule } from './app/app.module';

// Registra los web components:
//  - pwa-elements: provee la interfaz de cámara cuando se ejecuta en el navegador.
//  - jeep-sqlite: motor SQLite (WebAssembly) para poder usar SQLite en web.
definePwaElements(window);
defineJeepSqlite(window);

const inicializarApp = async (): Promise<void> => {
  // En web hay que crear el elemento <jeep-sqlite> e inicializar el almacén
  // (IndexedDB) antes de arrancar Angular y abrir la base de datos.
  if (Capacitor.getPlatform() === 'web') {
    const jeepEl = document.createElement('jeep-sqlite');
    document.body.appendChild(jeepEl);
    await customElements.whenDefined('jeep-sqlite');
    const sqlite = new SQLiteConnection(CapacitorSQLite);
    await sqlite.initWebStore();
  }

  await platformBrowserDynamic().bootstrapModule(AppModule);
};

inicializarApp().catch((err) => console.error('Error al iniciar la app:', err));
