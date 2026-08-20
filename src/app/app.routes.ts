import type { Routes } from '@angular/router';
import { ApplicationList } from './features/applications/application-list/application-list';
import { ApplicationForm } from './features/applications/application-form/application-form';
import { ApplicationDetail } from './features/applications/application-detail/application-detail';

export const routes: Routes = [
  {
    path: 'applications/new',
    component: ApplicationForm,
    title: 'Nuova candidatura',
  },
  {
    path: 'applications/:id/edit',
    component: ApplicationForm,
  },
  {
    path: 'applications/:id',
    component: ApplicationDetail,
    title: 'Dettaglio candidatura',
  },
  {
    path: 'applications',
    component: ApplicationList,
    title: 'Le mie candidature',
  },
  {
    path: '',
    redirectTo: 'applications',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'applications',
  },
];
