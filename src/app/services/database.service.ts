import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Capacitor } from '@capacitor/core';
import {
  CapacitorSQLite,
  SQLiteConnection,
  SQLiteDBConnection,
} from '@capacitor-community/sqlite';

import { Propiedad } from '../models/propiedad.model';

/**
 * Servicio encargado de toda la persistencia con SQLite.
 *
 * - En web usa el motor SQLite compilado a WebAssembly mediante `jeep-sqlite`,
 *   guardando los datos en IndexedDB (`saveToStore`).
 * - Expone la lista de propiedades como un Observable para que las pantallas
 *   se actualicen automáticamente cuando cambian los datos.
 */
@Injectable({
  providedIn: 'root',
})
export class DatabaseService {
  private sqlite = new SQLiteConnection(CapacitorSQLite);
  private db!: SQLiteDBConnection;
  private readonly NOMBRE_BD = 'corredores_san_borja';
  private readonly plataforma = Capacitor.getPlatform();

  /** Fuente reactiva con el listado actual de propiedades. */
  private propiedades$ = new BehaviorSubject<Propiedad[]>([]);

  /** Evita inicializar la base de datos más de una vez. */
  private inicializacion?: Promise<void>;

  private readonly ESQUEMA = `
    CREATE TABLE IF NOT EXISTS propiedades (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      precio INTEGER NOT NULL,
      descripcion TEXT NOT NULL,
      foto TEXT,
      fecha TEXT NOT NULL
    );
  `;

  /** Inicializa la conexión y crea la tabla si no existe (idempotente). */
  init(): Promise<void> {
    if (!this.inicializacion) {
      this.inicializacion = this.crearConexion();
    }
    return this.inicializacion;
  }

  private async crearConexion(): Promise<void> {
    const consistente =
      (await this.sqlite.checkConnectionsConsistency()).result ?? false;
    const yaConectada =
      (await this.sqlite.isConnection(this.NOMBRE_BD, false)).result ?? false;

    if (consistente && yaConectada) {
      this.db = await this.sqlite.retrieveConnection(this.NOMBRE_BD, false);
    } else {
      this.db = await this.sqlite.createConnection(
        this.NOMBRE_BD,
        false,
        'no-encryption',
        1,
        false
      );
    }

    await this.db.open();
    await this.db.execute(this.ESQUEMA);
    await this.refrescar();
  }

  /** Devuelve el listado de propiedades como Observable. */
  getPropiedades(): Observable<Propiedad[]> {
    return this.propiedades$.asObservable();
  }

  /** Inserta una nueva propiedad y persiste los cambios. */
  async agregarPropiedad(propiedad: Propiedad): Promise<void> {
    const sql = `INSERT INTO propiedades (titulo, precio, descripcion, foto, fecha)
                 VALUES (?, ?, ?, ?, ?);`;
    await this.db.run(sql, [
      propiedad.titulo,
      propiedad.precio,
      propiedad.descripcion,
      propiedad.foto,
      propiedad.fecha,
    ]);
    await this.persistir();
    await this.refrescar();
  }

  /** Elimina una propiedad por su id y persiste los cambios. */
  async eliminarPropiedad(id: number): Promise<void> {
    await this.db.run('DELETE FROM propiedades WHERE id = ?;', [id]);
    await this.persistir();
    await this.refrescar();
  }

  /** Vuelve a leer la tabla y emite el nuevo listado a los suscriptores. */
  private async refrescar(): Promise<void> {
    const resultado = await this.db.query(
      'SELECT * FROM propiedades ORDER BY id DESC;'
    );
    this.propiedades$.next((resultado.values as Propiedad[]) ?? []);
  }

  /** En web hay que volcar la base a IndexedDB para no perder los datos. */
  private async persistir(): Promise<void> {
    if (this.plataforma === 'web') {
      await this.sqlite.saveToStore(this.NOMBRE_BD);
    }
  }
}
