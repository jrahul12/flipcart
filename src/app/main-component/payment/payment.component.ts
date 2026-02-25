import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IProduct } from 'src/app/model/data';
import { DummyService } from 'src/app/services/dummy.service';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.scss']
})
export class PaymentComponent implements OnInit {
  paymentId!: number
  paymentObj!: IProduct
  constructor(private _service: DummyService,
    private _routes: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.paymentId = this._routes.snapshot.params['id']
    if (this.paymentId) {
      this._service.fetchById(this.paymentId).subscribe(res => {
        this.paymentObj = res
      })
    }
  }

}
