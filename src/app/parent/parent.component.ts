import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { ChildComponent } from '../child/child.component';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [NgFor, ChildComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'
})
export class ParentComponent {
  Product = [
    {
      name: 'מקרר',
      company: 'חברה א',
      description: 'מקרר עם טכנולוגיית קירור מתקדמת',
      price: 3000,
      purchaseCount: 10,
      discountPercentage: 0.19
    },
    {
      name: 'מכונת כביסה',
      company: 'חברה ב',
      description: 'מכונת כביסה עם 8 קילוגרם קיבולת',
      price: 2500,
      purchaseCount: 15,
      discountPercentage: 0.1
    },
    {
      name: 'מייבש',
      company: 'חברה ג',
      description: 'מייבש במהירות 5 ק"ג',
      price: 4000,
      purchaseCount: 5,
      discountPercentage: 0.2
    }
  ];
  updateProduct(p: any) {
    let index = this.Product.indexOf(p);
    this.Product[index].purchaseCount++;
  }
}
