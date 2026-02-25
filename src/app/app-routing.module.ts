import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainDashboardComponent } from './main-component/main-dashboard/main-dashboard.component';
import { MainDashboardSingleCardComponent } from './main-component/main-dashboard-single-card/main-dashboard-single-card.component';
import { PaymentComponent } from './main-component/payment/payment.component';
import { CartComponent } from './main-component/cart/cart.component';
import { LoginComponent } from './main-component/login/login.component';
import { FakeDashComponent } from './fake-component/fake-dash/fake-dash.component';
import { FakeSingleComponent } from './fake-component/fake-single/fake-single.component';

const routes: Routes = [
  {
    path: '',
    component: MainDashboardComponent
  },
  {
    path: 'main',
    component: MainDashboardComponent
  },
  {
    path: 'main/:id',
    component: MainDashboardSingleCardComponent
  },
  {
    path: 'payment/:id',
    component: PaymentComponent
  },
  {
    path: 'cart',
    component: CartComponent
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'fake',
    component: FakeDashComponent
  },
  {
    path: 'fake/:id',
    component: FakeSingleComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
