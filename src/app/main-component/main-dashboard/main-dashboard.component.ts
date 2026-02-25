import { Component, OnInit } from '@angular/core';
import { IProduct, IProductsMain } from 'src/app/model/data';
import { DummyService } from 'src/app/services/dummy.service';

@Component({
  selector: 'app-main-dashboard',
  templateUrl: './main-dashboard.component.html',
  styleUrls: ['./main-dashboard.component.scss']
})
export class MainDashboardComponent implements OnInit {


  constructor(private _dummy: DummyService) { }
  dummyArr: IProduct[] = []

  ngOnInit(): void {
    this._dummy.fetchAll().subscribe(res => {
      this.dummyArr = res.products
    })
  }

}
