import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DummyService } from 'src/app/services/dummy.service';
import { IProduct } from 'src/app/model/data';
import { SnackBarService } from 'src/app/services/snack-bar.service';

@Component({
  selector: 'app-main-dashboard-single-card',
  templateUrl: './main-dashboard-single-card.component.html',
  styleUrls: ['./main-dashboard-single-card.component.scss']
})
export class MainDashboardSingleCardComponent implements OnInit {

  prodObj!: IProduct;
  prodId!: number;

  constructor(
    private route: ActivatedRoute,
    private service: DummyService,
    private _snackBar: SnackBarService
  ) { }

  ngOnInit(): void {
    this.prodId = this.route.snapshot.params['id'];

    if (this.prodId) {
      this.service.fetchById(this.prodId).subscribe(res => {
        this.prodObj = res;
      });
    }
  }

  addToCart(product: IProduct) {

    let cart = JSON.parse(localStorage.getItem('cart') || '[]');

    const index = cart.findIndex((item: any) => item.id === product.id);

    if (index !== -1) {
      cart[index].qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    this._snackBar.snackBar(`Product Added To Cart`)
  }

}