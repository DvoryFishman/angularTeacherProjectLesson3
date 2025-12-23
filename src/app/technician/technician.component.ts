import { NgIf } from '@angular/common';
import { Component, NgModule } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-technician',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './technician.component.html',
  styleUrl: './technician.component.css'
})
export class TechnicianComponent {
  userName: string = '';
  date: Date | undefined;
  address: string = '';
  city: string = '';
  tel: string = '';
  selectedReason: string= '';
  invoiceNumber: number= 0;
  isInvoiceRequired: boolean = false;
  onReasonChange() {
    this.isInvoiceRequired = this.selectedReason === '1';
  }
  send() {
    alert('תודה!!');
  }
}
