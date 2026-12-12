import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'productos',
    pathMatch: 'full'
  },
  {
    path: 'productos',
    loadComponent: () => import('./pages/product-list/product-list.component')
      .then(m => m.ProductListComponent)
  },
  {
    path: 'producto/nuevo',
    loadComponent: () => import('./components/product-form/product-form.component')
      .then(m => m.ProductFormComponent)
  },
  {
    path: 'producto/:id',
    loadComponent: () => import('./pages/product-detail/product-detail.component')
      .then(m => m.ProductDetailComponent)
  },
  {
    path: 'producto/:id/editar',
    loadComponent: () => import('./components/product-form/product-form.component')
      .then(m => m.ProductFormComponent)
  },
  {
    path: '**',
    redirectTo: 'productos'
  }
];