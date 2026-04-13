import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CallsModel } from '../calls/call.model';

@Component({
  selector: 'app-new-call',
  imports: [FormsModule, CommonModule],
  templateUrl: './new-call.html',
  styleUrl: './new-call.css',
})
export class NewCallComponent {
    callType: CallsModel = new CallsModel()

    gravar(){
      let data = localStorage.getItem("call")
    
      let lista = []
    
      if (data) {
        let parsed = JSON.parse(data)
        if (Array.isArray(parsed)) {
          lista = parsed
        } else {
          lista = [parsed]
        }
      }
    
      lista.push(this.callType)
    
      localStorage.setItem("call", JSON.stringify(lista))
    
      window.location.href = "/"
    }
}
