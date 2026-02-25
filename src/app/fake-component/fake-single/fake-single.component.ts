import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Ifake } from 'src/app/model/data';
import { FakeService } from 'src/app/services/fake.service';

@Component({
  selector: 'app-fake-single',
  templateUrl: './fake-single.component.html',
  styleUrls: ['./fake-single.component.scss']
})
export class FakeSingleComponent implements OnInit {

  fakeId!: number
  fakeObj!: Ifake

  constructor(private _routes: ActivatedRoute,
    private _service: FakeService,
  ) { }

  ngOnInit(): void {
    this.fakeId = this._routes.snapshot.params['id']
    if (this.fakeId) {
      this._service.fetchById(this.fakeId).subscribe({
        next: data => {
          this.fakeObj = data
        }
      })
    }
  }

  addToCart(product: any) {

    if (!product) return;

    let cart = JSON.parse(localStorage.getItem('cart') || '[]');

    const existing = cart.find((item: any) => item.id === product.id);

    const cartItem = {
      id: product.id,
      title: product.title,
      price: product.price,

      thumbnail: product.image,
      brand: product.category,

      qty: 1
    };

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push(cartItem);
    }

    localStorage.setItem('cart', JSON.stringify(cart));

    console.log("Added to cart:", cart);
  }
}
