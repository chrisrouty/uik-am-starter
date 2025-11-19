import {Routes} from '@angular/router';
import {MainLayoutComponent} from './layout/main-layout/main-layout.component';
import {CatalogComponent} from './features/catalog/catalog.component';
import {CartComponent} from './features/cart/cart.component';
import {CheckoutComponent} from './features/checkout/checkout.component';

export const routes: Routes = [
  {
    path: '', component: MainLayoutComponent, children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      {
        path: 'home',
        component: CatalogComponent,
        data: {
          title: 'ZBL Industries',
          subTitle: 'Catalog product'
        }
      },
      {
        path: 'cart',
        component: CartComponent,
        data: {
          title: 'Your basket',
        }
      },
      {
        path: 'checkout',
        component: CheckoutComponent,
        data: {
          title: 'Checkout',
        }
      },
      {
        path: 'confirm-payment',
        component: CheckoutComponent,
        data: {
          title: 'Confirm payment',
        }
      }

    ]
  }
];
