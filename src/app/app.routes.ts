import { Routes } from '@angular/router';
import { ProductList } from './components/product-list/product-list';
import { CartComponent } from './components/cart-component/cart-component';
import { LoginComponent } from './components/login-component/login-component';
import { OrderHistoryComponent } from './components/order-history-component/order-history-component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    {
        path: '',
        component: ProductList
    },
    {
        path:'cart',
        component: CartComponent,
        canActivate: [authGuard]
    },
    {
        path: 'login',
        component: LoginComponent
    }
    ,
    {
        path: 'order-history',
        component: OrderHistoryComponent,
        canActivate: [authGuard]
    }
    ,
    {
        path: '**',
        redirectTo: ''
    }
];
