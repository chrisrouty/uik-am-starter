import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { CatalogComponent } from './features/catalog/catalog.component';
import { CartComponent } from './features/cart/cart.component';
import { CheckoutComponent } from './features/checkout/checkout.component';
import { DialogRouteWrapperComponent } from './shared/components/dialogs/dialog-route-wrapper.component';
import { ConfirmPaymentDialogComponent } from './shared/components/dialogs/dialogs/confirm-payment/confirm-payment.dialog';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      {
        path: 'home',
        component: CatalogComponent,
        data: { title: 'ZBL Industries', subTitle: 'Catalog product' },
      },
      {
        path: 'cart',
        component: CartComponent,
        data: { title: 'Your basket' },
      },
      {
        path: 'checkout',
        component: CheckoutComponent,
        data: { title: 'Checkout' },
        children: [
          {
            path: 'confirm-payment',
            outlet: 'dialog',
            component: DialogRouteWrapperComponent,
            data: {
              title: 'Checkout',
              dialogComponent: ConfirmPaymentDialogComponent,
              redirectTo: '/home'
            }
          }
        ]
      }
    ]
  }
];
