import { Routes } from '@angular/router'; 

export const routes: Routes = [ //Cria e exporta a lista de rotas
  {
    path: 'home', //Rota para home
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'prof-alternativa', //Rota para Profissão Alternativa
    loadComponent: () => import('./paginas-prof/prof-alternativa/prof-alternativa.page').then( m => m.ProfAlternativaPage)
  },
  {
    path: 'prof-comum', //Rota para Profissão Comum
    loadComponent: () => import('./paginas-prof/prof-comum/prof-comum.page').then( m => m.ProfComumPage)
  },
  {
    path: 'prof-esp', //Rota para Profissão Especializada
    loadComponent: () => import('./paginas-prof/prof-esp/prof-esp.page').then( m => m.ProfEspPage)
  },
  {
    path: 'prof-detalhe-a/:id', //Rota para detalhes de porfissões alternativas
    loadComponent: () => import('./paginas-prof/prof-alternativa/prof-detalhe-a/prof-detalhe-a.page').then( m => m.ProfDetalheAPage)
  },
  {
    path: 'prof-detalhe-c/:id',  //Rota para detalhes de porfissões comuns
    loadComponent: () => import('./paginas-prof/prof-comum/prof-detalhe-c/prof-detalhe-c.page').then( m => m.ProfDetalheCPage)
  },
  {
    path: 'prof-detalhe-e/:id', //Rota para detalhes de porfissões especializadas
    loadComponent: () => import('./paginas-prof/prof-esp/prof-detalhe-e/prof-detalhe-e.page').then( m => m.ProfDetalheEPage)
  },
];
