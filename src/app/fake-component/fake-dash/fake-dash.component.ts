import { Component, OnInit } from '@angular/core';
import { Ifake } from 'src/app/model/data';
import { FakeService } from 'src/app/services/fake.service';
import { AppRoutingModule } from "src/app/app-routing.module";

@Component({
  selector: 'app-fake-dash',
  templateUrl: './fake-dash.component.html',
  styleUrls: ['./fake-dash.component.scss'],
})
export class FakeDashComponent implements OnInit {

  fakeArr: Ifake[] = [];

  constructor(private _service: FakeService) { }

  ngOnInit(): void {
    this._service.fetchAll().subscribe(res => {
      this.fakeArr = res;
    });
  }
}