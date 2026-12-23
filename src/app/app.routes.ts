import { Routes } from '@angular/router';
import { About } from './pages/public/about/about';
import { Contact } from './pages/public/contact/contact';
import { Notfound } from './pages/notfound/notfound';
import { ProductDetail } from './pages/public/products/product-detail/product-detail';
import { Login } from './pages/public/login/login';
import { Home } from './pages/public/products/home/home';
import { PublicLayout } from './layout/public-layout/public-layout';
import { AdminLayout } from './pages/admin/admin-layout/admin-layout';
import { authGuard } from './guards/auth.guard';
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
        path: 'admin/login',
        loadComponent: () => import('./pages/admin/admin-login/admin-login').then(m => m.AdminLogin),
        title: 'Login'
      },
  {
    path: 'admin',
    component: AdminLayout,
    canActivate:[authGuard],
    children: [
            //   { path: '', redirectTo: 'product', pathMatch: 'full' },
      {
        path: '',
        loadComponent: () => import('./pages/admin/products/product/product').then((m) => m.Product),
      },
        {
        path: 'create-product',
        loadComponent: () => import('./pages/admin/products/create-product/create-product').then((m) => m.CreateProduct),
      },
         {
        path: 'category',
        loadComponent: () => import('./pages/admin/category/category').then((m) => m.Category),
      },
    
    
    ],
  },

];
