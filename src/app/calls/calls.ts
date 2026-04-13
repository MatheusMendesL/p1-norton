import { Component } from '@angular/core';
import { CallsModel } from './call.model';
import { CallsArray } from './calls2.model';

@Component({
  selector: 'app-calls',
  imports: [],
  templateUrl: './calls.html',
  styleUrl: './calls.css',
})
export class CallsComponent {
  lista: CallsModel[] = []

ngOnInit(){
  let json = localStorage.getItem("call")
  if (json != null){
    this.lista = JSON.parse(json)
  }
}
}
