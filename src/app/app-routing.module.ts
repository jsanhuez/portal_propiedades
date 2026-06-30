import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'propiedades',
    loadChildren: () =>
      import('./propiedades/propiedades.module').then(
        (m) => m.PropiedadesPageModule
      ),
  },
  {
    path: 'formulario',
    loadChildren: () =>
      import('./formulario/formulario.module').then(
        (m) => m.FormularioPageModule
      ),
  },
  {
    path: '',
    redirectTo: 'propiedades',
    pathMatch: 'full',
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
