import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Corrigido: Removido o ".component" do final dos caminhos
import { LivroListaComponent } from './livro-lista/livro-lista';
import { LivroDadosComponent } from './livro-dados/livro-dados';

export const routes: Routes = [
  {
    path: 'lista',
    component: LivroListaComponent
  },
  {
    path: 'dados',
    component: LivroDadosComponent
  },
  {
    path: '',
    redirectTo: '/lista',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }