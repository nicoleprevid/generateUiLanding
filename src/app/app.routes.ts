import { Routes } from '@angular/router';
import { HomePageComponent } from './home-page.component';
import { DocsPageComponent } from './docs-page.component';

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
    data: {
      seo: {
        title: 'Generate UI | Turn your API into a simple app',
        description:
          'Generate UI turns your OpenAPI spec into polished CRUD screens, clear forms, clean listings, and a menu people can use without feeling lost in technical docs.',
        robots: 'index, follow'
      }
    }
  },
  {
    path: 'docs',
    component: DocsPageComponent,
    data: {
      seo: {
        title: 'Docs Generate UI | Generate Angular CRUD screens from OpenAPI',
        description:
          'Learn how to use the open source Generate UI CLI to generate Angular CRUD screens, routes, services, and a usable interface for your API.',
        robots: 'index, follow'
      }
    }
  }
];
