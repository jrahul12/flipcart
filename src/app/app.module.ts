import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { NavbarComponent } from './main-component/navbar/navbar.component';
import { MainDashboardComponent } from './main-component/main-dashboard/main-dashboard.component';
import { MainDashboardSingleCardComponent } from './main-component/main-dashboard-single-card/main-dashboard-single-card.component';
import { AuthInterceptor } from './auth.interceptor';
import { PaymentComponent } from './main-component/payment/payment.component';
import { CartComponent } from './main-component/cart/cart.component';
import { LoginComponent } from './main-component/login/login.component';
import { SignupComponent } from './main-component/signup/signup.component';
import { ReactiveFormsModule } from '@angular/forms';
import { FakeDashComponent } from './fake-component/fake-dash/fake-dash.component';
import { FakeSingleComponent } from './fake-component/fake-single/fake-single.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    MainDashboardComponent,
    MainDashboardSingleCardComponent,
    PaymentComponent,
    CartComponent,
    LoginComponent,
    SignupComponent,
    FakeDashComponent,
    FakeSingleComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatDividerModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }