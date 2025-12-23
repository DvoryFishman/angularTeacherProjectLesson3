import { Component,EventEmitter,Input, Output } from '@angular/core';
import { NgIf, NgStyle } from '@angular/common';
@Component({
  selector: 'app-child',
  standalone: true,
  imports: [NgIf,NgStyle],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {
@Input() productList:any
@Output() buy : EventEmitter<any> = new EventEmitter<any>();

forPurcash(){
this.buy.emit(this.productList);
}
}
