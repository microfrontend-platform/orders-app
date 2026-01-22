import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./orders/order-list/order-list').then(m => m.OrderList)
    }
];
