import { Component, OnInit } from '@angular/core';
import { SnackBarService } from 'src/app/services/snack-bar.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {

  cartItems: any[] = [];

  constructor(private _snackBar: SnackBarService) { }

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart() {
    this.cartItems =
      JSON.parse(localStorage.getItem('cart') || '[]');
  }

  increase(item: any) {
    item.qty++;
    this.saveCart();
  }

  decrease(item: any) {
    if (item.qty > 1) {
      item.qty--;
      this.saveCart();
    }
  }

  remove(id: number) {
    this.cartItems =
      this.cartItems.filter(item => item.id !== id);
    this.saveCart();
    this._snackBar.snackBar(`Product Removed SuccessFully`)
  }

  saveCart() {
    localStorage.setItem(
      'cart',
      JSON.stringify(this.cartItems)
    );
  }

  getTotal(): number {
    return this.cartItems.reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    );
  }

}