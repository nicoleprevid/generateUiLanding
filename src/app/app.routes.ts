import { Routes } from '@angular/router';
import { HomePageComponent } from './home-page.component';
import { DocsPageComponent } from './docs-page.component';
import { DevPlanSuccessPageComponent } from './dev-plan-success-page.component';
import { DevPlanCancelPageComponent } from './dev-plan-cancel-page.component';
import { DevPlanPageComponent } from './dev-plan-page.component';

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
    data: {
      seo: {
        title: 'Generate UI | Gere interfaces Angular a partir do seu OpenAPI',
        description:
          'Generate UI transforma especificacoes OpenAPI em telas Angular, servicos Angular gerados, rotas e fluxos CRUD prontos para evoluir.',
        robots: 'index, follow'
      }
    }
  },
  {
    path: 'docs',
    component: DocsPageComponent,
    data: {
      seo: {
        title: 'Docs Generate UI | CLI para gerar telas Angular via OpenAPI',
        description:
          'Aprenda a usar o Generate UI CLI para gerar CRUDs, rotas, DTOs e servicos Angular gerados a partir do seu arquivo OpenAPI.',
        robots: 'index, follow'
      }
    }
  },
  {
    path: 'plan/dev',
    component: DevPlanPageComponent,
    data: {
      seo: {
        title: 'Generate UI Dev Plan | Recursos avancados para iteracao segura',
        description:
          'Conheca o plano Dev com geracao ilimitada, safe regeneration, protecao de overrides e admin screens inteligentes.',
        robots: 'noindex, nofollow'
      }
    }
  },
  {
    path: 'checkout/success/dev',
    component: DevPlanSuccessPageComponent,
    data: {
      seo: {
        title: 'Generate UI | Pagamento confirmado',
        description: 'Pagamento confirmado para o plano Dev do Generate UI.',
        robots: 'noindex, nofollow'
      }
    }
  },
  {
    path: 'checkout/cancel/dev',
    component: DevPlanCancelPageComponent,
    data: {
      seo: {
        title: 'Generate UI | Checkout cancelado',
        description: 'Checkout cancelado para o plano Dev do Generate UI.',
        robots: 'noindex, nofollow'
      }
    }
  }
];
