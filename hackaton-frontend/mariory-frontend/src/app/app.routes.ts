import { Routes } from '@angular/router';
import { MatriculaListaComponent } from './shared/components/matricula-lista/matricula-lista.component';
import { MatriculaFormComponent } from './shared/components/matricula-form/matricula-form.component';

export const routes: Routes = [
  { path: '', component: MatriculaListaComponent },
  { path: 'crear', component: MatriculaFormComponent },
  { path: 'editar/:id', component: MatriculaFormComponent }
];