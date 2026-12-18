import { Routes } from '@angular/router';
import {About} from './about/about';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { Notfound } from './notfound/notfound';
import { ProductDetail } from './products/product-detail/product-detail';
import { Login } from './login/login';
export const routes: Routes = [

    {path: '',component: Home},
    {path: 'product-detail/:id',component: ProductDetail},
    {path: 'about',component: About},
    {path: 'contact',component: Contact},
    {path: 'login',component: Login},
    {path: '**',component: Notfound},
];
