import { Component } from '@angular/core';
import { NgFor,NgIf } from '@angular/common';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-grades',
  standalone: true,
  imports: [GradesComponent,NgFor,CommonModule,NgIf],
  templateUrl: './grades.component.html',
  styleUrl: './grades.component.css'
})
export class GradesComponent {
 grade=[{profession:'english',grade:99},
        {profession:'math',grade:98},
        {profession:'nature',grade:93},
        {profession:'Sciences',grade:100},
        {profession:'grammar',grade:98},
 ];
}
