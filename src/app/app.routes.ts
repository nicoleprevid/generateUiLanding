import { Routes } from '@angular/router';
import { HomePageComponent } from './home-page.component';
import { DocsPageComponent } from './docs-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'docs', component: DocsPageComponent }
];
