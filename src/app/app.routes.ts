import { Routes } from '@angular/router';
import { HomePageComponent } from './home-page.component';
import { DocsPageComponent } from './docs-page.component';
import { DevPlanSuccessPageComponent } from './dev-plan-success-page.component';
import { DevPlanCancelPageComponent } from './dev-plan-cancel-page.component';
import { DevPlanPageComponent } from './dev-plan-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'docs', component: DocsPageComponent },
  { path: 'plan/dev', component: DevPlanPageComponent },
  { path: 'checkout/success/dev', component: DevPlanSuccessPageComponent },
  { path: 'checkout/cancel/dev', component: DevPlanCancelPageComponent }
];
