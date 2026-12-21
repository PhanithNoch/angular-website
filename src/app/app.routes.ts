import { Routes } from '@angular/router';
import { About } from './pages/public/about/about';
import { Contact } from './pages/public/contact/contact';
import { Notfound } from './notfound/notfound';
import { ProductDetail } from './pages/public/products/product-detail/product-detail';
import { Login } from './login/login';
import { Home } from './pages/public/products/home/home';
import { PublicLayout } from './layout/public-layout/public-layout';
import { AdminLayout } from './pages/admin/admin-layout/admin-layout';
export const routes: Routes = [
  // {path: '',component: Home},
  // {path: 'product-detail/:id',component: ProductDetail},
  // {path: 'about',component: About},
  // {path: 'contact',component: Contact},
  // {path: 'login',component: Login},
  // {path: '**',component: Notfound},

  // public routes 
  {
    path: '',
    component: PublicLayout,
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/public/products/home/home').then((m) => m.Home),
      },
      { path: 'product-detail/:id', component: ProductDetail },
      { path: 'about', component: About },
      { path: 'contact', component: Contact },
    ],
  },

//   admin 

  {
    path: 'admin',
    component: AdminLayout,
    children: [
            //   { path: '', redirectTo: 'product', pathMatch: 'full' },
      {
        path: '',
        loadComponent: () => import('./pages/admin/product/product').then((m) => m.Product),
      },
         {
        path: 'category',
        loadComponent: () => import('./pages/admin/category/category').then((m) => m.Category),
      },
    
    
    ],
  },

];
